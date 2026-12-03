// A three.js host for celestiary's Cesium guest page (celestiary's
// design/CesiumGuestAPI.md): the iframe, portal-netgl's receiver with late
// frames corrected to the camera, the views from a three.js camera, and the
// drain into the canvas or a render target, with three's state kept valid
// round it. Depends on three and portal-netgl only; the page that uses it is
// host.ts. Ported from celestiary's examples/cesium-guest-host/cesiumGuestHost.js.
//
// Render on demand: the guest draws a frame only when it is sent a view, and
// this module keeps one view in flight. `setCamera` says where the camera
// is now (a view goes when none is out), each frame that comes in calls
// `onFrame` (paint), and `drain` lands the newest frame, or the last again,
// corrected to the camera, in the target. While the guest's tiles load it
// asks for frames by itself, so a still camera still sharpens.

import {
  iframeTransport,
  makeNetGLHostReceiver,
  reprojection,
  type NetGLFrameEnd,
  type NetGLHostReceiver
} from '@pablo-mayrgundter/portal-netgl/core'
import type { Matrix4, PerspectiveCamera, WebGLRenderer, WebGLRenderTarget } from 'three'
import { ecefViewMatrix, nearFarOf, projectionFor, viewOf, type CesiumView, type ViewOptions } from './cesiumGuestView'

/** The hosted guest, at the protocol this module speaks (CesiumGuestAPI.md, "Versions"). */
export const HOSTED_GUEST = 'https://pablo-mayrgundter.github.io/cesium-portal/v8/cesium-guest.html'
/** celestiary's data, which the guest's Earth is drawn from (the Blue Marble). */
export const CELESTIARY_DATA = 'https://celestiary.org/'
/** The guest protocol this module needs: 8, the day frame's `continues`. */
export const MIN_GUEST_VERSION = 8
// How long, ms, to keep asking for frames once the tiles are in: the guest
// steps its fades (a new month's imagery, ion's detail, 1.5 s) only in frames.
const SETTLE_MS = 2000
// The largest entry of a correction applied (celestiary's MAX_CORRECTION):
// past it float32 can't carry the move, and the frame is drawn as it came.
const MAX_CORRECTION = 1e4
// How many posted views' sizes are kept, for frames that come in late.
const VIEWS_KEPT = 64
// How long to wait for the guest's netgl:ready: an origin not on its
// allow-list gets a page that never says it.
const READY_TIMEOUT_MS = 45000

/** A credit the guest sends: data, never HTML. */
export type CesiumCredit = { text?: string; href?: string; img?: string }

/** The guest's `cesium:status` (celestiary's protocol.d.ts CesiumStatus), the fields read here. */
export type CesiumStatus = {
  type: 'cesium:status'
  viewId: number
  tilesLoaded: boolean
  drawable?: boolean
  noHoles?: boolean
  groundHeight?: number | null
  guest: number
  night?: boolean
  depthTexture?: number | null
  credits?: CesiumCredit[]
  timing?: { receivedAt: number; renderMs: number; cesiumMs: number; postMs: number }
}

export type CesiumGuestHostOptions = {
  /** three.js WebGLRenderer (WebGL2). */
  renderer: WebGLRenderer
  /** The guest page; HOSTED_GUEST by default. */
  guestUrl?: string
  /** 'earth' (the Moon and Mars need ion). */
  body?: string
  /** celestiary's data base, on the guest's allow-list. */
  data?: string
  /** Correct late frames to the camera (default true). */
  reproject?: boolean
  /** A frame is in: paint. */
  onFrame?: () => void
  /** The credits changed. */
  onCredits?: (credits: CesiumCredit[]) => void
  /** Each `cesium:status`. */
  onStatus?: (status: CesiumStatus) => void
  onError?: (err: Error) => void
  /** Where the hidden iframe goes. */
  container?: HTMLElement
}

export type CesiumGuestStats = {
  posted: number
  frames: number
  drains: number
  reruns: number
  corrected: number
  refused: number
}

export type CesiumGuestHost = {
  readonly ready: Promise<void>
  readonly receiver: NetGLHostReceiver
  readonly iframe: HTMLIFrameElement
  readonly stats: CesiumGuestStats
  /** The last cesium:status. */
  readonly status: CesiumStatus | null
  /** The last credits. */
  readonly credits: CesiumCredit[]
  /** The camera's view now (setCamera's), as posted. */
  readonly view: CesiumView | null
  /** The last day frame drained: the view and projection Cesium drew it with. */
  readonly lastFrame: { viewMatrix: number[]; projectionMatrix: number[] } | null
  /**
   * Where the camera is now: posts its view when none is out, and is what a
   * late frame is corrected to. Call it before each drain.
   */
  setCamera(camera: PerspectiveCamera, renderToEcef: Matrix4, opts: ViewOptions): void
  /**
   * Replay the newest frame (or the last again, corrected to the camera)
   * into `into`: a WebGLRenderTarget without multisampling, or null for the
   * canvas. As it comes: sRGB-encoded light, premultiplied, over what's
   * there. three's state is reset after, and its render target restored.
   * Returns whether a frame was drawn.
   */
  drain(into?: WebGLRenderTarget | null): boolean
  /**
   * Cesium's depth for the last day frame drained (CesiumGuestAPI.md,
   * "Depth"): its depth texture in this context and its log depth's range.
   */
  depth(): { texture: WebGLTexture; near: number; far: number; logRange: number } | null
  /** Stop, and remove the iframe. */
  dispose(): void
}

const noop = (): void => undefined

export const createCesiumGuestHost = ({
  renderer, guestUrl = HOSTED_GUEST, body = 'earth', data = CELESTIARY_DATA, reproject = true,
  onFrame = noop, onCredits = noop, onStatus = noop, onError = (e) => console.error(e),
  container = document.body
}: CesiumGuestHostOptions): CesiumGuestHost => {
  const page = new URL(guestUrl, location.href)
  page.searchParams.set('body', body)
  page.searchParams.set('month', String(new Date().getUTCMonth() + 1))
  page.searchParams.set('data', data)
  // For a browser that gives the guest neither ancestorOrigins nor a referrer.
  page.searchParams.set('host', location.origin)

  // Laid out at the frame's size but not seen: Cesium sizes its canvas from
  // its page, which display: none would leave at 0.
  const iframe = document.createElement('iframe')
  iframe.title = 'Cesium guest'
  Object.assign(iframe.style, {
    position: 'fixed', left: '0', top: '0', width: '1px', height: '1px', border: '0',
    visibility: 'hidden', pointerEvents: 'none', zIndex: '-1'
  })
  iframe.src = page.href
  container.appendChild(iframe)

  const gl = renderer.getContext() as WebGL2RenderingContext
  const stats: CesiumGuestStats = { posted: 0, frames: 0, drains: 0, reruns: 0, corrected: 0, refused: 0 }
  const sizes = new Map<number, [number, number]>()
  let viewId = 0
  // The view out (its id), the last posted, and the camera's view now.
  let waiting: number | null = null
  let posted: { id: number; size: [number, number] } | null = null
  let now: CesiumView | null = null
  let nowPosted = false
  // The frame being replayed's size, and the framebuffer a drain lands it in.
  let frameSize: [number, number] | null = null
  let target: WebGLFramebuffer | null = null
  let targetSize: [number, number] = [1, 1]
  let lastDay: { viewMatrix: number[]; projectionMatrix: number[] } | null = null
  let status: CesiumStatus | null = null
  let credits: CesiumCredit[] = []
  let settleUntil = 0
  let failed = false
  let drainedFrames = 0
  let resolveReady: () => void = noop
  let rejectReady: (err: Error) => void = noop
  const ready = new Promise<void>((resolve, reject) => {
    resolveReady = resolve
    rejectReady = reject
  })
  // onError has it; a page that doesn't await `ready` shouldn't see it twice.
  ready.catch(noop)
  const fail = (err: Error): void => {
    if (failed) return
    failed = true
    rejectReady(err)
    onError(err)
  }
  // A guest that never answers: not allowed (the page says so in itself and
  // posts nothing), or down.
  const timer = setTimeout(() => fail(new Error(`no answer from ${page.origin} in ${READY_TIMEOUT_MS / 1000} s ` +
    '(is this origin on the guest\'s allow-list?)')), READY_TIMEOUT_MS)

  /**
   * The correction from a frame's view to the camera's now, or null to draw
   * it as it came: on time, several frusta, or a move float32 can't carry.
   */
  const correction = (id: number | null, end: NetGLFrameEnd): number[] | null => {
    if (!now || (id === posted?.id && nowPosted) || !end.viewMatrix || !end.projectionMatrix) return null
    const c = reprojection(end as { viewMatrix: number[]; projectionMatrix: number[] },
      { viewMatrix: ecefViewMatrix(now), projectionMatrix: projectionFor(end.projectionMatrix, now) })
    if (!c || !c.every((x) => Math.abs(x) < MAX_CORRECTION)) {
      stats.refused++
      return null
    }
    stats.corrected++
    return c
  }

  const receiver = makeNetGLHostReceiver({
    gl,
    transport: iframeTransport(iframe, { origin: page.origin }),
    replay: {
      // The guest's screen: the drain's target (null, the canvas).
      screenFramebuffer: () => target,
      // The guest draws at the view's size; the target may be another.
      remapScreenViewport: (x, y, w, h) => {
        if (!frameSize) return null
        const sx = targetSize[0] / frameSize[0]
        const sy = targetSize[1] / frameSize[1]
        return [Math.round(x * sx), Math.round(y * sy), Math.round(w * sx), Math.round(h * sy)]
      },
      // Over what the target holds, never clearing its colour; the guest
      // clears depth for itself, inside its viewport.
      screen: { blend: 'premultiplied-over', clear: 'depth-only' }
    },
    reproject: reproject ? { targets: 'named', correction } : undefined,
    beforeFrame: (end) => {
      frameSize = (end.viewId !== undefined ? sizes.get(end.viewId) : undefined) ?? posted?.size ?? null
      if (!end.part && end.viewMatrix && end.projectionMatrix) {
        lastDay = { viewMatrix: end.viewMatrix, projectionMatrix: end.projectionMatrix }
      }
    },
    onReady: () => {
      clearTimeout(timer)
      resolveReady()
      post()
    },
    onControl: (msg) => onMessage(msg),
    onError: (err) => console.warn('[cesium guest host] replay error:', err)
  })
  receiver.onFrame((end) => {
    if (end.part) return
    stats.frames++
    if (end.viewId === waiting) waiting = null
    onFrame()
    post()
  })

  /** Post the camera's view, if none is out and there's a reason to. */
  function post(): void {
    if (failed || waiting !== null || !now || !receiver.ready) return
    const loading = status ? !status.tilesLoaded || performance.now() < settleUntil : true
    if (nowPosted && !loading && receiver.canRerun) return
    const id = ++viewId
    sizes.set(id, now.size)
    if (sizes.size > VIEWS_KEPT) sizes.delete(sizes.keys().next().value as number)
    if (iframe.style.width !== `${now.size[0]}px` || iframe.style.height !== `${now.size[1]}px`) {
      iframe.style.width = `${now.size[0]}px`
      iframe.style.height = `${now.size[1]}px`
    }
    waiting = id
    posted = { id, size: now.size }
    nowPosted = true
    stats.posted++
    receiver.post({ type: 'cesium:view', viewId: id, view: now })
  }

  /** The page's own messages. */
  function onMessage(raw: unknown): void {
    const msg = raw as { type?: string; message?: unknown } | null
    if (msg?.type === 'cesium:status') {
      const s = msg as CesiumStatus
      if (!status && !(s.guest >= MIN_GUEST_VERSION)) {
        console.warn(`[cesium guest host] the guest page speaks protocol ${s.guest}; this host needs ${MIN_GUEST_VERSION}`)
      }
      if (s.tilesLoaded && !status?.tilesLoaded) settleUntil = performance.now() + SETTLE_MS
      status = s
      if (Array.isArray(s.credits)) {
        credits = s.credits
        onCredits(credits)
      }
      onStatus(s)
      // Still loading: another frame, with the camera where it is.
      post()
    } else if (msg?.type === 'cesium:error') {
      fail(new Error(`the Cesium guest page failed: ${String(msg.message).slice(0, 300)}`))
    }
  }

  return {
    ready,
    receiver,
    iframe,
    stats,
    get status() {
      return status
    },
    get credits() {
      return credits
    },
    get view() {
      return now
    },
    get lastFrame() {
      return lastDay
    },

    setCamera(camera, renderToEcef, opts) {
      const view = viewOf(camera, renderToEcef, { ...opts, nearShare: reproject ? opts.nearShare : null })
      if (!now || !sameView(view, now)) {
        now = view
        nowPosted = false
      }
      post()
    },

    drain(into = null) {
      if (!receiver.hasFrame) return false
      const before = renderer.getRenderTarget()
      // three binds the target and creates its framebuffer; then its cache
      // and the GL state agree, from a known state.
      renderer.resetState()
      renderer.setRenderTarget(into)
      if (into) {
        if (into.samples > 0) {
          throw new Error('drain into a target without multisampling: three resolves its own after its own draws only')
        }
        target = (renderer.properties.get(into) as { __webglFramebuffer: WebGLFramebuffer }).__webglFramebuffer
        targetSize = [into.width, into.height]
      } else {
        target = null
        targetSize = [gl.drawingBufferWidth, gl.drawingBufferHeight]
      }
      const fresh = stats.frames !== drainedFrames
      drainedFrames = stats.frames
      const drew = receiver.drain()
      // The replay set GL state behind three's back.
      renderer.resetState()
      renderer.setRenderTarget(before)
      stats.drains++
      if (drew && !fresh) stats.reruns++
      if (!drew) {
        // Nothing to re-run (a frame that read back): ask for one.
        nowPosted = false
        post()
      }
      return drew
    },

    depth() {
      const id = status?.depthTexture
      const texture = typeof id === 'number' ? (receiver.replay.handleOf(id) as WebGLTexture | null) : null
      const nf = lastDay && nearFarOf(lastDay.projectionMatrix)
      return texture && nf ? { texture, ...nf, logRange: Math.log2(nf.far - nf.near + 1) } : null
    },

    dispose() {
      clearTimeout(timer)
      failed = true
      receiver.stop()
      iframe.remove()
    }
  }
}

/** Whether two views would draw the same frame. */
const sameView = (a: CesiumView, b: CesiumView): boolean => {
  const same = (x: readonly number[], y: readonly number[]): boolean => x.length === y.length && x.every((v, i) => v === y[i])
  return same(a.position, b.position) && same(a.direction, b.direction) && same(a.up, b.up) &&
    same(a.size, b.size) && a.fov === b.fov && same(a.sunDirection, b.sunDirection) && a.month === b.month
}

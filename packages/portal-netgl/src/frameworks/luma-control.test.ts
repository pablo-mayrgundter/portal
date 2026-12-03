// attachNetGLDeckLayer's control plane with an iframe-style guest:
// layer:invalidate (a fresh view on a still camera, one in flight),
// layer:hello / hello-ack, and anchors. No GL: the guest posts only
// control messages and frame-ends.

import { describe, it, expect } from 'vitest'
import { _GlobeViewport as GlobeViewport } from '@deck.gl/core'
import type { NetGLTransport } from '../renderer.js'
import { postLayerInvalidate, type NetGLLayerViewMessage } from '../layer-view.js'
import { attachNetGLDeckLayer, type DeckLike, type DeckViewportLike, type LumaDeviceLike } from './luma.js'

const W = 64
const H = 48

const mockDevice = (calls: string[] = []): LumaDeviceLike => {
  const gl = new Proxy({ drawingBufferWidth: W, drawingBufferHeight: H } as Record<string, unknown>, {
    get: (t, p: string) => (p in t ? t[p] : () => {
      calls.push(p)
    })
  }) as unknown as WebGL2RenderingContext
  return { gl, pushState() {}, popState() {} }
}

// A deck whose redraw runs onAfterRender synchronously, as deck's does.
const fakeDeck = (): DeckLike & { redraws: number } => {
  const viewport = new GlobeViewport({ width: W, height: H, longitude: 0, latitude: 0, zoom: 0 }) as unknown as DeckViewportLike
  const deck = {
    props: {} as { onAfterRender?: ((c: unknown) => void) | null },
    redraws: 0,
    setProps(p: { onAfterRender?: (c: unknown) => void }) {
      Object.assign(deck.props, p)
    },
    redraw() {
      deck.redraws += 1
      deck.props.onAfterRender?.({})
    },
    getViewports: () => [viewport]
  }
  return deck
}

const memoryPair = () => {
  const toHost = new Set<(m: unknown) => void>()
  const toGuest = new Set<(m: unknown) => void>()
  const on = (s: Set<(m: unknown) => void>) => (l: (m: unknown) => void) => {
    s.add(l)
    return () => {
      s.delete(l)
    }
  }
  const guest: NetGLTransport = { post: (m) => toHost.forEach((l) => l(structuredClone(m))), onMessage: on(toGuest) }
  const host: NetGLTransport = { post: (m) => toGuest.forEach((l) => l(structuredClone(m))), onMessage: on(toHost) }
  const received: Array<{ type?: string } & Record<string, unknown>> = []
  guest.onMessage((m) => received.push(m as { type?: string }))
  return { guest, host, received }
}

const settle = () => new Promise((r) => setTimeout(r, 40))
const views = (r: Array<{ type?: string }>) => r.filter((m) => m.type === 'layer:view') as unknown as NetGLLayerViewMessage[]

describe('attachNetGLDeckLayer — layer:invalidate', () => {
  it('re-sends the unchanged view with a new viewId, one in flight at a time', async () => {
    const deck = fakeDeck()
    const { guest, host, received } = memoryPair()
    const layer = attachNetGLDeckLayer(deck, { device: mockDevice(), transport: host, time: () => 0 })
    guest.post({ type: 'netgl:ready', anchor: { position: [0, 0, 0], normal: [0, 0, 1], up: [0, 1, 0] }, background: { r: 0, g: 0, b: 0 } })
    await settle()
    expect(views(received).map((v) => v.viewId)).toEqual([1])

    // The guest answers; the view is unchanged, so nothing more is sent.
    guest.post({ type: 'netgl:frame-end' })
    await settle()
    expect(views(received)).toHaveLength(1)

    // Its data changed: it invalidates, and gets the same view again.
    postLayerInvalidate(guest, 'dsn feed')
    await settle()
    const vs = views(received)
    expect(vs.map((v) => v.viewId)).toEqual([1, 2])
    expect(vs[1].view).toEqual(vs[0].view)

    // Invalidated again while view 2 is unanswered: nothing until it is.
    postLayerInvalidate(guest)
    await settle()
    expect(views(received)).toHaveLength(2)
    guest.post({ type: 'netgl:frame-end' })
    await settle()
    expect(views(received).map((v) => v.viewId)).toEqual([1, 2, 3])
    guest.post({ type: 'netgl:frame-end' })
    await settle()
    expect(views(received)).toHaveLength(3)
    expect(layer.stats.viewsSent).toBe(3)
    layer.detach()
  })
})

describe('attachNetGLDeckLayer — layer:hello', () => {
  it('acks each hello, surfaces the first, and takes it as readiness for views', async () => {
    const deck = fakeDeck()
    const { guest, host, received } = memoryPair()
    const hellos: unknown[] = []
    const layer = attachNetGLDeckLayer(deck, { device: mockDevice(), transport: host, time: () => 0, onHello: (h) => hellos.push(h) })
    const hello = { type: 'layer:hello', version: 1, kind: 'celestiary-orbits', capabilities: { anchors: true } }
    guest.post(hello)
    guest.post(hello) // repeated until acked
    await settle()
    expect(received.filter((m) => m.type === 'layer:hello-ack')).toEqual([
      { type: 'layer:hello-ack', accepted: true },
      { type: 'layer:hello-ack', accepted: true }
    ])
    expect(hellos).toEqual([hello])
    expect(layer.hello).toEqual(hello)
    expect(views(received)).toHaveLength(1) // no netgl:ready needed
    layer.detach()
  })

  it('sends the host\'s answer, refusals included', async () => {
    const { guest, host, received } = memoryPair()
    const layer = attachNetGLDeckLayer(fakeDeck(), {
      device: mockDevice(),
      transport: host,
      acceptHello: (h) => (h.version === 1 ? { accepted: true, kind: 'overlay' } : { accepted: false, reason: `version ${h.version}` })
    })
    guest.post({ type: 'layer:hello', version: 3 })
    await settle()
    expect(received.find((m) => m.type === 'layer:hello-ack')).toEqual({ type: 'layer:hello-ack', accepted: false, reason: 'version 3' })
    layer.detach()
  })
})

describe('attachNetGLDeckLayer — anchors', () => {
  it('subscribes (again on hello), and delivers layer:anchors', async () => {
    const { guest, host, received } = memoryPair()
    const layer = attachNetGLDeckLayer(fakeDeck(), { device: mockDevice(), transport: host, time: () => 0 })
    layer.subscribeAnchors(['norad:*'])
    layer.subscribeAnchors(['norad:25544', 'dsn:*'])
    // Nothing goes out before the guest is live.
    expect(received.filter((m) => m.type === 'layer:anchors-subscribe')).toEqual([])
    // On its hello it gets the latest subscription, once, after the ack.
    guest.post({ type: 'layer:hello', version: 1 })
    await settle()
    const control = received.filter((m) => m.type !== 'layer:view')
    expect(control.map((m) => m.type)).toEqual(['layer:hello-ack', 'layer:anchors-subscribe'])
    expect(control[1]).toEqual({ type: 'layer:anchors-subscribe', patterns: ['norad:25544', 'dsn:*'] })
    // Live: sent at once, and again on a later hello.
    layer.subscribeAnchors(['dsn:*'])
    expect(received.filter((m) => m.type === 'layer:anchors-subscribe')).toHaveLength(2)
    guest.post({ type: 'layer:hello', version: 1 })
    await settle()
    expect(received.filter((m) => m.type === 'layer:anchors-subscribe')).toHaveLength(3)

    const got: unknown[] = []
    const off = layer.onAnchors((m) => got.push(m))
    const msg = { type: 'layer:anchors', viewId: 1, timeMs: 0, anchors: [{ id: 'dsn:DSS-43', kind: 'dsn-dish', ecef: [1, 2, 3] }] }
    guest.post(msg)
    await settle()
    expect(got).toEqual([msg])
    expect(layer.anchors).toEqual(msg)
    off()
    guest.post({ ...msg, viewId: 2 })
    await settle()
    expect(got).toHaveLength(1)
    expect(layer.anchors?.viewId).toBe(2)
    layer.detach()
  })

  it('passes other messages to onControl', async () => {
    const { guest, host } = memoryPair()
    const other: unknown[] = []
    const layer = attachNetGLDeckLayer(fakeDeck(), { device: mockDevice(), transport: host, onControl: (m) => other.push(m) })
    guest.post({ type: 'layer:status', status: 'ready' })
    await settle()
    expect(other).toEqual([{ type: 'layer:status', status: 'ready' }])
    layer.detach()
  })
})

describe('attachNetGLDeckLayer — the guest never clears deck\'s frame', () => {
  it("drops the guest's screen clears by default (clear: 'none'), and passes them when asked", async () => {
    for (const clear of [undefined, 'pass'] as const) {
      const calls: string[] = []
      const deck = fakeDeck()
      const { guest, host } = memoryPair()
      const layer = attachNetGLDeckLayer(deck, {
        device: mockDevice(calls),
        transport: host,
        time: () => 0,
        ...(clear ? { replay: { screen: { clear } } } : {})
      })
      guest.post({ name: 'clearColor', args: [0, 0, 0, 0] })
      guest.post({ name: 'clear', args: [0x4100] }) // COLOR | DEPTH
      guest.post({ name: 'drawArrays', args: [0, 0, 1] })
      guest.post({ type: 'netgl:frame-end' })
      deck.redraw()
      expect(calls).toContain('drawArrays')
      if (clear === 'pass') expect(calls).toContain('clear')
      else expect(calls).not.toContain('clear')
      layer.detach()
    }
  })
})

describe('attachNetGLDeckLayer — control posts wait for a live guest', () => {
  it('queues postToGuest until netgl:ready, then flushes in order', async () => {
    const { guest, host, received } = memoryPair()
    const layer = attachNetGLDeckLayer(fakeDeck(), { device: mockDevice(), transport: host, time: () => 0 })
    layer.postToGuest({ type: 'layer:visibility', state: 'shown' })
    layer.subscribeAnchors(['dsn:*'])
    layer.postToGuest({ type: 'layer:time', timeMs: 0 })
    expect(layer.live).toBe(false)
    expect(received).toEqual([])
    guest.post({ type: 'netgl:ready', anchor: { position: [0, 0, 0], normal: [0, 0, 1], up: [0, 1, 0] }, background: { r: 0, g: 0, b: 0 } })
    await settle()
    expect(layer.live).toBe(true)
    expect(received.filter((m) => m.type !== 'layer:view' && m.type !== 'netgl:ready-ack')).toEqual([
      { type: 'layer:visibility', state: 'shown' },
      { type: 'layer:time', timeMs: 0 },
      { type: 'layer:anchors-subscribe', patterns: ['dsn:*'] }
    ])
    layer.postToGuest({ type: 'layer:visibility', state: 'hidden' })
    expect(received[received.length - 1]).toEqual({ type: 'layer:visibility', state: 'hidden' })
    layer.detach()
  })
})

describe('attachNetGLDeckLayer — redraws', () => {
  const ready = { type: 'netgl:ready', anchor: { position: [0, 0, 0], normal: [0, 0, 1], up: [0, 1, 0] }, background: { r: 0, g: 0, b: 0 } }

  it('folds a guest frame into a redraw that comes first, and forces one otherwise', async () => {
    const deck = fakeDeck()
    const { guest, host, received } = memoryPair()
    const layer = attachNetGLDeckLayer(deck, { device: mockDevice(), transport: host, time: () => 0 })
    guest.post(ready)
    await settle()
    expect(views(received)).toHaveLength(1)
    // The guest's frame arrives and the host draws (its clock) before the
    // adapter's redraw comes due: that draw replays it; nothing more.
    const draws = deck.redraws
    guest.post({ type: 'netgl:frame-end' })
    await new Promise((r) => setTimeout(r, 0))
    deck.redraw('host clock')
    await settle()
    expect(deck.redraws).toBe(draws + 1)
    expect(layer.stats.redrawsFolded).toBe(1)
    // Nobody else draws: the adapter does.
    layer.postToGuest({ type: 'noop' })
    postLayerInvalidate(guest)
    await settle()
    guest.post({ type: 'netgl:frame-end' })
    await settle()
    expect(layer.stats.redrawsForced).toBeGreaterThan(0)
    layer.detach()
  })

  it('a frame that lands after a draw, while an earlier redraw is queued, is drawn at the next animation frame', async () => {
    // A hand-run animation frame, so the order of draws, landings and the
    // adapter's callback is the test's.
    const g = globalThis as { requestAnimationFrame?: (cb: () => void) => number }
    const saved = g.requestAnimationFrame
    let rafs: Array<() => void> = []
    g.requestAnimationFrame = (cb) => {
      rafs.push(cb)
      return rafs.length
    }
    const vsync = () => {
      const run = rafs
      rafs = []
      for (const cb of run) cb()
    }
    try {
      const deck = fakeDeck()
      const reasons: string[] = []
      const redraw = deck.redraw
      deck.redraw = (reason?: string) => {
        reasons.push(reason ?? '')
        redraw()
      }
      let now = 1000
      const { guest, host, received } = memoryPair()
      const layer = attachNetGLDeckLayer(deck, { device: mockDevice(), transport: host, time: () => now })
      vsync() // 'netgl layer attached'
      guest.post(ready)
      await settle()
      vsync() // 'netgl guest ready': the first view goes out
      expect(views(received)).toHaveLength(1)
      guest.post({ type: 'netgl:frame-end' })
      await settle()
      vsync() // its frame: one draw, which drains it
      expect(layer.receiver!.hasFrame).toBe(true)

      // The clock asks for a new frame; the guest invalidates meanwhile,
      // so a redraw is queued...
      now = 1250
      expect(layer.requestGuestFrame()).toBe(true)
      postLayerInvalidate(guest)
      await settle()
      // ...and the host draws before that redraw comes due (a camera move,
      // its own deck.redraw()): that draw ran before the new frame.
      const draws = deck.redraws
      const forced = layer.stats.redrawsForced
      deck.redraw('host input')
      // Now the frame for the 1250 view lands, still in the same frame
      // interval: the queued redraw must not fold it into the draw above.
      guest.post({ type: 'netgl:frame-end' })
      await new Promise((r) => setTimeout(r, 0))
      vsync()
      expect(deck.redraws).toBe(draws + 2)
      expect(layer.stats.redrawsForced).toBe(forced + 1)
      expect(reasons[reasons.length - 1]).toBe('netgl guest frame')
      // Still at most one draw a frame: nothing more is queued.
      vsync()
      expect(deck.redraws).toBe(draws + 2)
      // (That draw re-sent the view the guest invalidated: answer it.)
      guest.post({ type: 'netgl:frame-end' })
      await settle()
      vsync()
      expect(deck.redraws).toBe(draws + 3)

      // Folding still holds: a frame drained by a draw after it lands asks
      // for nothing more.
      now = 1500
      expect(layer.requestGuestFrame()).toBe(true)
      await settle()
      guest.post({ type: 'netgl:frame-end' })
      await new Promise((r) => setTimeout(r, 0))
      const folded = layer.stats.redrawsFolded
      deck.redraw('host input')
      vsync()
      expect(deck.redraws).toBe(draws + 4)
      expect(layer.stats.redrawsFolded).toBe(folded + 1)
      layer.detach()
    } finally {
      g.requestAnimationFrame = saved
    }
  })

  it('requestGuestFrame sends the new time without drawing deck; deck draws once when it lands', async () => {
    const deck = fakeDeck()
    let now = 1000
    const { guest, host, received } = memoryPair()
    const layer = attachNetGLDeckLayer(deck, { device: mockDevice(), transport: host, time: () => now })
    guest.post(ready)
    await settle()
    guest.post({ type: 'netgl:frame-end' })
    await settle()
    expect(views(received)).toHaveLength(1)
    // Unchanged clock: nothing to ask for.
    expect(layer.requestGuestFrame()).toBe(false)
    const draws = deck.redraws
    now = 1250
    expect(layer.requestGuestFrame()).toBe(true)
    // One in flight: a second ask waits for it.
    now = 1500
    expect(layer.requestGuestFrame()).toBe(false)
    await settle()
    expect(views(received).slice(-1)[0].view.timeMs).toBe(1250)
    expect(deck.redraws).toBe(draws)
    // Its frame lands: one draw, which sends the 1500 view on its way.
    guest.post({ type: 'netgl:frame-end' })
    await settle()
    expect(deck.redraws).toBe(draws + 1)
    expect(views(received).slice(-1)[0].view.timeMs).toBe(1500)
    layer.detach()
  })
})

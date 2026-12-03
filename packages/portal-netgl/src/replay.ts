// Replay sibling of `makeNetGLRecorder`. Consumes the `NetGLCall` stream and
// executes each call against a real `WebGL2RenderingContext`. Maintains its
// own netglID → receiver-side handle table so calls that reference a
// previously-created resource resolve to the right WebGLBuffer / Texture /
// etc. on this side of the wire.

import type { NetGLCall, NetGLEncodedValue } from './messages.js'
import {
  NETGL_PIXEL_SCALE_UNIFORM,
  NETGL_REPROJECT_UNIFORM,
  NETGL_VIEWPORT_SCALE_UNIFORM,
  declaresReprojection,
  declaresScales,
  reprojectVertexShader,
  writesPointSize
} from './reproject.js'
import { makeScreenPolicyState, type NetGLScreenPolicy } from './screen-policy.js'

type TypedArrayCtor = new (
  buffer: ArrayBuffer,
  byteOffset: number,
  length: number
) => ArrayBufferView

const TYPED_ARRAY_CTORS: Record<string, TypedArrayCtor> = {
  Int8Array,
  Uint8Array,
  Uint8ClampedArray,
  Int16Array,
  Uint16Array,
  Int32Array,
  Uint32Array,
  Float32Array,
  Float64Array
}

export type NetGLReplay = ((call: NetGLCall) => void) & {
  /**
   * Tell the replay the host has touched the shared GL context since the
   * last replayed call (its own render, stencil-mask paint, clearDepth).
   * The replay forgets which screen-policy overrides it believes are
   * applied and re-applies them before the next draw. Call before
   * draining each batch. Cheap; no GL calls.
   */
  invalidate(): void
  /**
   * With `reproject` on: the correction C (column-major 4×4, the guest's
   * old clip space → the host's current one) for the guest's screen draws
   * from here on, or null for none (identity). Draws into the guest's own
   * framebuffers always get the identity. No GL calls: the uniform is set
   * lazily, before each draw whose program doesn't have it yet.
   */
  setReprojection(correction: ArrayLike<number> | null): void
  /**
   * Replay the guest's screen viewport and scissor rects as if `from` were
   * `to`: each rect is mapped by the scale (to.w / from.w, to.h / from.h)
   * and offset that takes `from` onto `to`, before any door-fit remap
   * (`remapScreenViewport`) sees it. For a frame drawn for a viewport other
   * than the host's current one: a reprojecting host whose drawing buffer
   * changed size (a resize, a pixel-ratio change) since the guest drew.
   * Rects for the guest's own framebuffers pass through. Null, or `from`
   * equal to `to`, for none. No GL calls here: the next replayed call
   * re-issues the screen viewport and scissor under the new mapping first.
   */
  setViewportRemap(remap: NetGLViewportRemap | null): void
  /**
   * With `reproject` on: the frame's pixel scale (the host's pixel ratio
   * now over the one the frame was drawn at), for the guest's screen draws
   * from here on, or null for none (1). Applied to `gl_PointSize` in
   * wrapped shaders that write it, and given to opted-in shaders that
   * declare `uniform float netgl_pixelScale;`. Draws into the guest's own
   * framebuffers always get 1. No GL calls here: the uniform is set lazily,
   * before each draw whose program doesn't hold the value it needs.
   */
  setPixelScale(scale: number | null): void
  /**
   * With `reproject` on: the guest's framebuffers that stand for the
   * screen from here on (recorder handle ids; `NetGLFrameEnd.screenTargets`),
   * or null for none. Draws into them get the correction as screen draws
   * do, but not the viewport remap or the pixel and viewport scales: those
   * targets are their own size, and the guest's copy to the screen is what
   * the remap scales (RFC 0003 §4.2). Looked up at each draw, so a target
   * minted later in the frame counts. No GL calls.
   */
  setScreenTargets(ids: ReadonlyArray<number> | null): void
  /** With `reproject` on: what the rewrite has done so far. */
  readonly reprojectStats: NetGLReprojectStats
  /**
   * The host's object for one of the guest's: the WebGL object this replay
   * made for the guest's handle id (the id the recorder gives it, which a
   * guest reads with `core.idOf`). Null for an id it never saw, and once it
   * has replayed the object's delete. For a host that reads a guest's
   * object itself in its own pass, by the id the guest sends it: a depth
   * texture the guest drew, sampled for the guest's distances (celestiary,
   * Cesium's terrain depth). No GL calls. The object is the replay's: read
   * it, don't delete or re-specify it.
   */
  handleOf(id: number): object | null
}

/** A frame's screen rects, drawn for `from`, composed into `to` (pixels, `[x, y, w, h]`, GL's bottom-left origin). */
export type NetGLViewportRemap = {
  from: readonly [number, number, number, number]
  to: readonly [number, number, number, number]
}

export type NetGLReprojectStats = {
  /** Vertex shaders rewritten (and compiled) with the correction. */
  shaders: number
  /** Vertex shaders that declare `netgl_reproject` themselves and apply it (left unwrapped). */
  optIn: number
  /** The guest's own sets of `netgl_reproject`, `netgl_pixelScale` or `netgl_viewportScale` dropped (the host sets them). */
  guestSetsDropped: number
  /** Vertex shaders left as they were: no `void main()` found, or the rewrite didn't compile (then `fallbacks` too). */
  skipped: number
  /** Rewritten shaders that failed to compile here and were compiled again from the guest's own source. */
  fallbacks: number
  /** Screen draws made with a correction other than the identity (draws into named screen targets included). */
  correctedDraws: number
  /** Screen draws whose program got a pixel or viewport scale other than 1 (the shader has the uniform). */
  scaledDraws: number
}

export type NetGLReplayConfig = {
  /**
   * Remap viewport calls that target the default framebuffer (i.e. the
   * host canvas) to a different rect. Lets the host place an embedded
   * app's fullscreen render inside a specific region (e.g. the portal
   * door) without the embedded app needing to know about the host's
   * compositing scheme.
   *
   * Called once per `gl.viewport(x, y, w, h)` while the current
   * draw-framebuffer is null. Return the rect to actually apply
   * (`[x, y, w, h]` in pixel coords), or `null` to pass the sender's
   * original args through unchanged.
   *
   * Render-target viewport calls (current draw-framebuffer != null)
   * always pass through unchanged — sub-RT viewports are app-internal.
   */
  remapScreenViewport?: (
    x: number,
    y: number,
    w: number,
    h: number
  ) => readonly [number, number, number, number] | null

  /**
   * Compositing overrides for draws that target the host's default
   * framebuffer: portal stencil, premultiplied blend, clear filtering.
   * Moves the "don't paint outside the door / don't wipe the host" rules
   * out of each framework's guest shim and into the host. See
   * `screen-policy.ts`. Default: no overrides.
   */
  screen?: NetGLScreenPolicy

  /**
   * Redirect the guest's default framebuffer to a host framebuffer. When
   * set, every `bindFramebuffer(target, null)` the guest issues binds this
   * instead (resolved per call, so it can follow a resizing render
   * target), and `BACK` in drawBuffers / readBuffer becomes
   * `COLOR_ATTACHMENT0`. Everything else still treats those draws as
   * "screen" draws: viewport remap and screen policy apply.
   *
   * For hosts that render their scene into an offscreen target and
   * composite it later — celestiary renders into an RT and then runs an
   * atmosphere pass to the canvas — the guest must land in that RT, next
   * to the host's depth and stencil, not on the canvas.
   */
  screenFramebuffer?: () => WebGLFramebuffer | null

  /**
   * @internal — debug-only hook with no API stability guarantee.
   *
   * Called with a one-line description of every viewport, scissor, and
   * SCISSOR_TEST enable/disable call as it replays. Useful while tracing
   * why a door-fit remap isn't sticking, but the exact line format,
   * what calls trigger it, and even whether it exists at all can change
   * across releases. Production code should leave this unset.
   */
  __debugTraceViewport?: (line: string) => void

  /**
   * Host reprojection (see `reproject.ts`): rewrite the guest's vertex
   * shaders as they're sourced so that `gl_Position` is multiplied by a
   * host-set correction, and apply `setReprojection`'s matrix to the
   * guest's draws to the screen. Fragment shaders are untouched. Off by
   * default: it changes the guest's shaders, and is only right for a guest
   * whose screen draws are world-space geometry in the host's clip space
   * (an overlay layer), not one that composites a full-screen pass.
   */
  reproject?: boolean
}

// WebGL constants we need at decode time. Hardcoded because we don't always
// have a context around (the replay closure does, but the decode logic is
// uniform). Values are from the GL spec, identical across WebGL1/WebGL2.
const GL_FRAMEBUFFER = 0x8D40
const GL_DRAW_FRAMEBUFFER = 0x8CA9
const GL_SCISSOR_TEST = 0x0C11
const GL_DEPTH_BUFFER_BIT = 0x0100
const GL_DEPTH = 0x1801
const GL_DEPTH_STENCIL = 0x84F9
const GL_BACK = 0x0405
const GL_COLOR_ATTACHMENT0 = 0x8CE0
const GL_VERTEX_SHADER = 0x8B31
const GL_COMPILE_STATUS = 0x8B81

type Rect = readonly [number, number, number, number]

const sameRect = (a: Rect, b: Rect): boolean => a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3]

const sameRemap = (a: NetGLViewportRemap | null, b: NetGLViewportRemap | null): boolean =>
  a === b || (!!a && !!b && sameRect(a.from, b.from) && sameRect(a.to, b.to))

// A rect in `from`'s pixels → the same place in `to`'s: scale and offset,
// edges rounded, so `from` itself lands on `to` exactly.
const remapRect = (m: NetGLViewportRemap, r: Rect): Rect => {
  const { from, to } = m
  const sx = to[2] / from[2]
  const sy = to[3] / from[3]
  const x0 = Math.round(to[0] + (r[0] - from[0]) * sx)
  const y0 = Math.round(to[1] + (r[1] - from[1]) * sy)
  const x1 = Math.round(to[0] + (r[0] + r[2] - from[0]) * sx)
  const y1 = Math.round(to[1] + (r[1] + r[3] - from[1]) * sy)
  return [x0, y0, x1 - x0, y1 - y0]
}

const CLEAR_CALLS = new Set<string>([
  'clear',
  'clearBufferfv',
  'clearBufferiv',
  'clearBufferuiv',
  'clearBufferfi'
])

const DRAW_CALLS = new Set<string>([
  'drawArrays',
  'drawElements',
  'drawArraysInstanced',
  'drawElementsInstanced',
  'drawRangeElements',
  ...CLEAR_CALLS
])

const GEOMETRY_DRAWS = new Set<string>([
  'drawArrays',
  'drawElements',
  'drawArraysInstanced',
  'drawElementsInstanced',
  'drawRangeElements'
])

// The deletes of GL objects, whose object then has no handle (handleOf).
const DELETES = new Set<string>([
  'deleteBuffer', 'deleteFramebuffer', 'deleteProgram', 'deleteQuery', 'deleteRenderbuffer', 'deleteSampler',
  'deleteShader', 'deleteSync', 'deleteTexture', 'deleteTransformFeedback', 'deleteVertexArray'
])

// Methods every object inherits. The replay dispatches by name on the
// receiver, so these are refused rather than called.
const OBJECT_PROTO_NAMES = new Set<string>(Object.getOwnPropertyNames(Object.prototype))

export const makeNetGLReplay = (
  receiver: WebGL2RenderingContext,
  config: NetGLReplayConfig = {}
): NetGLReplay => {
  const idToHandle = new Map<number, object>()
  // The guest's objects whose delete was replayed (handleOf answers null).
  const deletedHandles = new WeakSet<object>()
  // Current draw-framebuffer binding. Null = default framebuffer (host
  // canvas). Tracked here rather than read from gl.getParameter so we
  // don't trigger a synchronous query per call.
  let currentDrawFb: object | null = null
  // The sender's intended viewport before any host-side remap. Captured
  // from every viewport call. We re-issue this on the host after any
  // bindFramebuffer transition because the sender's WebGLState caches its
  // own viewport value and skips redundant gl.viewport calls when its
  // cached value matches the new target's intended viewport — but the
  // host's *actual* gl.viewport may have been remapped to the door rect
  // in the meantime, so without re-issuing we'd render the next bound
  // framebuffer at the wrong viewport. (Concretely: the sender's atm pass
  // sets viewport to door rect via our remap; then next frame's
  // setRenderTarget(rt) wants viewport = (0,0,W,H), three's cache says
  // "same as before" and skips, so the RT render runs at the door-rect
  // viewport on the host, populating only a tiny region of the RT.)
  let lastIntendedViewport: Rect | null = null
  // The viewport actually applied to the receiver right now (post-remap),
  // or null if unknown. Used to map scissor rects through the same
  // transform as the viewport, and to confine screen depth clears.
  let appliedViewport: Rect | null = null
  // Scissor, same idea: the sender's intended box, and whether the sender
  // has SCISSOR_TEST enabled.
  let lastIntendedScissor: Rect | null = null
  let scissorTestEnabled = false
  // The frame's viewport remap (`setViewportRemap`), and the one the
  // screen viewport on the receiver was last issued under: when they
  // differ, the next call re-issues it.
  let viewportRemap: NetGLViewportRemap | null = null
  let issuedRemap: NetGLViewportRemap | null = null

  // The rect to apply for a screen viewport the sender asked for: the
  // frame's remap, then the door-fit one. Null: the sender's own.
  const remapScreen = (x: number, y: number, w: number, h: number): Rect | null => {
    const framed = viewportRemap ? remapRect(viewportRemap, [x, y, w, h]) : null
    if (!config.remapScreenViewport) return framed
    const base = framed ?? [x, y, w, h]
    return config.remapScreenViewport(base[0], base[1], base[2], base[3]) ?? framed
  }
  // Whether the applied viewport differs from the sender's, so scissors
  // map through it.
  const mapped = (): boolean =>
    !!lastIntendedViewport && !!appliedViewport && !sameRect(lastIntendedViewport, appliedViewport)

  const policy = config.screen ? makeScreenPolicyState(receiver, config.screen) : null
  const clearMode = config.screen?.clear ?? 'pass'

  // Host reprojection. The shader's type comes from createShader; a
  // rewritten vertex shader keeps the guest's own source for the fallback.
  // The uniform's location and the matrix version it holds are per
  // program, and forgotten on each link (a link resets uniforms).
  const reproject = config.reproject === true
  const shaderTypes = new WeakMap<object, number>()
  const rewritten = new WeakMap<object, string>()
  // Vertex shaders that apply the correction themselves (the opt-in
  // convention), and the locations the guest looked the host's uniforms up
  // at. Which scale uniforms each rewritten or opted-in shader has: only
  // those are looked up, so a shader without them makes 0.6.5's calls.
  const optedIn = new WeakSet<object>()
  const shaderScales = new WeakMap<object, { pixel: boolean; viewport: boolean }>()
  const guestHostLocs = new WeakSet<object>()
  const programVertex = new WeakMap<object, object>()
  type ScaleSlot = { loc: WebGLUniformLocation | null; x: number; y: number }
  const programUniform = new WeakMap<
    object,
    { loc: WebGLUniformLocation | null; version: number; pixel: ScaleSlot | null; viewport: ScaleSlot | null }
  >()
  let currentProgram: object | null = null
  // Version 0 is the identity; each setReprojection with a matrix is new.
  let correction: Float32Array | null = null
  let correctionVersion = 0
  let versions = 0
  const IDENTITY = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
  // The frame's pixel scale (`setPixelScale`); its viewport scale is the
  // viewport remap's.
  let pixelScale = 1
  const reprojectStats: NetGLReprojectStats = {
    shaders: 0,
    optIn: 0,
    guestSetsDropped: 0,
    skipped: 0,
    fallbacks: 0,
    correctedDraws: 0,
    scaledDraws: 0
  }
  const HOST_UNIFORMS = new Set<string>([NETGL_REPROJECT_UNIFORM, NETGL_PIXEL_SCALE_UNIFORM, NETGL_VIEWPORT_SCALE_UNIFORM])

  // Set a scale uniform (a float, or a vec2 with `y`) when the program
  // doesn't hold the value yet: NaN until the first set after a link (a
  // link resets uniforms to 0). Whether the program has it.
  const setScale = (slot: ScaleSlot | null, x: number, y?: number): boolean => {
    if (!slot || !slot.loc) return false
    const yy = y ?? 0
    if (slot.x !== x || slot.y !== yy) {
      if (y === undefined) receiver.uniform1f(slot.loc, x)
      else receiver.uniform2f(slot.loc, x, y)
      slot.x = x
      slot.y = yy
    }
    return true
  }

  // The guest's framebuffers that stand for the screen (`setScreenTargets`),
  // by id: looked up at each draw, so a target the frame itself creates (a
  // first frame, a resize) counts. Each minted object's id, for that.
  let screenTargets: Set<number> | null = null
  const handleIds = new WeakMap<object, number>()
  const isScreenTarget = (fb: object | null): boolean => {
    if (!fb || !screenTargets) return false
    const id = handleIds.get(fb)
    return id !== undefined && screenTargets.has(id)
  }

  // Before a geometry draw: give the current program the matrix this draw
  // needs (C for the screen and the named screen targets, identity for the
  // guest's other targets), and the pixel and viewport scales if its
  // shader has them (the frame's for the screen, 1 for the guest's targets,
  // named or not).
  const applyReprojection = (toScreen: boolean, named: boolean): void => {
    const program = currentProgram
    const shader = program ? programVertex.get(program) : undefined
    if (!program || !shader) return
    let u = programUniform.get(program)
    if (!u) {
      const scales = shaderScales.get(shader)
      const slot = (on: boolean | undefined, name: string): ScaleSlot | null =>
        on ? { loc: receiver.getUniformLocation(program as WebGLProgram, name), x: NaN, y: NaN } : null
      u = {
        loc: receiver.getUniformLocation(program as WebGLProgram, NETGL_REPROJECT_UNIFORM),
        version: -1,
        pixel: slot(scales?.pixel, NETGL_PIXEL_SCALE_UNIFORM),
        viewport: slot(scales?.viewport, NETGL_VIEWPORT_SCALE_UNIFORM)
      }
      programUniform.set(program, u)
    }
    if (u.pixel || u.viewport) {
      const remap = toScreen ? viewportRemap : null
      const ps = toScreen ? pixelScale : 1
      const vx = remap ? remap.to[2] / remap.from[2] : 1
      const vy = remap ? remap.to[3] / remap.from[3] : 1
      const a = setScale(u.pixel, ps) && ps !== 1
      const b = setScale(u.viewport, vx, vy) && (vx !== 1 || vy !== 1)
      if (a || b) reprojectStats.scaledDraws += 1
    }
    if (!u.loc) return
    const version = (toScreen || named) && correction ? correctionVersion : 0
    if (version !== 0) reprojectStats.correctedDraws += 1
    if (u.version === version) return
    receiver.uniformMatrix4fv(u.loc, false, version === 0 ? IDENTITY : correction!)
    u.version = version
  }

  // Map a rect in the sender's intended-viewport space into the applied
  // (remapped) viewport. Identity when no remap is in effect.
  const mapRectToApplied = (r: Rect): Rect => {
    const iv = lastIntendedViewport
    const av = appliedViewport
    if (currentDrawFb !== null || !iv || !av || iv[2] === 0 || iv[3] === 0) return r
    if (sameRect(iv, av)) return r
    const sx = av[2] / iv[2]
    const sy = av[3] / iv[3]
    const x0 = av[0] + (r[0] - iv[0]) * sx
    const y0 = av[1] + (r[1] - iv[1]) * sy
    const x1 = av[0] + (r[0] + r[2] - iv[0]) * sx
    const y1 = av[1] + (r[1] + r[3] - iv[1]) * sy
    const fx0 = Math.floor(x0)
    const fy0 = Math.floor(y0)
    return [fx0, fy0, Math.ceil(x1) - fx0, Math.ceil(y1) - fy0]
  }

  const reissueScissor = (): void => {
    if (!lastIntendedScissor) return
    const [x, y, w, h] = mapRectToApplied(lastIntendedScissor)
    receiver.scissor(x, y, w, h)
  }

  const decodeArg = (arg: NetGLEncodedValue): unknown => {
    if (arg == null) return null
    const t = typeof arg
    if (t === 'number' || t === 'string' || t === 'boolean') return arg
    if (Array.isArray(arg)) return arg.map(decodeArg)
    if (typeof arg !== 'object') return arg
    const obj = arg as Record<string, unknown>
    if ('__netgl_handle' in obj) {
      const id = obj.__netgl_handle as number
      const handle = idToHandle.get(id)
      if (handle === undefined) {
        throw new Error(`NetGL replay: unknown handle id ${id}`)
      }
      return handle
    }
    if ('__netgl_typedarray' in obj) {
      const name = obj.__netgl_typedarray as string
      const ctor = Object.prototype.hasOwnProperty.call(TYPED_ARRAY_CTORS, name) ? TYPED_ARRAY_CTORS[name] : undefined
      if (!ctor) throw new Error(`NetGL replay: unknown typed-array ${name}`)
      return new ctor(
        obj.buffer as ArrayBuffer,
        obj.offset as number,
        obj.length as number
      )
    }
    if ('__netgl_arraybuffer' in obj) {
      return obj.__netgl_arraybuffer as ArrayBuffer
    }
    if ('__netgl_imagebitmap' in obj) {
      return obj.__netgl_imagebitmap as ImageBitmap
    }
    if ('__netgl_imagedata' in obj) {
      // ImageData envelope: sender converted an HTMLImageElement /
      // HTMLCanvasElement / HTMLVideoElement / ImageBitmap / ImageData to
      // raw pixels via a 2D canvas. Reconstruct an ImageData; texImage2D /
      // texSubImage2D both accept ImageData as an alternative to the
      // original DOM source.
      const width = obj.width as number
      const height = obj.height as number
      const buffer = obj.buffer as ArrayBuffer
      const data = new Uint8ClampedArray(buffer)
      return new ImageData(data, width, height)
    }
    throw new Error(`NetGL replay: unknown encoded value shape`)
  }

  // Screen clears under the 'depth-only' policy ('none' drops them all
  // before getting here). Returns true if the call
  // was fully handled (dropped, or executed here) and must not run again.
  const filterScreenClear = (name: string, args: unknown[]): boolean => {
    if (name === 'clear') {
      const mask = (args[0] as number) & GL_DEPTH_BUFFER_BIT
      if (mask === 0) return true
      policy?.beforeDraw(true)
      clearConfined(() => receiver.clear(mask))
      return true
    }
    if (name === 'clearBufferfv' && args[0] === GL_DEPTH) {
      policy?.beforeDraw(true)
      clearConfined(() => receiver.clearBufferfv(GL_DEPTH, args[1] as number, args[2] as Float32List))
      return true
    }
    if (name === 'clearBufferfi' && args[0] === GL_DEPTH_STENCIL) {
      const depth = args[2] as number
      policy?.beforeDraw(true)
      clearConfined(() => receiver.clearBufferfv(GL_DEPTH, 0, [depth]))
      return true
    }
    // Colour / stencil clearBuffer* on the screen: dropped.
    if (name.startsWith('clearBuffer')) return true
    // Not a clear: a draw call, which the caller executes.
    return false
  }

  // Run a clear with the scissor confined to the applied viewport, unless
  // the sender already has its own (remapped) scissor in effect.
  const clearConfined = (doClear: () => void): void => {
    if (scissorTestEnabled || !appliedViewport) {
      doClear()
      return
    }
    const [x, y, w, h] = appliedViewport
    receiver.enable(GL_SCISSOR_TEST)
    receiver.scissor(x, y, w, h)
    doClear()
    receiver.disable(GL_SCISSOR_TEST)
    reissueScissor()
  }

  const replay = (call: NetGLCall): void => {
    let decodedArgs: unknown[]
    try {
      decodedArgs = call.args.map(decodeArg)
    } catch (err) {
      // Re-throw with call name so the cause is visible. The most common
      // shape is "unknown handle id N" while decoding an arg — that means
      // a handle-returning call (createTexture, createProgram,
      // getUniformLocation, etc.) referenced by this call never reached the
      // receiver. Usually means the sender's frame-batching dropped a
      // batch that contained the mint; see host main.ts's frame-end
      // concat logic.
      const msg = err instanceof Error ? err.message : String(err)
      throw new Error(`NetGL replay (decoding ${call.name}): ${msg}`)
    }

    // The frame's viewport remap changed since the screen viewport was
    // issued (a new frame, drawn for another view): issue it again under
    // the new one, so a frame that sets no viewport of its own is still
    // mapped. Into the guest's own framebuffer, the next bind to the
    // screen re-issues it.
    if (!sameRemap(viewportRemap, issuedRemap) && currentDrawFb === null && lastIntendedViewport && call.name !== 'viewport') {
      const [x, y, w, h] = lastIntendedViewport
      const r = remapScreen(x, y, w, h) ?? lastIntendedViewport
      receiver.viewport(r[0], r[1], r[2], r[3])
      appliedViewport = [r[0], r[1], r[2], r[3]]
      issuedRemap = viewportRemap
      reissueScissor()
    }

    // Track framebuffer binding so we know when subsequent viewport calls
    // target the host canvas (currentDrawFb === null) vs an offscreen RT.
    // Note that we update `currentDrawFb` BEFORE applying the original
    // method below; the post-bind viewport re-issue at the bottom reads
    // the updated value.
    //
    // Identity comparison (`!==`) is correct here: the sender's recorder
    // and our replay agree on FBO identity through the netglID interning
    // — `bindFramebuffer(target, fbo)` ships the FBO as a __netgl_handle
    // ref, decodeArg resolves it back to the same WebGLFramebuffer
    // instance held in `idToHandle`. So the same FBO at two different
    // bind sites compares equal.
    let didBindTransition = false
    if (call.name === 'bindFramebuffer') {
      const target = decodedArgs[0] as number
      if (target === GL_FRAMEBUFFER || target === GL_DRAW_FRAMEBUFFER) {
        const newFb = decodedArgs[1] as object | null
        if (newFb !== currentDrawFb) didBindTransition = true
        currentDrawFb = newFb
      }
      if (decodedArgs[1] === null && config.screenFramebuffer) {
        decodedArgs = [target, config.screenFramebuffer()]
      }
    } else if (config.screenFramebuffer) {
      // BACK names the default framebuffer's colour buffer; on the host's
      // stand-in FBO that's attachment 0.
      if (call.name === 'drawBuffers') {
        decodedArgs = [(decodedArgs[0] as number[]).map((b) => (b === GL_BACK ? GL_COLOR_ATTACHMENT0 : b))]
      } else if (call.name === 'readBuffer' && decodedArgs[0] === GL_BACK) {
        decodedArgs = [GL_COLOR_ATTACHMENT0]
      }
    }

    // Door-fit viewport remap: when the sender targets the host canvas
    // (default FB) and the host has configured a remap, replace the
    // viewport call's args with the host-supplied rect. RT-targeted
    // viewports pass through unchanged. Either way, capture the sender's
    // INTENDED (pre-remap) viewport so we can re-apply it across bind
    // transitions.
    // Scissors were mapped before this viewport call (they map with it).
    let wasMapped = false
    if (call.name === 'viewport') {
      const [x, y, w, h] = decodedArgs as [number, number, number, number]
      wasMapped = mapped()
      lastIntendedViewport = [x, y, w, h]
      if (currentDrawFb === null) {
        const remapped = remapScreen(x, y, w, h)
        if (remapped !== null) {
          decodedArgs = [remapped[0], remapped[1], remapped[2], remapped[3]]
        }
        issuedRemap = viewportRemap
      }
      appliedViewport = decodedArgs as unknown as Rect
    } else if (call.name === 'scissor') {
      // Scissor boxes are in the same pixel space as the viewport, so a
      // screen scissor has to follow the viewport remap or it clips the
      // guest's draws to where they WOULD have landed on its own canvas.
      const r = decodedArgs as unknown as Rect
      lastIntendedScissor = [r[0], r[1], r[2], r[3]]
      decodedArgs = [...mapRectToApplied(lastIntendedScissor)]
    } else if ((call.name === 'enable' || call.name === 'disable') && decodedArgs[0] === GL_SCISSOR_TEST) {
      scissorTestEnabled = call.name === 'enable'
    }

    if (reproject) {
      if (call.name === 'shaderSource') {
        const shader = decodedArgs[0] as object | null
        const src = decodedArgs[1] as string
        const vertex = !!shader && shaderTypes.get(shader) === GL_VERTEX_SHADER
        const optIn = vertex && declaresReprojection(src)
        const patched = vertex && !optIn ? reprojectVertexShader(src) : null
        rewritten.delete(shader as object)
        optedIn.delete(shader as object)
        shaderScales.delete(shader as object)
        if (shader && optIn) {
          optedIn.add(shader)
          const scales = declaresScales(src)
          if (scales.pixel || scales.viewport) shaderScales.set(shader, scales)
          reprojectStats.optIn += 1
        } else if (shader && patched !== null) {
          rewritten.set(shader, src)
          if (writesPointSize(src)) shaderScales.set(shader, { pixel: true, viewport: false })
          decodedArgs = [shader, patched]
        } else if (vertex) {
          reprojectStats.skipped += 1
        }
      } else if (call.name === 'useProgram') {
        currentProgram = decodedArgs[0] as object | null
      } else if (call.name === 'attachShader') {
        const [program, shader] = decodedArgs as [object, object]
        if (program && shader && shaderTypes.get(shader) === GL_VERTEX_SHADER) {
          if (rewritten.has(shader) || optedIn.has(shader)) programVertex.set(program, shader)
          else programVertex.delete(program)
        }
      } else if (GEOMETRY_DRAWS.has(call.name)) {
        applyReprojection(currentDrawFb === null, isScreenTarget(currentDrawFb))
      } else if (call.name.startsWith('uniform') && decodedArgs[0] && guestHostLocs.has(decodedArgs[0] as object)) {
        // An opted-in guest sets its own identity and scales of 1 (for
        // hosts that don't reproject); here the host owns the values.
        reprojectStats.guestSetsDropped += 1
        return
      }
    }

    if (policy && policy.intercept(call.name, decodedArgs)) return

    if (DRAW_CALLS.has(call.name)) {
      const toScreen = currentDrawFb === null
      if (toScreen && clearMode === 'none' && CLEAR_CALLS.has(call.name)) return
      if (toScreen && clearMode === 'depth-only' && filterScreenClear(call.name, decodedArgs)) return
      policy?.beforeDraw(toScreen)
    }

    // Diagnostic: dump every viewport + scissor + scissor-enable call with
    // context so we can see if something downstream undoes the remap.
    if (
      config.__debugTraceViewport &&
      (call.name === 'viewport' || call.name === 'scissor' || call.name === 'enable' || call.name === 'disable')
    ) {
      if (call.name === 'enable' || call.name === 'disable') {
        const cap = decodedArgs[0] as number
        // GL_SCISSOR_TEST = 0xC11
        if (cap === 0xC11) {
          config.__debugTraceViewport(`${call.name}(SCISSOR_TEST) drawFb=${currentDrawFb ? 'RT' : 'null'}`)
        }
      } else {
        const [x, y, w, h] = decodedArgs as [number, number, number, number]
        config.__debugTraceViewport(`${call.name}(${x},${y},${w}x${h}) drawFb=${currentDrawFb ? 'RT' : 'null'}`)
      }
    }

    // Only GL entry points: never Object.prototype's (`constructor`,
    // `__defineGetter__`, ...), which a hostile sender could otherwise name.
    if (OBJECT_PROTO_NAMES.has(call.name)) {
      throw new Error(`NetGL replay: refusing non-GL method '${call.name}'`)
    }
    const method = (receiver as unknown as Record<string, (...a: unknown[]) => unknown>)[
      call.name
    ]
    if (typeof method !== 'function') {
      throw new Error(`NetGL replay: receiver has no method '${call.name}'`)
    }
    const result = method.apply(receiver, decodedArgs)
    if (DELETES.has(call.name) && decodedArgs[0] && typeof decodedArgs[0] === 'object') {
      deletedHandles.add(decodedArgs[0] as object)
    }

    if (reproject) {
      if (call.name === 'createShader' && result) {
        shaderTypes.set(result as object, decodedArgs[0] as number)
      } else if (call.name === 'getUniformLocation' && result && HOST_UNIFORMS.has(decodedArgs[1] as string)) {
        guestHostLocs.add(result as object)
      } else if (call.name === 'compileShader') {
        const shader = decodedArgs[0] as WebGLShader | null
        const original = shader ? rewritten.get(shader) : undefined
        if (shader && original !== undefined) {
          // Once per shader: a rewrite that doesn't compile here goes back
          // to the guest's own source, uncorrected but drawn.
          if (receiver.getShaderParameter(shader, GL_COMPILE_STATUS)) {
            reprojectStats.shaders += 1
          } else {
            rewritten.delete(shader)
            shaderScales.delete(shader)
            reprojectStats.fallbacks += 1
            reprojectStats.skipped += 1
            receiver.shaderSource(shader, original)
            receiver.compileShader(shader)
          }
        }
      } else if (call.name === 'linkProgram') {
        programUniform.delete(decodedArgs[0] as object)
      }
    }

    // A remapped screen viewport moves the scissor mapping with it (and
    // one that no longer is, back).
    if (call.name === 'viewport' && currentDrawFb === null && (config.remapScreenViewport || wasMapped || mapped())) {
      reissueScissor()
    }

    // After a bindFramebuffer transition, re-issue gl.viewport with the
    // appropriate rect for the new binding. See the comment on
    // `lastIntendedViewport` above for why this is needed.
    if (didBindTransition && lastIntendedViewport) {
      const [x, y, w, h] = lastIntendedViewport
      // Compute the rect once (the remap callback may have side effects /
      // be non-trivial work like projecting the door corners through the
      // host camera) so we don't call it twice for the same transition.
      const remapped = currentDrawFb === null ? remapScreen(x, y, w, h) : null
      if (currentDrawFb === null) issuedRemap = viewportRemap
      const rx = remapped ? remapped[0] : x
      const ry = remapped ? remapped[1] : y
      const rw = remapped ? remapped[2] : w
      const rh = remapped ? remapped[3] : h
      receiver.viewport(rx, ry, rw, rh)
      appliedViewport = [rx, ry, rw, rh]
      reissueScissor()
      if (config.__debugTraceViewport) {
        config.__debugTraceViewport(
          `post-bind re-issue viewport(${rx},${ry},${rw}x${rh}) drawFb=${currentDrawFb ? 'RT' : 'null'}`
        )
      }
    }

    if (
      call.returnId !== undefined &&
      result != null &&
      typeof result === 'object'
    ) {
      idToHandle.set(call.returnId, result)
      handleIds.set(result, call.returnId)
    }
  }

  return Object.assign(replay, {
    handleOf(id: number) {
      const handle = idToHandle.get(id)
      return handle !== undefined && !deletedHandles.has(handle) ? handle : null
    },
    invalidate() {
      policy?.invalidate()
    },
    setViewportRemap(m: NetGLViewportRemap | null) {
      viewportRemap =
        m && m.from[2] > 0 && m.from[3] > 0 && !sameRect(m.from, m.to)
          ? { from: [m.from[0], m.from[1], m.from[2], m.from[3]], to: [m.to[0], m.to[1], m.to[2], m.to[3]] }
          : null
    },
    setScreenTargets(ids: ReadonlyArray<number> | null) {
      if (!ids || ids.length === 0) {
        screenTargets = null
        return
      }
      screenTargets = new Set(ids)
    },
    setPixelScale(scale: number | null) {
      pixelScale = scale !== null && Number.isFinite(scale) && scale > 0 ? scale : 1
    },
    setReprojection(m: ArrayLike<number> | null) {
      if (!m) {
        correction = null
        return
      }
      correction = new Float32Array(16)
      for (let i = 0; i < 16; i += 1) correction[i] = m[i]
      versions += 1
      correctionVersion = versions
    },
    get reprojectStats() {
      return reprojectStats
    }
  })
}

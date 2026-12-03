# @pablo-mayrgundter/portal-netgl

Command-stream WebGL portals: route a three.js renderer's GL calls over a
`postMessage` transport so an iframe's draws compose into the host canvas
without a bitmap round-trip.

Adoption modes:

- **A Cesium app** (see [Cesium guest](#makenetglcesiumguest--cesium-guest)):
  pass `guest.contextOptions` to your Viewer and call `guest.attach(scene)`.
- **Any other WebGL2 framework**: `makeNetGLGuestContext` gives you a
  recorder context to hand the framework and an `endFrame()` to call after
  each frame (or `subFrame()`, when the host draws it several times a
  frame). That's the whole shim.
- **Embedded app authors own their own renderer** (e.g. integrating
  celestiary, bldrs, an existing three.js app into a portal): use
  `makeNetGLPortalGuest`. The factory builds a recorder-wrapped
  `THREE.WebGLRenderer` that you use instead of `new WebGLRenderer(...)`;
  your render loop runs unchanged.
- **Portal-aware target with a scene + anchor**: use
  `makeNetGLPortalTarget`. The factory drives rendering in response to
  inbound `setPose` messages from the host.
- **A deck.gl host** (see [deck.gl host](#attachnetgldecklayer--deckgl--lumagl-host)):
  `attachNetGLDeckLayer(deck, …)` draws a guest over deck's frame, in
  deck's clip space, from the same page or a cross-origin iframe.

## Install

```sh
npm install three @pablo-mayrgundter/portal-netgl
```

`three` is an optional peer dependency — your version of three.js is used.
Supported range: `three@>=0.171.0 <1.0.0`. A host without three (a deck.gl
app) imports the three-free entry instead, which has everything but
`createNetGLRenderer`, `makeNetGLPortalTarget`, `makeNetGLPortalGuest` and
the stencil helpers:

```js
import { attachNetGLDeckLayer, iframeTransport } from '@pablo-mayrgundter/portal-netgl/core'
```

The main entry imports three at runtime, so a bundler fails on it when
three isn't installed.

**No bundler** (0.7.2): dist is native ES modules whose relative imports
name their files, so a page can import it from a CDN. The `core` entry
imports nothing else; the main entry imports `three`, which the page's
import map provides:

```html
<script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js",
      "@pablo-mayrgundter/portal-netgl": "https://cdn.jsdelivr.net/npm/@pablo-mayrgundter/portal-netgl@0.7.2/dist/index.js",
      "@pablo-mayrgundter/portal-netgl/core": "https://cdn.jsdelivr.net/npm/@pablo-mayrgundter/portal-netgl@0.7.2/dist/core.js"
    }
  }
</script>
```

Before 0.7.2 dist's imports had no extensions (`from './core'`), which a
browser can't resolve: bundle those versions.

## `makeNetGLPortalGuest` — embedded-app integration

```js
import * as THREE from 'three'
import { makeNetGLPortalGuest } from '@pablo-mayrgundter/portal-netgl'

// Detect portal mode (in an iframe + ?portal=1 in the URL).
const portalMode =
  window.parent !== window.self &&
  new URLSearchParams(location.search).get('portal') === '1'

if (portalMode) {
  const { renderer } = makeNetGLPortalGuest({
    WebGLRenderer: THREE.WebGLRenderer,
    anchor: {
      position: [0, 0, 0],
      normal: [0, 0, -1],
      up: [0, 1, 0],
      halfWidth: 1,
      halfHeight: 1
    },
    background: { r: 0, g: 0, b: 0 },
    rendererParams: { antialias: true, stencil: true, depth: true }
    // optional onSetPose(msg) hook if you want to honour the host's pose
  })
  // Use `renderer` exactly as you would a normal THREE.WebGLRenderer.
  // setSize, render, setAnimationLoop — all work the same. GL calls
  // cross the wire to the host canvas instead of painting locally.
}
```

The host page iframes the embedded app with `?portal=1` and runs a NetGL
replay engine (`makeNetGLReplay` from this package) against its own
WebGL2 canvas, with `remapScreenViewport` configured to place the
embedded app's screen-target draws inside the portal door's pixel rect.

## `makeNetGLPortalTarget` — portal-aware scene

Use when the embedded app exists primarily to be embedded. Build a
`THREE.Scene`, hand it to the factory with a portal anchor; the factory
owns the renderer, the message protocol, and the per-frame render
trigger:

```js
import { makeNetGLPortalTarget } from '@pablo-mayrgundter/portal-netgl'

const target = makeNetGLPortalTarget({
  scene: myScene,
  anchor: {
    position: [0, 1.6, 0],
    normal: [0, 0, -1],
    up: [0, 1, 0],
    halfWidth: 1.3,
    halfHeight: 1.6
  },
  tick: (time) => animate(myScene, time)
})
target.start()
```

## `makeNetGLCesiumGuest` — Cesium guest

```js
import { makeNetGLCesiumGuest } from '@pablo-mayrgundter/portal-netgl'

const guest = makeNetGLCesiumGuest({
  onMessage: (msg) => { /* host → guest control, e.g. camera ticks */ }
})
const viewer = new Cesium.Viewer('cesiumContainer', {
  contextOptions: guest.contextOptions,
  // ...your usual options
})
guest.attach(viewer.scene)
```

Cesium calls `contextOptions.getWebGLStub` instead of `canvas.getContext`;
the shim returns a NetGL recorder whose shadow lives on Cesium's own
canvas, and posts a frame-end after every `scene.postRender`. Cesium is
not a dependency — the shim is typed structurally. Worked example:
`apps/host-netgl-cesium/`.

## `makeNetGLHostReceiver` — host side

```js
import { makeNetGLHostReceiver, iframeTransport } from '@pablo-mayrgundter/portal-netgl'

const receiver = makeNetGLHostReceiver({
  gl: renderer.getContext(),
  transport: iframeTransport(iframe, { origin: 'https://guest.example' }),
  replay: {
    remapScreenViewport: (x, y, w, h) => doorRect,   // where guest screen draws land
    screen: { stencil: { ref: 1 }, clear: 'depth-only' }
  }
})

// In your frame, after drawing your scene and the portal stencil mask:
renderer.clearDepth()
receiver.drain()
renderer.resetState()   // your framework's state cache is stale now
```

The `screen` policy keeps the guest's screen draws inside the stencil mask
and stops it clearing your canvas, without the guest knowing it's
embedded. It applies to the guest's draws and clears of its default
framebuffer (the "screen"); the guest's own framebuffers are left alone.
Options:

- `stencil: { ref, valueMask? }`: screen draws test stencil EQUAL `ref`
  and write no stencil.
- `clear`: what happens to the guest's screen clears.
  - `'pass'` (default): they run as sent.
  - `'depth-only'`: colour and stencil clears are dropped; depth clears
    are confined to the guest's (remapped) viewport. For a guest drawn
    through a door, after you clear depth for it.
  - `'none'`: every screen clear is dropped, colour, depth and stencil.
    For a guest drawn into a frame you are still rendering, whose depth
    it must test against (a three.js city inside Cesium's frame, behind
    and in front of the globe).
- `blend: 'premultiplied-over'`: screen draws blend `ONE,
  ONE_MINUS_SRC_ALPHA`, for a guest that renders over a transparent
  background.

Plus `screenFramebuffer` to land the guest in one of your render targets
instead of the canvas. See DESIGN.md.

**Several draws for one view** (0.6.8). A guest that draws more than once
for one view, such as a second pass with other settings, tags each
draw's frame-end with a `part` (`endFrame({ viewId, part: 'lights' })`).
`beforeFrame(end)` in the receiver's config is called before each frame's
calls replay, a re-run's too, with that frame's frame-end. The replay
asks `screenFramebuffer` again at each bind of the screen, so a callback
that returns the current part's target sends each part to its own:

```js
let part = null
const receiver = makeNetGLHostReceiver({
  gl, transport,
  beforeFrame: (end) => { part = end.part ?? null },
  replay: { screenFramebuffer: () => (part === 'lights' ? lightsFbo : dayFbo) }
})
```

A guest whose host may drain between two parts (a host that never waits)
says more parts follow on all but the last: `endFrame({ viewId,
continues: true })`, then `endFrame({ viewId, part: 'lights' })`. The
receiver holds the first until the last arrives, so a drain takes the
view's parts together or not at all (0.7.1).

`receiver.onFrame(cb)` calls back when a guest frame completes (for hosts
that render on demand), `receiver.post(msg)` sends the guest a control
message, and `receiver.canRerun` says whether `drain()` would re-run the
last frame when nothing new has arrived: any frame can, since 0.6.9, but
one that read back (`readPixels`, `getBufferSubData`) or used a sync
object. A frame's deletes wait for the next drain with a new frame, so its
objects exist for a re-run; their implicit unbinds happen in place
(`receiver.pendingDeletes` counts the held ones). `receiver.wire` reports what the
guest negotiated (`version`, `port`: `'none' | 'offered' | 'open'`) and
counts messages, items, batches and (wire 3) the packed bytes; `wire: 2`
keeps batches as call objects, `wire: 1` turns batching off, and
`messageChannel: false` the port.

**Reading a guest's objects** (0.6.12). Every object the guest makes is
replayed into your context, so a host can read one itself, in its own pass:
`receiver.replay.handleOf(id)` is your context's object for the guest's
handle id, null for an id it never saw or once it replayed its delete. The
guest names the object by id (`core.idOf(object)`, the recorder's id) in a
message of its own. Read it; don't delete or re-specify it, it's the
replay's. No GL calls.

```js
// The guest page: the depth texture its scene drew, by id.
core.transport.post({ type: 'my:depth', id: core.idOf(depthTexture) })
// The host, in its own pass after drain():
const depth = receiver.replay.handleOf(msg.id)   // a WebGLTexture in your context
gl.bindTexture(gl.TEXTURE_2D, depth)
```

`makeNetGLImmediateLink`'s `link.replay` has it too.

## Cross-origin iframes

Pin both ends to each other's origin. The allow-lists are your own
constants: never read them from a URL parameter.

```js
// Host: post with the guest's exact origin, accept only its window and origin.
const transport = iframeTransport(iframe, { origin: 'https://celestiary.org' })

// Guest: post to the embedding page's origin (resolved from
// location.ancestorOrigins or document.referrer), accept only those origins.
const transport = parentTransport({ hostOrigins: ['https://pablo-mayrgundter.github.io', 'http://localhost:5190'] })
```

`windowTransport({ output, inputFilter, allowedOrigins, outputOrigin,
onReject })` is the general form; without `allowedOrigins` it keeps its old
same-origin defaults (`'*'`, any origin). A sandboxed iframe without
`allow-same-origin` has the opaque origin `'null'`: pass `origin: 'null'`,
and the host then posts with `'*'` and accepts that frame's window only.

Origin pinning is not a sandbox: the guest's GL still executes in your
context, so a cross-origin guest must still be one you trust. DESIGN.md
["Cross-origin iframes"](./DESIGN.md#cross-origin-iframes) lists what
remains open.

Across origins, each message costs about a millisecond on the receiving
main thread whatever its size, so 0.6 sends a guest frame as **one
message**, over a **MessageChannel** when it can (wire 2, below). Nothing
to configure: a guest on `makeNetGLGuestContext` (the Cesium shim, the
three.js overlay guest) and a host on `makeNetGLHostReceiver` (or
`attachNetGLDeckLayer`) negotiate it in the ready handshake, and either
end talks to a 0.5 peer as 0.5 did. The host hands its port only to an
exact origin, so a sandboxed (`'null'`) guest batches over the window.
Since 0.7 that message is one packed ArrayBuffer, transferred (wire 3,
below): for a Cesium frame of ~3,000 calls the guest's `postMessage`
went from ~3.7 ms to ~0.4 ms and the host's deserialisation from ~2.4 ms
to under 0.1 ms in headless Chromium across a cross-site iframe.

## `attachNetGLDeckLayer` — deck.gl / luma.gl host

Composites a guest after deck's layers, in deck's WebGL2 context, with
deck's depth still valid. It brackets the guest with luma's
`device.pushState()` / `popState()`, so deck's next frame is unchanged by
whatever state the guest left, and builds the guest's view from deck's
viewport: for a `GlobeView`, ECEF metres and deck's own projection.

```js
import { Deck, _GlobeView as GlobeView } from '@deck.gl/core'
import { attachNetGLDeckLayer, iframeTransport } from '@pablo-mayrgundter/portal-netgl/core'

const deck = new Deck({
  views: new GlobeView({ farZMultiplier: 4 }), // room for the guest's orbits
  // ...
  onDeviceInitialized: (device) => {
    const layer = attachNetGLDeckLayer(deck, {
      device,
      transport: iframeTransport(iframe, { origin: 'https://celestiary.org' }),
      time: () => Date.now() // the host owns the clock
    })
  }
})
```

With `transport`, the guest is in another window: after each deck frame
whose view changed, the adapter posts a `layer:view` (at most one
unanswered), and redraws deck when the guest's frame arrives. With
`render: (view) => …` instead, the guest is in the same page: give it
`layer.transport`, and it renders synchronously in each deck frame. The
replay's screen policy defaults to `clear: 'none'`, so a guest that clears
its canvas can't wipe deck's colour or depth.

**Redraws.** deck renders on demand, so the adapter asks for a redraw when
a guest frame arrives, in the next animation frame, and drops it if deck
has drawn in the meantime (the camera moving, or your own
`deck.redraw()`): that draw already showed the frame (`stats.redrawsForced`,
`stats.redrawsFolded`). Only a draw after the latest request counts, so a
frame that lands after a draw still gets its own (0.6.1). A clock that moves only the guest's content
shouldn't call `deck.redraw()` each tick, which draws deck once with the
old guest frame and again when the new one lands: call
`layer.requestGuestFrame()`, which sends the current view at the new time
without drawing, and deck draws once when the frame comes back.

**Host reprojection** (`reproject: true`, receiver only, 0.6.3). An
iframe guest's frame is rendered for the view the adapter sent, and lands
a deck frame or more later: while the camera moves, the globe is drawn at
the new view and the guest's frame is still the old one's, one frame
behind. With `reproject` the adapter draws each guest frame for deck's
*current* view instead. It keeps each view it sends under its `viewId`;
the replay rewrites the guest's vertex shaders as they arrive (`main` →
`netgl_main`, plus a new `main` that multiplies `gl_Position` by
`uniform mat4 netgl_reproject`) and, before each of the guest's screen
draws, sets C = VP_now · VP_frame⁻¹, which maps the guest's old clip
space onto deck's current one. It's exact for geometry placed in the
view's frame (positions, depth, clipping); re-runs of the last frame are
corrected too, so a guest slower than deck stays on the globe.

```js
const layer = attachNetGLDeckLayer(deck, { device, transport, time, reproject: true })
layer.lastReprojection // { viewId, from, to, correction, viewport, pixelScale } of the last guest replay
layer.stats.reprojectedFrames
layer.receiver.replay.reprojectStats // { shaders, optIn, skipped, fallbacks, correctedDraws, scaledDraws, ... }
```

Which view a frame was drawn for: its frame-end's `viewId`
(`guest.endFrame({ viewId })`; the three.js overlay guest sends it), else
the view in flight when it arrived (one in flight at a time). What it
can't correct: screen-space extrusion (wide lines, sprites built in clip
space: scaled slightly during the lag), choices the guest made from the
old eye (a far-side cull), depth written in the fragment shader
(logarithmic depth), and, with the default `targets: 'screen'`, a guest
that composites a full-screen pass to the screen (its quad would be moved;
see named targets below). A
vertex outside the old clip volume on every axis, in front of the camera
(the `gl_Position = vec4(2.0, 2.0, 2.0, 1.0)` "hide this one" idiom), is
left alone. A rewrite that doesn't compile on the host falls back to the
guest's own source. Off by default. DESIGN.md, "Host reprojection".

**Screen-space shaders opt in** (0.6.4). A vertex shader that declares
`uniform mat4 netgl_reproject;` itself isn't wrapped: the replay sets the
uniform before its draws as for any other (C for the screen, the identity
for the guest's own targets), and the shader applies it where it belongs,
to each clip position it derives from the view, *before* any pixel offset:

```glsl
uniform mat4 netgl_reproject; // identity unless a host reprojects
vec4 a = netgl_reproject * (projectionMatrix * modelViewMatrix * vec4(start, 1.0));
vec4 b = netgl_reproject * (projectionMatrix * modelViewMatrix * vec4(end, 1.0));
// ... extrude a and b by the line's width in pixels, as before
```

Give it the identity yourself (three: `netgl_reproject: { value: new
Matrix4() }` in the material's `uniforms`), so the shader draws as before
standalone and on a host that doesn't reproject; a reprojecting host drops
the guest's own sets of it (`reprojectStats.guestSetsDropped`). A wide line
written this way keeps its width and position through the lag; wrapped, its
width is scaled by C's zoom.

**A resize or a pixel-ratio change** (0.6.5). A frame drawn for a view
whose viewport differs from deck's now (netmap's `?movedpr=1` halves the
drawing buffer while the camera moves; a window resize) used to replay its
own `gl.viewport` into the new buffer: magnified and anchored bottom-left,
so the satellites jumped off the globe until the guest's next frame. With
`reproject` the frame's screen viewport and scissor rects are now mapped
from the frame's viewport onto deck's (scale and offset; the guest's own
framebuffers pass through), so it lands where the guest's own frame for
the new size would. Same size, nothing changes.

```js
layer.lastReprojection.viewport // { from: [0, 0, 2560, 1600], to: [0, 0, 1280, 800] }, or null
layer.stats.remappedFrames
receiver.replay.setViewportRemap({ from, to }) // the replay's own seam, for other hosts
```

**Pixel sizes follow the pixel ratio** (0.6.7). A point's `gl_PointSize`
is in the framebuffer's pixels, so a frame drawn at ratio 2 composed at 1
drew its dots twice the size until the guest caught up. Now a wrapped
vertex shader that writes `gl_PointSize` also gets
`gl_PointSize *= netgl_pixelScale` after its `main`, and the replay sets
that uniform to deck's pixel ratio over the frame's (`to.pixelRatio /
from.pixelRatio`): 1 on a plain resize (the points' pixels are already
right there), 1 into the guest's own framebuffers, and 1 when the frame's
view is unknown. A shader that doesn't write `gl_PointSize` is wrapped
exactly as before, and same-size frames make 0.6.5's calls (a point
program gets one `uniform1f(netgl_pixelScale, 1)` after each link).

An opted-in shader that extrudes by a resolution of its own (a wide line)
may declare the host's scales too, and use both: its resolution times
`netgl_viewportScale` (the composed viewport over the frame's, per axis)
and its pixel sizes times `netgl_pixelScale`. It then computes what it
would for the composed view. Without them a wide line keeps its width on a
pixel-ratio change (its clip-space offset is the same fraction of the
viewport either way) but not on a resize, where it's scaled by the change
of CSS size, per axis.

```glsl
uniform mat4 netgl_reproject;     // identity
uniform float netgl_pixelScale;   // 1
uniform vec2 netgl_viewportScale; // (1, 1)
vec2 halfRes = 0.5 * uResolution * netgl_viewportScale;
float width = uWidth * uPixelRatio * netgl_pixelScale;
```

Give them 1 and (1, 1) yourself, as the identity for `netgl_reproject`; a
reprojecting host drops the guest's own sets of all three.

```js
layer.lastReprojection.pixelScale // 0.5 for a 2× frame composed at 1×, or null
receiver.replay.setPixelScale(0.5) // the replay's seam
receiver.replay.reprojectStats.scaledDraws
```

**Named screen targets** (0.6.10, receiver; RFC 0003 §4). A guest that
draws its scene into targets of its own and copies them to the screen with
full-screen quads (Cesium) names those targets on its frame-end, with the
view and projection it actually drew with:

```js
guest.endFrame({ viewId, screenTargets: [sceneFbo], viewMatrix, projectionMatrix })
// Cesium: the shim's attach() does it; an app that ends its own frames
guest.core.endFrame({ viewId, ...cesiumFrameEnd(scene) })

const receiver = makeNetGLHostReceiver({ gl, transport, reproject: {
  targets: 'named',
  // the frame-end's own view and projection, to the host's view now
  correction: (viewId, end) => end.viewMatrix
    ? reprojection(end, { viewMatrix: viewNow(), projectionMatrix: end.projectionMatrix })
    : null
} })
```

With `targets: 'named'` the draws into the named framebuffers get the
correction as screen draws do, and only it: not the viewport remap or the
pixel scales, since those targets are their own size and the copy to the
screen is what the remap scales. The copies must be exempt: a vertex shader
that declares `uniform mat4 netgl_reproject;` and doesn't apply it is never
moved (the opt-in, used as an exemption). `cesiumFrameEnd(scene)` names
Cesium's globe-depth and scene framebuffers and, for a frame with one
frustum, its view and the projection with that frustum's near and far;
for several frusta it leaves the matrices out, and the host should
correct nothing. Cesium's viewport-quad shaders and its log depth need a
patch to Cesium for this (the celestiary fork). `guest.idOf(handle)` is the
id the recorder gave a GL object.

The adapter also speaks the rest of the layer control plane (shapes from
RFC 0001, `docs/rfcs/0001-globe-orbit-layers.md`):

- **`layer:invalidate {reason?}`** (guest → host): the guest's scene changed
  while the camera and clock didn't (data arrived). The host re-sends the
  current view with a new `viewId` and redraws, still one view in flight.
  Guests post it with `postLayerInvalidate(transport, reason)` or the
  overlay guest's `guest.invalidate(reason)`.
- **`layer:hello`** (guest → host, repeated until acked): exposed as
  `layer.hello` and `onHello`, answered with `layer:hello-ack` from
  `acceptHello(hello)` (default `{ accepted: true }`). A hello also counts
  as the guest being ready for views.
- **Anchors:** `layer.subscribeAnchors(patterns)` posts
  `layer:anchors-subscribe {patterns}` once the guest is live, and again on
  each later hello, so it can be called early; `layer.onAnchors(cb)` / `onAnchors` deliver
  each `layer:anchors {viewId, timeMs, anchors}`, and `layer.anchors` holds
  the last.
- Anything else reaches `onControl`; `layer.postToGuest(msg)` sends
  anything else. For an iframe guest, control posts wait until it is live
  (`layer.live`: its first `layer:hello` or `netgl:ready`), then go in
  order: before that the iframe may not be on the guest's origin yet, and
  a post targeted at it would be dropped.

The view (`NetGLLayerView`): `viewMatrix` (ECEF metres → eye metres,
rigid, column-major), `projectionMatrix` (deck's, scale folded back in,
so clip space and depth are deck's), `viewport` (drawing-buffer pixels),
`pixelRatio`, `timeMs` (Unix ms, UTC) and `earth` (deck's sphere,
6,370,972 m). `globeLayerView(viewport, opts)` builds one on its own; it
returns null for a viewport that isn't a globe, including GlobeView's Web
Mercator mode above zoom 12, and the guest is skipped. `withLumaState(device,
fn)` is the bracket on its own. deck.gl and luma.gl aren't dependencies;
the adapter is typed structurally. Worked example: `apps/host-netgl-deck/`.

## `makeNetGLThreeOverlayGuest` — three.js overlay guest

A three.js scene drawn from the host's `layer:view`: no clears, a
transparent frame, the host's camera and projection (with the
`matrixWorldNeedsUpdate` a host-set camera matrix needs), and one frame per
view.

```js
import * as THREE from 'three'
import { makeNetGLThreeOverlayGuest, parentTransport } from '@pablo-mayrgundter/portal-netgl'

const guest = makeNetGLThreeOverlayGuest({
  WebGLRenderer: THREE.WebGLRenderer,
  scene, // ECEF metres; materials with depthWrite: false
  camera: new THREE.PerspectiveCamera(),
  transport: parentTransport({ hostOrigins: ['https://netmap.example'] }),
  onView: (view) => updateSatellites(view.timeMs)
})
guest.start() // announce, then render on each layer:view
```

## `makeNetGLImmediateLink` — same page, no iframe

When the guest framework runs in the host's own page (a Cesium globe inside
a three.js app), skip postMessage entirely. Hand the guest the link's
transport, and run each guest frame synchronously at the point in your
frame where its pixels belong:

```js
import { makeNetGLImmediateLink, makeNetGLCesiumGuest } from '@pablo-mayrgundter/portal-netgl'

const link = makeNetGLImmediateLink({ gl: renderer.getContext(), replay: { screen: {...} } })
const guest = makeNetGLCesiumGuest({ transport: link.transport })
const widget = new Cesium.CesiumWidget(el, { contextOptions: guest.contextOptions, useDefaultRenderLoop: false })
guest.attach(widget.scene)

// In your render loop:
link.frame(() => widget.render())   // Cesium's GL calls replay into your context as they happen
renderer.resetState()
```

Calls made inside `frame()` execute immediately; calls the guest makes
between frames (its state checkpoint, async resource uploads) are cloned,
queued and flushed at the start of the next `frame()`. No frame of latency,
no structured-clone of every call.

### Sub-frames: one guest, several draws per host frame

A host may need the guest drawn more than once in one of its frames, with
its own draws in between. Cesium calls an external renderer
(`scene.externalRenderers`, in the celestiary fork of Cesium) once per depth
frustum, with its framebuffer bound and the globe in its depth buffer, and
resets its own state after each call. Run `link.frame()` in each call, and
end each draw with the guest context's `subFrame()` instead of
`endFrame()`:

```js
import { makeNetGLImmediateLink, makeNetGLGuestContext } from '@pablo-mayrgundter/portal-netgl'

let target = null   // the framebuffer Cesium has bound for this pass
const link = makeNetGLImmediateLink({
  gl: scene.context._gl,   // Cesium's context: the guest replays into Cesium's frame
  replay: {
    screenFramebuffer: () => target,   // the guest's "screen" is Cesium's pass target
    screen: { clear: 'none' }          // keep Cesium's colour, depth and stencil
  }
})
const guestCtx = makeNetGLGuestContext({ canvas: shadowCanvas, transport: link.transport })
const city = makeMyThreeApp({ context: guestCtx.gl })   // any WebGL2 framework

scene.externalRenderers.add(new Cesium.ExternalRenderer({
  boundingVolume: cityBounds,
  render (p) {   // once per frustum, far to near
    target = p.framebuffer
    city.setCamera(p.viewMatrix, p.projectionMatrix)
    link.frame(() => {
      city.render()
      guestCtx.subFrame()
    })
  }
}))
```

`subFrame()` posts the same frame-end and the same state checkpoint as
`endFrame()`, so each draw starts from the guest's own GL state whatever
the host did in between. The difference is when the checkpoint goes out:
just before the guest's next GL call, which comes inside the next
`link.frame()`, so it replays there directly instead of being cloned into
the link's queue while it is closed. It works across host frames too, so
a guest drawn only this way can call `subFrame()` every time.

`endFrame({ checkpoint: false })` posts the frame-end alone. It's for a
host that doesn't touch the context between the guest's frames, or a guest
that resets its own state cache; anything else then replays from the
host's leftover state. What each costs, and why the checkpoint can't be
trimmed for a host like Cesium: DESIGN.md, [sub-frames](./DESIGN.md#sub-frames).

## Protocol

NetGL is two streams over a single transport (or, in wires 2 and 3, the
stream over a MessageChannel the host hands the guest):

- **Calls** (sender → receiver): `NetGLCall { name, args, returnId? }`
  for every GL call, plus `NetGLFrameEnd { type: 'netgl:frame-end',
  viewId? }` markers after each frame (`viewId`: the `layer:view` the
  frame was drawn for, from `endFrame({ viewId })`). Guests built on `makeNetGLGuestContext`
  follow each frame-end with a state checkpoint — ordinary calls that
  restore the guest's GL state — so framework state caches survive the
  host sharing the context (after `subFrame()`, the checkpoint comes just
  before the guest's next call instead). The checkpoint is built from state tracked
  off the call stream (`makeBindingTracker`, `makeScalarStateTracker`), so
  it makes no synchronous GL queries on the shadow. If you set GL state on
  the shadow context directly (not through the recorder), pass
  `scalarState: 'queried'` to `makeNetGLGuestContext` /
  `makeNetGLCesiumGuest`, which reads it back from the shadow at every
  frame end instead.
- **The shadow's draws** (0.6.2): by default the shadow executes every
  call, draws included, so it holds the guest's rendered frame for
  readback (Cesium's picking). A guest that never reads its own pixels (an
  overlay) can pass `makeNetGLGuestContext({ shadowDraws: false })`, or
  `makeNetGLCesiumGuest({ shadowDraws: false })` (0.6.6) for a Cesium app
  that never picks (its inputs off, heights from `globe.getHeight`): draws
  and clears (`draw*`, `clear`, `clearBuffer*`, `blitFramebuffer`) are
  recorded and shipped as ever but skipped on the shadow, so the guest's
  pixel work is done once, by the host's replay. State, uploads, handles
  and queries still run on the shadow, and the stream is unchanged. The
  cost: `readPixels`, picking and occlusion queries on the guest answer
  nothing meaningful, and draw-time GL errors aren't raised there.
  `guest.shadowDraws` is settable at any time (0.6.11), from the next
  call: a guest that reads its pixels on some frames only (a meter that
  samples one in four) turns it on for those frames and off for the rest.
- **Control** (host ↔ guest): `netgl:ready` handshake announcing the
  guest's anchor + background; `netgl:setPose` from the host with the
  coupled camera state (door portals), or `layer:view` with the host's
  exact view (overlays, `attachNetGLDeckLayer`).

**Wire versions.** Wire 1 (0.5 and before) posts one message per call
and per frame-end. Wire 2 (0.6):

- The guest's `netgl:ready` says `wire: 2`, and the host's
  `netgl:ready-ack` answers with the version it will read. A guest only
  batches after an ack that says 2, so it talks wire 1 to a 0.5 host, and
  a 0.6 host still reads a 0.5 guest's per-call messages. The same-page
  link acks without a version: its calls still replay as they're made.
- A frame's items (the checkpoint and calls since the last batch, then the
  frame-end) go as one `{ type: 'netgl:batch', batch: [...] }`; calls
  made between frames ride the next batch. Calls are copied when recorded
  so a held call keeps its values. The host handles each item as if it had
  come alone, so frame buffering, re-runs and the deferred deletes are as
  for single calls.
- A guest that says `port: 'stream' | 'all'` gets one end of a
  `MessageChannel` in the ack (transferred), when the host's transport
  posts to an exact origin. The guest's stream, and what the app posts
  through `guest.transport`, then flow over it; the guest's first port
  message, `netgl:port {seq, after}`, tells the host how many window items
  to wait for, so nothing is reordered across the switch. With `'all'`
  (the three.js overlay guest) the host's control comes over the port as
  well: use it only if your app listens through `guest.transport`.
  `makeNetGLGuestContext({ messageChannel, wire })` sets both.
- **Wire 3** (0.7): the guest says `wire: 3`, and a host that acks 3 gets
  each batch as `{ type: 'netgl:packed', ... }`: the frame's calls in one
  ArrayBuffer (opcodes and numbers in typed arrays, small uploads inline,
  strings in a table interned across frames), with large uploads in
  buffers of their own, all transferred. The recorder writes calls
  straight into it as they're made. The receiver unpacks it into the same
  calls, so nothing else on the host changes. A 0.7 guest sends a 0.6
  host (ack 2) call-object batches, and a 0.7 host reads 0.6 and 0.5
  guests. `makeNetGLPacker` / `makeNetGLUnpacker` are exported for other
  transports. Format and numbers: DESIGN.md, [Packed
  batches](./DESIGN.md#packed-batches-wire-3).
- The recorder ships only the elements a call reads (WebGL2's
  source-offset overloads, texture uploads cut by the unpack state,
  `vertexAttrib*v`), and lists its own copies for transfer. Your buffers
  are never transferred.

See [`DESIGN.md`](./DESIGN.md) for the architecture, the adoption
findings that surfaced building celestiary integration, and the open
problems on the roadmap.

## Status

Pre-1.0. The wire protocol shape is documented and exercised against a
real GL-heavy app (celestiary) but isn't ABI-stable across patch
releases. Lock to an exact version in production.

## Publishing (maintainers)

Releases are CI-driven via [npm Trusted Publishing][tp] (OIDC). No
long-lived `NPM_TOKEN` secret. Cutting a release:

1. Bump `version` in `packages/portal-netgl/package.json`.
2. Land on `main`.
3. The `npm-publish` workflow detects the version diff vs `@latest`
   and publishes, attaching a provenance attestation pointing at the
   commit + workflow run.

**Bootstrap (one-time, for the very first version)**: npm requires a
package to exist before you can configure trusted publishing for it,
so the v0.1.0 publish must come from a maintainer's laptop. Run the
following from the **repo root** — the `-w` flag targets the workspace
package by name regardless of cwd, so there's no risk of accidentally
publishing the root `portal-monorepo` (which is private + name-clashes
with an existing `portal` on npm anyway):

```sh
npm install                         # populate workspace symlinks
npm run build -w @pablo-mayrgundter/portal-netgl
npm run publish:portal-netgl        # interactive 2FA
```

Then configure the trusted publisher on npmjs.com:
[`https://www.npmjs.com/package/@pablo-mayrgundter/portal-netgl/access`](https://www.npmjs.com/package/@pablo-mayrgundter/portal-netgl/access)
→ Trusted Publishers → Add → GitHub Actions, with:

- Organization or user: `pablo-mayrgundter`
- Repository: `portal`
- Workflow filename: `npm-publish.yml`
- Environment name: *(leave blank, or set to `release` if you want an
  approval gate)*

From v0.1.1 onward, every release goes through CI.

[tp]: https://docs.npmjs.com/trusted-publishers

## License

MIT

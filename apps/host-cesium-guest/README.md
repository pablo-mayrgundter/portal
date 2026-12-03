# host-cesium-guest

A three.js host for **celestiary's hosted Cesium guest page**: Earth is one
Cesium globe on a site of its own
(`https://pablo-mayrgundter.github.io/cesium-portal/v9/cesium-guest.html`),
in a hidden cross-origin iframe; this page sends it a view per frame it
wants, and portal-netgl's receiver replays the WebGL2 calls Cesium made for
that view into this page's context. Stars behind and a torus knot in front
are three's. It's the portal-site version of celestiary's
[example host](https://github.com/celestiary/web/tree/main/examples/cesium-guest-host),
and the page's contract is celestiary's
[design/CesiumGuestAPI.md](https://github.com/celestiary/web/blob/main/design/CesiumGuestAPI.md).

```sh
npm run dev -w @portal/host-cesium-guest   # http://localhost:5192/
```

The guest answers only hosts on its allow-list, which has `http://localhost:*`
and `http://127.0.0.1:*`: the dev server works against the hosted page as is.
The deployed demo, at `https://pablo-mayrgundter.github.io/portal/cesium-guest/`,
needs `https://pablo-mayrgundter.github.io` on that list (celestiary's
`js/cesium-guest/origins.js`, `CESIUM_GUEST_HOSTS`); until the hosted page
has it, it never says `netgl:ready`, and the demo says so after 45 s.

| Param | |
|---|---|
| `?mode=canvas` | (default) drain the guest's frame straight into the canvas, between three's renders |
| `?mode=pass` | draw it as a pass of three's `EffectComposer`, sRGB-decoded into the chain's linear buffer |
| `?guest=<url>` | the guest page (default: the hosted `v9/` page, protocol 9) |
| `?data=<url>` | celestiary's data base, where the Blue Marble comes from (default `https://celestiary.org/`; must be on the guest's allow-list) |
| `?time=<ISO date>` | pin the clock, for the Sun's direction and the month's imagery (default: now) |
| `?body=earth` | the guest's body (the Moon and Mars need ion and come log-encoded) |

What to look for: a lit Earth with its night side a dim 5% of its day (the
guest's albedo floor), stars round it, the knot over it, and Cesium's
credits bottom right. Drag to orbit: the page paints on demand, one view in
flight, and a paint between the guest's frames re-runs the last one
corrected to the camera (the status counts them).

How it's wired:

- **`src/cesiumGuestHost.ts`**, the reusable part: `createCesiumGuestHost({
  renderer, guestUrl, data, onFrame, onCredits, onStatus, onError })` makes
  the iframe and `makeNetGLHostReceiver` (wire 3, reprojection with
  `targets: 'named'`), and returns `setCamera(camera, renderToEcef, opts)`,
  `drain(target)`, `depth()`, `ready`, `status`, `credits` and `stats`. It
  keeps one view in flight, keeps asking while the guest's tiles load and
  for 2 s after, and resets three's state round each drain.
- **`src/cesiumGuestView.ts`**, the arithmetic, no DOM or GL (tested in
  `cesiumGuestView.test.ts`): `viewOf` (a three.js camera to a
  `cesium:view` in ECEF metres), `ecefViewMatrix` (the view matrix Cesium
  has for it, what a late frame is corrected to), `projectionFor`,
  `nearFarOf`, `subsolarDirection`, `monthBlendOf`.
- **`src/cesiumGuestPass.ts`**: the guest's frame as an `EffectComposer` pass.
- **`src/host.ts`** and `index.html`: the page.

To check it locally against a guest of your own (two sites, as
celestiary's `yarn cesium-guest-example` does): build celestiary
(`CESIUM_ION_TOKEN= yarn build` in its checkout), serve its `docs/` with
CORS on one port, build this app and serve its `dist/` on another, and open
`http://127.0.0.1:<app>/?guest=http://localhost:<guest>/cesium-guest.html&data=http://localhost:<guest>/`.

## Pinning a version, and the allow-list

A `v<N>/` copy is frozen once celestiary's main moves past protocol N, and so
is the list of hosts built into it. A host added to the allow-list later is
let in only by the copies built after that: this demo first pinned `v8/`,
frozen before this site joined the list (celestiary/web#413), and the guest
never answered it. Pin the newest copy that has your origin, and move up when
you need a host or a fix the newer copy has.


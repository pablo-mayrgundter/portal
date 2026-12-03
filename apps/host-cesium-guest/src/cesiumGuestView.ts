// The Cesium guest page's views from a three.js camera (celestiary's
// design/CesiumGuestAPI.md, "The view"): the arithmetic a host needs, with no
// DOM and no GL. three only for its Vector3; the matrices are plain arrays,
// column-major, as WebGL takes them. Ported from celestiary's
// examples/cesium-guest-host/cesiumGuestView.js.

import { Vector3, type Matrix4, type PerspectiveCamera } from 'three'

/** A `cesium:view`'s view (celestiary's protocol.d.ts CesiumView), the fields this host sends. */
export type CesiumView = {
  /** The camera, ECEF metres. */
  position: number[]
  /** Where it looks, ECEF, unit. */
  direction: number[]
  /** Its up, ECEF, unit, at right angles to `direction`. */
  up: number[]
  /** Cesium's field of view across the wider side of the frame, radians. */
  fov: number
  /** [width, height] of the frame, the guest's pixels. */
  size: [number, number]
  /** The direction the Sun's light travels, ECEF, unit. */
  sunDirection: number[]
  /** The vertical field of view, radians. */
  fovyRad: number
  /** The camera's height over the ellipsoid, metres. */
  heightM: number
  /** Cesium's far plane, metres. */
  far: number
  /** The screen-space error's scale, 1 or more. */
  detail: number
  /** The near plane as a share of the height over the highest ground; null for Cesium's own. */
  nearShare: number | null
  /** Earth's imagery's month, 1-12. */
  month?: number
  /** The two months the date falls between, and b's share. */
  monthBlend?: MonthBlend
}

export type MonthBlend = { a: number; b: number; w: number }

export type ViewOptions = {
  /** [width, height] of the frame, CSS pixels. */
  size: [number, number]
  /** The light's travel direction, ECEF (subsolarDirection). */
  sunDirection: number[]
  month?: number
  monthBlend?: MonthBlend
  detail?: number
  /** NEAR_SHARE when the host corrects late frames; null for Cesium's own. */
  nearShare?: number | null
  /** The body's ellipsoid. */
  radii?: readonly number[]
}

/** WGS84's radii, metres: Earth's ellipsoid in the guest's Cesium. */
export const WGS84_RADII: readonly number[] = Object.freeze([6378137, 6378137, 6356752.314245179])
/** Cesium's default far plane, metres (celestiary's cesiumBody.js DEFAULT_FAR). */
export const DEFAULT_FAR = 5e8
/**
 * The near plane's share of the camera's height over the highest ground, for
 * a host that corrects late frames (celestiary's design/CesiumGuest.md, "A
 * hole round the point below"): celestiary's NEAR_SHARE.
 */
export const NEAR_SHARE = 0.02
// Earth's highest ground over the ellipsoid, with a margin past the terrain,
// for the far plane (celestiary's bodies.js terrainTopM, shellScale).
const SHELL_SCALE = 1.01

/**
 * Cesium's field of view spans the wider side of the frame; three's is
 * vertical.
 */
export const cesiumFov = (fovyRad: number, aspect: number): number =>
  aspect > 1 ? 2 * Math.atan(Math.tan(fovyRad / 2) * aspect) : fovyRad

/**
 * The height of an ECEF point over the ellipsoid along its ray from the
 * centre (as celestiary's frames.ellipsoidCameraPosition takes it), metres.
 */
export const heightOverEllipsoid = (p: readonly number[], radii: readonly number[] = WGS84_RADII): number => {
  const r = Math.hypot(p[0], p[1], p[2])
  if (r === 0) return -radii[0]
  const surface = 1 / Math.hypot(p[0] / r / radii[0], p[1] / r / radii[1], p[2] / r / radii[2])
  return r - surface
}

const _p = new Vector3()
const _d = new Vector3()
const _u = new Vector3()

/**
 * A `cesium:view`'s view for a three.js camera, given the matrix from the
 * host's world to ECEF metres (a rotation, a translation and a uniform scale):
 * the camera's world position through it, and its local -Z and +Y as
 * directions through it. The camera's matrixWorld must be current.
 */
export const viewOf = (camera: PerspectiveCamera, renderToEcef: Matrix4, {
  size, sunDirection, month, monthBlend, detail = 1, nearShare = NEAR_SHARE, radii = WGS84_RADII
}: ViewOptions): CesiumView => {
  _p.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(renderToEcef)
  // A camera looks down its local -Z, its up its local +Y.
  _d.set(0, 0, -1).transformDirection(camera.matrixWorld).transformDirection(renderToEcef)
  _u.set(0, 1, 0).transformDirection(camera.matrixWorld).transformDirection(renderToEcef)
  const position = [_p.x, _p.y, _p.z]
  const fovyRad = camera.fov * (Math.PI / 180)
  const view: CesiumView = {
    position,
    direction: [_d.x, _d.y, _d.z],
    up: [_u.x, _u.y, _u.z],
    fov: cesiumFov(fovyRad, size[0] / Math.max(1, size[1])),
    size: [Math.max(1, Math.round(size[0])), Math.max(1, Math.round(size[1]))],
    sunDirection: [...sunDirection],
    fovyRad,
    heightM: heightOverEllipsoid(position, radii),
    // Past the body from anywhere: Cesium's default clips it from beyond ~80 radii.
    far: Math.max(DEFAULT_FAR, Math.hypot(position[0], position[1], position[2]) + (2 * SHELL_SCALE * Math.max(...radii))),
    detail,
    nearShare
  }
  if (month !== undefined) view.month = month
  if (monthBlend) view.monthBlend = monthBlend
  return view
}

/**
 * The view matrix Cesium has for a view (Matrix4.computeView of its camera:
 * unit direction and up, right their cross), ECEF → eye, column-major: what a
 * late frame is corrected to.
 */
export const ecefViewMatrix = (view: Pick<CesiumView, 'position' | 'direction' | 'up'>): number[] => {
  const p = view.position
  const d = unit(view.direction)
  const u = unit(view.up)
  const r = unit([(d[1] * u[2]) - (d[2] * u[1]), (d[2] * u[0]) - (d[0] * u[2]), (d[0] * u[1]) - (d[1] * u[0])])
  return [r[0], u[0], -d[0], 0, r[1], u[1], -d[1], 0, r[2], u[2], -d[2], 0,
    -dot(r, p), -dot(u, p), dot(d, p), 1]
}

/**
 * A frame's projection for a view now: the frame's near and far (Cesium's,
 * its z row) with the view's field and aspect. After a resize the copy to the
 * screen stretches the frame to the new size, which keeps clip space, so the
 * correction lands in this one (celestiary's CesiumLayers._ecefProjection).
 */
export const projectionFor = (projection: ArrayLike<number>, view: Pick<CesiumView, 'fovyRad' | 'size'>): number[] => {
  const y = 1 / Math.tan(view.fovyRad / 2)
  const p = Array.from(projection)
  p[0] = y / (view.size[0] / Math.max(1, view.size[1]))
  p[5] = y
  return p
}

/** A frame's near and far, from its projection (a perspective one, column-major). */
export const nearFarOf = (p: ArrayLike<number>): { near: number; far: number } | null => {
  const near = p[14] / (p[10] - 1)
  const far = p[14] / (p[10] + 1)
  return near > 0 && far > near ? { near, far } : null
}

/**
 * The direction the Sun's light travels at a time (Unix ms), unit ECEF, from
 * the subsolar point: a low-precision solar position (about a degree), for a
 * host with no ephemeris of its own.
 */
export const subsolarDirection = (ms: number): number[] => {
  // Days from J2000.0.
  const n = (ms / 864e5) - 10957.5
  const rad = Math.PI / 180
  const meanLong = (280.460 + (0.9856474 * n)) * rad
  const meanAnom = (357.528 + (0.9856003 * n)) * rad
  const eclLong = meanLong + (((1.915 * Math.sin(meanAnom)) + (0.020 * Math.sin(2 * meanAnom))) * rad)
  const obliquity = (23.439 - (0.0000004 * n)) * rad
  const ra = Math.atan2(Math.cos(obliquity) * Math.sin(eclLong), Math.cos(eclLong))
  const dec = Math.asin(Math.sin(obliquity) * Math.sin(eclLong))
  // Greenwich mean sidereal time.
  const gmst = (280.46061837 + (360.98564736629 * n)) * rad
  const lng = ra - gmst
  const toSun = [Math.cos(dec) * Math.cos(lng), Math.cos(dec) * Math.sin(lng), Math.sin(dec)]
  return toSun.map((x) => -x)
}

/**
 * The two months a time falls between, and the later one's share, as
 * celestiary blends Earth's monthly imagery (monthly.js): each month's
 * imagery is its middle's.
 */
export const monthBlendOf = (ms: number): MonthBlend => {
  const d = new Date(ms)
  const y = d.getUTCFullYear()
  const m = d.getUTCMonth()
  const middle = (month: number): number => (Date.UTC(y, month, 1) + Date.UTC(y, month + 1, 1)) / 2
  const first = ms >= middle(m) ? m : m - 1
  const from = middle(first)
  const w = (ms - from) / (middle(first + 1) - from)
  return { a: (((first % 12) + 12) % 12) + 1, b: ((((first + 1) % 12) + 12) % 12) + 1, w }
}

const unit = (v: readonly number[]): number[] => {
  const n = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / n, v[1] / n, v[2] / n]
}

const dot = (a: readonly number[], b: readonly number[]): number => (a[0] * b[0]) + (a[1] * b[1]) + (a[2] * b[2])

// A frame shaped like celestiary's Cesium on its guest page (~250 draws, a
// few thousand calls), for the wire benchmarks. Per draw, what Cesium's
// `Context.draw` issues after its caches: a program switch now and then,
// the automatic uniforms that change every draw (two mat4s, a vec4, a vec3,
// a float), two texture units, the vertex array bound and unbound around
// the draw, and a render-state change on one draw in five. Per frame: the
// framebuffer binds, clears and viewport of a few passes, five small
// buffer updates (4 KB) and one imagery tile (256 × 256 RGBA).

export type CesiumLikeScene = {
  programs: WebGLProgram[]
  locations: WebGLUniformLocation[][]
  vaos: WebGLVertexArrayObject[]
  textures: WebGLTexture[]
  buffers: WebGLBuffer[]
  framebuffer: WebGLFramebuffer
  tile: Uint8Array
  update: Float32Array
  scratch: { mat4: Float32Array; vec4: Float32Array; vec3: Float32Array }
}

const UNIFORMS = ['czm_modelViewProjection', 'czm_modelView', 'u_color', 'u_center3D', 'u_alpha', 'u_dayTexture', 'u_nightTexture']

export const setUpCesiumLikeScene = (gl: WebGL2RenderingContext): CesiumLikeScene => {
  const programs: WebGLProgram[] = []
  const locations: WebGLUniformLocation[][] = []
  for (let p = 0; p < 24; p += 1) {
    const prog = gl.createProgram()!
    const vs = gl.createShader(0x8b31)!
    gl.shaderSource(vs, `#version 300 es\n// program ${p}\nin vec3 position;\nuniform mat4 czm_modelViewProjection;\nvoid main() { gl_Position = czm_modelViewProjection * vec4(position, 1.0); }\n`)
    gl.compileShader(vs)
    gl.attachShader(prog, vs)
    gl.linkProgram(prog)
    programs.push(prog)
    locations.push(UNIFORMS.map((u) => gl.getUniformLocation(prog, u)!))
  }
  const vaos = Array.from({ length: 250 }, () => gl.createVertexArray()!)
  const textures = Array.from({ length: 64 }, () => gl.createTexture()!)
  const buffers = Array.from({ length: 8 }, () => gl.createBuffer()!)
  return {
    programs,
    locations,
    vaos,
    textures,
    buffers,
    framebuffer: gl.createFramebuffer()!,
    tile: new Uint8Array(256 * 256 * 4).map((_, i) => i & 255),
    update: new Float32Array(1024).map((_, i) => i * 0.25),
    scratch: { mat4: new Float32Array(16), vec4: new Float32Array(4), vec3: new Float32Array(3) }
  }
}

/** Calls in one frame (for reports). */
export let cesiumLikeFrameCalls = 0

export const drawCesiumLikeFrame = (gl: WebGL2RenderingContext, s: CesiumLikeScene, frame: number, draws = 247): void => {
  let calls = 0
  const c = (n = 1) => {
    calls += n
  }
  // Passes: the scene's own framebuffer, then the screen.
  gl.bindFramebuffer(0x8d40, s.framebuffer)
  gl.viewport(0, 0, 1280, 720)
  gl.clearColor(0, 0, 0, 0)
  gl.clearDepth(1)
  gl.clear(0x4100)
  c(5)
  // Streamed data: a few buffer updates and an imagery tile.
  for (let i = 0; i < 5; i += 1) {
    gl.bindBuffer(0x8892, s.buffers[i])
    gl.bufferSubData(0x8892, i * 4096, s.update)
    c(2)
  }
  gl.activeTexture(0x84c0)
  gl.bindTexture(0x0de1, s.textures[frame % s.textures.length])
  gl.texSubImage2D(0x0de1, 0, 0, 0, 256, 256, 0x1908, 0x1401, s.tile)
  c(3)
  let program = -1
  for (let d = 0; d < draws; d += 1) {
    const p = (d * 7) % s.programs.length
    if (p !== program && d % 3 === 0) {
      gl.useProgram(s.programs[p])
      program = p
      c()
    }
    const loc = s.locations[program < 0 ? 0 : program]
    const m = s.scratch.mat4
    for (let i = 0; i < 16; i += 1) m[i] = Math.sin(frame + d + i)
    gl.uniformMatrix4fv(loc[0], false, m)
    for (let i = 0; i < 16; i += 1) m[i] = Math.cos(frame + d + i)
    gl.uniformMatrix4fv(loc[1], false, m)
    s.scratch.vec4.set([d / draws, 0.5, 0.25, 1])
    gl.uniform4fv(loc[2], s.scratch.vec4)
    s.scratch.vec3.set([6378137 + d, -d * 1.5, frame])
    gl.uniform3fv(loc[3], s.scratch.vec3)
    gl.uniform1f(loc[4], 1 - d / draws)
    c(5)
    for (let t = 0; t < 2; t += 1) {
      gl.activeTexture(0x84c0 + t)
      gl.bindTexture(0x0de1, s.textures[(d + t) % s.textures.length])
      c(2)
    }
    if (d % 5 === 0) {
      if (d % 10 === 0) gl.enable(0x0be2)
      else gl.disable(0x0be2)
      gl.depthMask(d % 10 !== 0)
      c(2)
    }
    gl.bindVertexArray(s.vaos[d % s.vaos.length])
    gl.drawElements(4, 600 + (d % 13) * 96, 0x1405, 0)
    gl.bindVertexArray(null)
    c(3)
  }
  gl.bindFramebuffer(0x8d40, null)
  gl.drawArrays(4, 0, 3)
  c(2)
  cesiumLikeFrameCalls = calls
}

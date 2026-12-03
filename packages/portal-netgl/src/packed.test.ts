// Wire 3's packed batches: every value shape round-trips exactly, the
// recorder's direct path packs what its encoder would have produced, the
// string table follows across batches, and a whole guest → host session on
// wire 3 replays the same calls as on wire 2.

import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import type { NetGLCall, NetGLEncodedValue, NetGLStreamItem } from './messages.js'
import { isNetGLPackedBatch, makeNetGLPacker, makeNetGLUnpacker, NETGL_PACK_INLINE_MAX, type NetGLPackedBatch } from './packed.js'
import { makeNetGLRecorderSession } from './recorder.js'
import { makeNetGLGuestContext, type NetGLGuestContextConfig } from './guest-context.js'
import { makeNetGLHostReceiver, type NetGLHostReceiverConfig } from './host-receiver.js'
import type { NetGLTransport } from './renderer.js'

// --- Helpers --------------------------------------------------------------

const CTORS: Record<string, new (b: ArrayBufferLike, o: number, l: number) => ArrayLike<number>> = {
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

// Encoded values with their buffers replaced by what they hold, so two
// encodings of one call compare equal however their bytes are laid out.
// Numbers are boxed so NaN and -0 compare exactly.
const norm = (v: unknown): unknown => {
  if (typeof v === 'number') return { num: Object.is(v, -0) ? '-0' : String(v) }
  if (v === null || typeof v !== 'object') return v
  if (Array.isArray(v)) return v.map(norm)
  const o = v as Record<string, unknown>
  if ('__netgl_typedarray' in o) {
    try {
      const view = new CTORS[o.__netgl_typedarray as string](o.buffer as ArrayBuffer, o.offset as number, o.length as number)
      return { typed: o.__netgl_typedarray, values: Array.from(view).map(norm) }
    } catch {
      // Not a view the replay can make: compare it as it is.
      return { typed: o.__netgl_typedarray, offset: o.offset, length: o.length, bytes: Array.from(new Uint8Array(o.buffer as ArrayBuffer)) }
    }
  }
  if ('__netgl_arraybuffer' in o) return { arraybuffer: Array.from(new Uint8Array(o.__netgl_arraybuffer as ArrayBuffer)) }
  if ('__netgl_imagedata' in o) return { imagedata: [o.width, o.height, Array.from(new Uint8Array(o.buffer as ArrayBuffer))] }
  if (ArrayBuffer.isView(v)) return { view: v.constructor.name, values: Array.from(v as unknown as ArrayLike<number>).map(norm) }
  const out: Record<string, unknown> = {}
  for (const k of Object.keys(o)) out[k] = norm(o[k])
  return out
}

// Pack, cross a structured clone with the transfer list (as postMessage
// does), unpack.
const roundTrip = (fill: (p: ReturnType<typeof makeNetGLPacker>) => void, unpacker = makeNetGLUnpacker()) => {
  const packer = makeNetGLPacker()
  fill(packer)
  const out = packer.flush()!
  const msg = structuredClone(out.msg, { transfer: out.transfer }) as NetGLPackedBatch
  return { items: unpacker.unpack(msg), msg: out.msg, cloned: msg }
}

// A shadow that answers what the recorder asks, mints a new object per
// create call, and does nothing else.
const fakeShadow = (): WebGL2RenderingContext =>
  new Proxy({} as Record<string, unknown>, {
    get: (_t, p: string) => {
      if (p === 'getParameter') return (pname: number) => (pname === 0x0cf5 ? 4 : 0)
      if (p === 'getUniformLocation' || p === 'fenceSync' || p.startsWith('create')) return () => ({ p })
      return () => undefined
    }
  }) as unknown as WebGL2RenderingContext

class FakeImageData {
  constructor(public data: Uint8ClampedArray, public width: number, public height: number) {}
}
class FakeImageBitmap {
  width = 2
  height = 2
}
const g = globalThis as Record<string, unknown>
const saved = { ImageData: g.ImageData, ImageBitmap: g.ImageBitmap }
beforeAll(() => {
  g.ImageData = FakeImageData
  g.ImageBitmap = FakeImageBitmap
})
afterAll(() => {
  g.ImageData = saved.ImageData
  g.ImageBitmap = saved.ImageBitmap
})

const NUMBERS = [
  0, -0, 1, 15, 16, 2 ** 28 - 1, 2 ** 28, 2 ** 32 - 1, 2 ** 32, 2 ** 53, -1, -(2 ** 31), -(2 ** 31) - 1,
  0.5, -0.25, 1e-300, Number.MAX_VALUE, Number.MIN_VALUE, NaN, Infinity, -Infinity, Math.PI
]

// --- Every encoded shape --------------------------------------------------

describe('packed batches: encoded values', () => {
  const ta = (name: string, buffer: ArrayBuffer, offset: number, length: number): NetGLEncodedValue => ({
    __netgl_typedarray: name,
    buffer,
    offset,
    length
  })

  const calls = (): NetGLCall[] => {
    const big = new Float32Array(NETGL_PACK_INLINE_MAX / 4 + 10).map((_, i) => i * 0.5)
    const pixels = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16])
    return [
      { name: 'uniform1f', args: [{ __netgl_handle: 3 }, 0.5] },
      { name: 'numbers', args: NUMBERS },
      { name: 'misc', args: [null, true, false, '', 'u_modelViewMatrix', 'é ✓ 漢字'] },
      { name: 'handles', args: [{ __netgl_handle: 1 }, { __netgl_handle: 2 ** 28 - 1 }, { __netgl_handle: 2 ** 28 }, { __netgl_handle: 2 ** 32 - 1 }, { __netgl_handle: 0 }] },
      { name: 'createBuffer', args: [], returnId: 7 },
      { name: 'createTexture', args: [], returnId: 2 ** 31 },
      { name: 'getUniformLocation', args: [{ __netgl_handle: 4 }, 'czm_viewerPositionWC'], returnId: 0 },
      { name: 'drawBuffers', args: [[0x8ce0, 0x8ce1, 0, 0x8ce3]] },
      { name: 'nested', args: [[[1, [2, [3]]], [], ['a', null, true]]] },
      { name: 'shaderSource', args: [{ __netgl_handle: 5 }, '#version 300 es\n' + 'void main() {}\n'.repeat(100)] },
      ...Object.keys(CTORS).map((name) => {
        const C = CTORS[name] as unknown as { new (n: number): ArrayLike<number> & { buffer: ArrayBuffer }; BYTES_PER_ELEMENT: number }
        const arr = new C(12)
        for (let i = 0; i < 12; i += 1) (arr as unknown as number[])[i] = name.startsWith('Float') ? i - 5.5 : i * 7 - 20
        // A view at an offset into the buffer, as the recorder leaves the app's whole arrays.
        return { name: 'typed', args: [ta(name, arr.buffer, 4 * C.BYTES_PER_ELEMENT, 6), ta(name, arr.buffer, 0, 0)] } as NetGLCall
      }),
      { name: 'uniform4fv', args: [{ __netgl_handle: 9 }, ta('Float32Array', new Float32Array([NaN, -0, Infinity, -Infinity]).buffer, 0, 4)] },
      { name: 'bufferData', args: [0x8892, ta('Float32Array', big.buffer, 0, big.length), 0x88e4] },
      { name: 'bufferSubData', args: [0x8892, 8, ta('Float32Array', big.buffer, 40, 100)] },
      { name: 'bufferData', args: [0x8892, { __netgl_arraybuffer: new Uint8Array([9, 8, 7]).buffer }, 0x88e4] },
      { name: 'texImage2D', args: [0x0de1, 0, 0x1908, 0x1908, 0x1401, { __netgl_imagedata: true, width: 2, height: 2, buffer: pixels.buffer }] }
    ]
  }

  it('round-trips every call shape exactly', () => {
    const sent = calls()
    const { items } = roundTrip((p) => {
      for (const c of sent) p.item(c)
    })
    expect(items.length).toBe(sent.length)
    expect(items.map(norm)).toEqual(calls().map(norm))
    // Typed arrays come back as views the replay can make in place.
    for (const item of items) {
      for (const a of (item as NetGLCall).args) {
        const o = a as { __netgl_typedarray?: string; offset?: number; length?: number; buffer?: ArrayBuffer }
        if (o && typeof o === 'object' && o.__netgl_typedarray) expect(() => new CTORS[o.__netgl_typedarray!](o.buffer!, o.offset!, o.length!)).not.toThrow()
      }
    }
  })

  it('keeps returnId absent when the call has none', () => {
    const { items } = roundTrip((p) => p.item({ name: 'drawArrays', args: [4, 0, 3] }))
    expect(items[0]).toEqual({ name: 'drawArrays', args: [4, 0, 3] })
    expect('returnId' in items[0]).toBe(false)
  })

  it('carries frame-ends and what it can’t pack as objects, in order', () => {
    const end = { type: 'netgl:frame-end' as const, viewId: 4, part: 'second', screenTargets: [3, 9], viewMatrix: Array.from({ length: 16 }, (_, i) => i - 0.5), projectionMatrix: Array.from({ length: 16 }, (_, i) => -i) }
    const odd: NetGLStreamItem[] = [
      { name: 'texImage2D', args: [0x0de1, 0, 0x1908, 0x1908, 0x1401, { __netgl_imagebitmap: { w: 1 } as unknown as ImageBitmap }] },
      { name: 'big', args: [{ __netgl_typedarray: 'BigInt64Array', buffer: new ArrayBuffer(8), offset: 0, length: 1 }] },
      { name: 'bad', args: [{ __netgl_typedarray: 'Float32Array', buffer: new ArrayBuffer(8), offset: 2, length: 1 }] },
      { name: 'unknownShape', args: [{ what: 1 } as unknown as NetGLEncodedValue] },
      { name: 'many', args: Array.from({ length: 64 }, (_, i) => i) }
    ]
    const sent: NetGLStreamItem[] = [{ name: 'a', args: [1] }, odd[0], { name: 'b', args: [2] }, end, ...odd.slice(1), { name: 'c', args: [3] }]
    const { items, msg } = roundTrip((p) => {
      for (const s of sent) p.item(s)
    })
    expect(msg.objs?.length).toBe(odd.length + 1)
    expect(items.map(norm)).toEqual(sent.map(norm))
  })

  it('transfers the payload buffers listed as the recorder’s, and clones the rest', () => {
    const mine = new Float32Array(NETGL_PACK_INLINE_MAX / 4 + 1)
    const app = new Float32Array(NETGL_PACK_INLINE_MAX / 4 + 1)
    const packer = makeNetGLPacker()
    packer.item({ name: 'bufferData', args: [0x8892, { __netgl_typedarray: 'Float32Array', buffer: mine.buffer, offset: 0, length: mine.length }, 0x88e4] }, [mine.buffer])
    packer.item({ name: 'bufferData', args: [0x8892, { __netgl_typedarray: 'Float32Array', buffer: app.buffer, offset: 0, length: app.length }, 0x88e4] })
    // The same buffer twice: listed once.
    packer.item({ name: 'bufferSubData', args: [0x8892, 0, { __netgl_typedarray: 'Float32Array', buffer: mine.buffer, offset: 0, length: mine.length }] }, [mine.buffer])
    const out = packer.flush()!
    expect(out.transfer).toEqual([out.msg.buf, mine.buffer])
    expect(out.msg.bufs).toEqual([mine.buffer, app.buffer])
    structuredClone(out.msg, { transfer: out.transfer })
    expect(mine.byteLength).toBe(0)
    expect(app.byteLength).toBeGreaterThan(0)
  })
})

// --- The recorder's direct path -------------------------------------------

describe('packed batches: the recorder writes calls directly', () => {
  // The same script through the recorder twice: encoded and posted (as wire
  // 2 does, with snapshot), and written into a packer. The unpacked calls
  // must equal the encoded ones.
  const script = (gl: WebGL2RenderingContext) => {
    const prog = gl.createProgram()
    const buf = gl.createBuffer()
    const tex = gl.createTexture()
    const loc = gl.getUniformLocation(prog!, 'u_color')
    gl.useProgram(prog)
    gl.bindBuffer(0x8892, buf)
    const scratch = new Float32Array(16)
    for (let i = 0; i < 3; i += 1) {
      scratch.fill(i + 0.25)
      gl.uniformMatrix4fv(loc, false, scratch)
    }
    for (const n of NUMBERS) gl.uniform1f(loc, n)
    gl.uniform1i(loc, -7)
    gl.uniform4fv(loc, new Float32Array([1, 2, 3, 4, 5, 6, 7, 8]), 2, 4)
    gl.uniform3iv(loc, new Int32Array([-1, 2, -3]))
    gl.uniform2uiv(loc, new Uint32Array([2 ** 32 - 1, 0]))
    const heap = new Float32Array(1000).map((_, i) => i)
    gl.bufferSubData(0x8892, 16, heap, 500, 20)
    gl.bufferData(0x8892, heap.subarray(10, 30), 0x88e4)
    gl.bufferData(0x8892, new Float32Array(NETGL_PACK_INLINE_MAX / 4 + 3).fill(3), 0x88e4)
    gl.bufferData(0x8892, new Uint8Array([1, 2, 3]).buffer, 0x88e4)
    gl.bufferData(0x8892, 4096, 0x88e8)
    gl.bindTexture(0x0de1, tex)
    gl.pixelStorei(0x0cf5, 1)
    gl.texImage2D(0x0de1, 0, 0x1908, 3, 1, 0, 0x1907, 0x1401, new Uint8Array(64).map((_, i) => i))
    gl.texImage2D(0x0de1, 0, 0x1908, 2, 2, 0, 0x1908, 0x1401, null)
    gl.texImage2D(0x0de1, 0, 0x1908, 0x1908, 0x1401, new FakeImageData(new Uint8ClampedArray(16).fill(200), 2, 2) as unknown as ImageData)
    for (const C of [Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float64Array]) {
      gl.bufferSubData(0x8892, 0, new C(new C(10).fill(5).buffer, 2 * C.BYTES_PER_ELEMENT, 5))
    }
    gl.drawBuffers([0x8ce0, 0, 0x8ce2])
    gl.shaderSource(gl.createShader(0x8b31)!, '#version 300 es\n' + 'precision highp float;\n'.repeat(40))
    gl.vertexAttrib4fv(1, new Float32Array([1, 2, 3, 4, 5]))
    gl.clearBufferfv(0x1800, 0, [0, 0.5, 1, 1])
    gl.enable(0x0b71)
    gl.depthMask(false)
    gl.colorMask(true, false, true, undefined as unknown as boolean)
    gl.bindFramebuffer(0x8d40, null)
    gl.drawElements(4, 36, 0x1403, 0)
    gl.fenceSync(0x9117, 0)
  }

  it('packs exactly what the encoder produces', () => {
    const encoded: NetGLCall[] = []
    const a = makeNetGLRecorderSession(fakeShadow(), (call) => encoded.push(call), { scalarState: 'queried' })
    a.snapshot = true
    script(a.gl)

    const posted: NetGLCall[] = []
    const b = makeNetGLRecorderSession(fakeShadow(), (call) => posted.push(call), { scalarState: 'queried' })
    b.snapshot = true
    const packer = makeNetGLPacker()
    b.pack = packer
    script(b.gl)
    expect(posted).toEqual([]) // everything went straight into the batch
    const out = packer.flush()!
    expect(out.msg.objs).toBeUndefined()
    const items = makeNetGLUnpacker().unpack(structuredClone(out.msg, { transfer: out.transfer }) as NetGLPackedBatch)
    expect(items.map(norm)).toEqual(encoded.map(norm))
  })

  it('leaves the app’s arrays intact and keeps each call’s values', () => {
    const packer = makeNetGLPacker()
    const r = makeNetGLRecorderSession(fakeShadow(), () => {}, { scalarState: 'queried' })
    r.pack = packer
    const loc = r.gl.getUniformLocation(r.gl.createProgram()!, 'u')
    const scratch = new Float32Array(4)
    const big = new Float32Array(NETGL_PACK_INLINE_MAX)
    for (const v of [1, 2, 3]) {
      scratch.fill(v)
      r.gl.uniform4fv(loc, scratch)
    }
    r.gl.bufferData(0x8892, big, 0x88e4)
    const out = packer.flush()!
    structuredClone(out.msg, { transfer: out.transfer })
    expect(scratch.byteLength).toBe(16)
    expect(big.byteLength).toBe(NETGL_PACK_INLINE_MAX * 4)
  })

  it('refuses a call with an argument it can’t pack, and the recorder posts it as before', () => {
    const posted: Array<{ call: NetGLCall; urgent?: boolean }> = []
    const packer = makeNetGLPacker()
    const r = makeNetGLRecorderSession(fakeShadow(), (call, _t, urgent) => posted.push({ call, urgent }), { scalarState: 'queried' })
    r.pack = packer
    r.gl.drawArrays(4, 0, 3)
    r.gl.texImage2D(0x0de1, 0, 0x1908, 0x1908, 0x1401, new FakeImageBitmap() as unknown as ImageBitmap)
    r.gl.bufferSubData(0x8892, 0, new DataView(new ArrayBuffer(4)))
    // Refused part way: what it wrote for the earlier arguments is undone.
    ;(r.gl as unknown as Record<string, (...a: unknown[]) => void>).fooCall('fresh', new ArrayBuffer(8), new Float32Array(NETGL_PACK_INLINE_MAX), [1, new FakeImageBitmap()])
    r.gl.drawArrays(4, 0, 6)
    expect(packer.count).toBe(2)
    expect(posted.map((p) => [p.call.name, p.urgent])).toEqual([
      ['texImage2D', true],
      ['bufferSubData', undefined],
      ['fooCall', true]
    ])
    const out = packer.flush()!
    expect(out.msg.defs).toEqual(['drawArrays'])
    expect(out.msg.bufs).toBeUndefined()
    expect(out.transfer).toEqual([out.msg.buf])
    expect(makeNetGLUnpacker().unpack(out.msg)).toEqual([
      { name: 'drawArrays', args: [4, 0, 3] },
      { name: 'drawArrays', args: [4, 0, 6] }
    ])
  })
})

// --- The string table -----------------------------------------------------

describe('packed batches: strings', () => {
  it('interns names across batches and sends long strings once each', () => {
    const packer = makeNetGLPacker()
    const unpacker = makeNetGLUnpacker()
    const long = 'x'.repeat(1000)
    const send = () => {
      const out = packer.flush()!
      return { msg: out.msg, items: unpacker.unpack(structuredClone(out.msg, { transfer: out.transfer }) as NetGLPackedBatch) }
    }
    packer.item({ name: 'getUniformLocation', args: [{ __netgl_handle: 1 }, 'u_a'], returnId: 2 })
    packer.item({ name: 'shaderSource', args: [{ __netgl_handle: 3 }, long] })
    packer.item({ name: 'getUniformLocation', args: [{ __netgl_handle: 1 }, 'u_a'], returnId: 4 })
    const first = send()
    expect(first.msg.s0).toBe(0)
    expect(first.msg.defs).toEqual(['getUniformLocation', 'u_a', 'shaderSource'])
    expect(first.msg.lits).toEqual([long])
    packer.item({ name: 'getUniformLocation', args: [{ __netgl_handle: 1 }, 'u_a'], returnId: 5 })
    packer.item({ name: 'uniform1f', args: [{ __netgl_handle: 5 }, 1] })
    const second = send()
    expect(second.msg.s0).toBe(3)
    expect(second.msg.defs).toEqual(['uniform1f'])
    expect(second.items).toEqual([
      { name: 'getUniformLocation', args: [{ __netgl_handle: 1 }, 'u_a'], returnId: 5 },
      { name: 'uniform1f', args: [{ __netgl_handle: 5 }, 1] }
    ])
    expect(unpacker.strings).toBe(4)
  })

  it('refuses a batch whose strings never arrived, and follows a guest that restarted', () => {
    const unpacker = makeNetGLUnpacker()
    const a = makeNetGLPacker()
    a.item({ name: 'one', args: [] })
    a.flush()
    a.item({ name: 'two', args: [] })
    const lost = a.flush()!
    expect(() => unpacker.unpack(lost.msg)).toThrow(/never arrived/)
    // A new guest counts from 0: the table is replaced.
    const b = makeNetGLPacker()
    b.item({ name: 'three', args: ['s'] })
    expect(unpacker.unpack(b.flush()!.msg)).toEqual([{ name: 'three', args: ['s'] }])
    expect(unpacker.strings).toBe(2)
  })

  it('defines a batch’s strings again after a post that failed', () => {
    const packer = makeNetGLPacker()
    const unpacker = makeNetGLUnpacker()
    packer.item({ name: 'useProgram', args: ['p'] })
    packer.abort(packer.flush()!.msg)
    packer.item({ name: 'useProgram', args: ['p'] })
    const out = packer.flush()!
    expect(out.msg.s0).toBe(0)
    expect(out.msg.defs).toEqual(['useProgram', 'p'])
    expect(unpacker.unpack(out.msg)).toEqual([{ name: 'useProgram', args: ['p'] }])
  })

  it('rejects malformed batches', () => {
    const packer = makeNetGLPacker()
    packer.item({ name: 'drawArrays', args: [4, 0, 3] })
    const { msg } = packer.flush()!
    expect(() => makeNetGLUnpacker().unpack({ ...msg, n: 2 })).toThrow(/truncated/)
    expect(() => makeNetGLUnpacker().unpack({ ...msg, w: msg.w + 100 })).toThrow(/malformed/)
    const bad = new Uint32Array(msg.buf.slice(0))
    bad[1] = 15 // an unknown tag
    expect(() => makeNetGLUnpacker().unpack({ ...msg, buf: bad.buffer })).toThrow(/unknown value tag/)
  })
})

// --- Guest to host --------------------------------------------------------

type Listener = (m: unknown) => void
const ANCHOR = { position: [0, 0, 0] as const, normal: [0, 0, 1] as const, up: [0, 1, 0] as const }
const settle = (ms = 30) => new Promise((r) => setTimeout(r, ms))

// Asynchronous delivery with a structured clone and the transfer list, as
// postMessage; records what kind of message each was.
const windowPair = () => {
  const toHost = new Set<Listener>()
  const toGuest = new Set<Listener>()
  const on = (s: Set<Listener>) => (l: Listener) => {
    s.add(l)
    return () => s.delete(l)
  }
  const kinds: string[] = []
  const guest: NetGLTransport = {
    post(m, transfer) {
      kinds.push((m as { type?: string }).type ?? (m as { name?: string }).name ?? '?')
      const c = structuredClone(m, { transfer: transfer ?? [] })
      setTimeout(() => {
        for (const l of [...toHost]) l(c)
      }, 0)
    },
    onMessage: on(toGuest)
  }
  const host = {
    outputOrigin: 'https://guest.example',
    post(m: unknown, transfer?: Transferable[]) {
      const c = structuredClone(m, { transfer: transfer ?? [] })
      setTimeout(() => {
        for (const l of [...toGuest]) l(c)
      }, 0)
    },
    onMessage: on(toHost)
  } as NetGLTransport
  return { guest, host, kinds }
}

const mockHostGl = () => {
  const calls: Array<{ name: string; args: unknown[] }> = []
  let n = 0
  const gl = new Proxy({}, {
    get: (_: unknown, name: string) => (...args: unknown[]) => {
      calls.push({ name, args })
      return name.startsWith('create') || name === 'getUniformLocation' || name === 'fenceSync' ? { minted: (n += 1) } : undefined
    }
  }) as unknown as WebGL2RenderingContext
  return { gl, calls }
}

const session = async (opts: { guest?: Partial<NetGLGuestContextConfig>; host?: Partial<NetGLHostReceiverConfig> }) => {
  const pair = windowPair()
  const host = mockHostGl()
  const errors: unknown[] = []
  const receiver = makeNetGLHostReceiver({ gl: host.gl, transport: pair.host, onError: (e) => errors.push(e), messageChannel: false, ...opts.host })
  const guest = makeNetGLGuestContext({
    canvas: { getContext: () => fakeShadow() } as unknown as HTMLCanvasElement,
    transport: pair.guest,
    messageChannel: false,
    ...opts.guest
  })
  guest.announce(ANCHOR)
  await settle()
  return { pair, host, receiver, guest, errors }
}

// A few frames of what a Cesium-like guest does, with every kind of item.
const drive = async (s: Awaited<ReturnType<typeof session>>) => {
  const { guest, receiver } = s
  const gl = guest.gl
  const drawn: Array<Array<{ name: string; args: unknown[] }>> = []
  const prog = gl.createProgram()!
  const vs = gl.createShader(0x8b31)!
  gl.shaderSource(vs, 'attribute vec3 p; uniform mat4 m; void main() { gl_Position = m * vec4(p, 1.0); }')
  gl.compileShader(vs)
  gl.attachShader(prog, vs)
  gl.linkProgram(prog)
  const loc = gl.getUniformLocation(prog, 'm')
  const vao = gl.createVertexArray()
  const fb = gl.createFramebuffer()
  const scratch = new Float32Array(16)
  for (let frame = 0; frame < 3; frame += 1) {
    gl.bindFramebuffer(0x8d40, fb)
    gl.clearBufferfv(0x1800, 0, [0, 0, 0, frame])
    gl.useProgram(prog)
    gl.bindVertexArray(vao)
    for (let d = 0; d < 20; d += 1) {
      scratch.fill(frame * 100 + d)
      gl.uniformMatrix4fv(loc, false, scratch)
      gl.uniform1f(loc, d === 3 ? NaN : d === 4 ? -0 : d / 3)
      gl.drawElements(4, 36 + d, 0x1403, 0)
    }
    if (frame === 1) {
      const b = gl.createBuffer()
      gl.bindBuffer(0x8892, b)
      gl.bufferData(0x8892, new Float32Array(NETGL_PACK_INLINE_MAX).fill(frame), 0x88e4)
      gl.texImage2D(0x0de1, 0, 0x1908, 0x1908, 0x1401, new FakeImageBitmap() as unknown as ImageBitmap)
      gl.deleteBuffer(b)
    }
    guest.subFrame({ viewId: frame, part: 'a' })
    gl.bindFramebuffer(0x8d40, null)
    gl.drawArrays(4, 0, 3)
    guest.endFrame({ viewId: frame, screenTargets: [fb], viewMatrix: Array.from({ length: 16 }, (_, i) => i), projectionMatrix: Array.from({ length: 16 }, (_, i) => i / 7) })
    await settle()
    s.host.calls.length = 0
    receiver.drain()
    drawn.push(s.host.calls.slice())
    // A re-run of the last frame, uploads skipped.
    s.host.calls.length = 0
    receiver.drain()
    drawn.push(s.host.calls.slice())
  }
  return drawn
}

describe('wire 3 end to end', () => {
  it('replays the same calls as wire 2, checkpoints, sub-frames, urgent calls and re-runs included', async () => {
    const two = await session({ guest: { wire: 2 } })
    const three = await session({})
    expect(two.guest.wire.version).toBe(2)
    expect(three.guest.wire.version).toBe(3)
    expect(three.receiver.wire.version).toBe(3)
    const a = await drive(two)
    const b = await drive(three)
    expect(b.map((f) => f.map(norm))).toEqual(a.map((f) => f.map(norm)))
    expect(b.flat().length).toBeGreaterThan(100)
    expect(three.errors).toEqual([])
    expect(two.errors).toEqual([])
    // Packed batches, and the urgent call alone as a batch of one.
    expect(three.pair.kinds.filter((k) => k === 'netgl:packed').length).toBeGreaterThanOrEqual(6)
    expect(three.pair.kinds.filter((k) => k === 'netgl:batch').length).toBe(1)
    expect(two.pair.kinds).not.toContain('netgl:packed')
    expect(three.receiver.wire.bytes).toBe(three.guest.wire.bytes)
    expect(three.receiver.wire.bytes).toBeGreaterThan(NETGL_PACK_INLINE_MAX * 4)
  })

  it('a wire-3 guest sends batches of call objects to a wire-2 host', async () => {
    const s = await session({ host: { wire: 2 }, guest: { checkpoints: false } })
    expect(s.guest.wire.version).toBe(2)
    expect(s.receiver.wire.version).toBe(2)
    s.guest.gl.drawArrays(4, 0, 3)
    s.guest.endFrame()
    await settle()
    expect(s.pair.kinds.slice(-1)).toEqual(['netgl:batch'])
    s.receiver.drain()
    expect(s.host.calls.map((c) => c.name)).toEqual(['drawArrays'])
  })

  it('a wire-3 host reads a wire-2 guest’s batches and a wire-1 guest’s calls', async () => {
    for (const wire of [1, 2] as const) {
      const s = await session({ guest: { wire, checkpoints: false } })
      expect(s.receiver.wire.version).toBe(wire)
      s.guest.gl.drawArrays(4, 0, 3)
      s.guest.endFrame()
      await settle()
      expect(s.pair.kinds).not.toContain('netgl:packed')
      s.receiver.drain()
      expect(s.host.calls.map((c) => c.name)).toEqual(['drawArrays'])
    }
  })

  it('reports a batch it can’t unpack and goes on', async () => {
    const s = await session({ guest: { checkpoints: false } })
    s.guest.gl.drawArrays(4, 0, 1)
    s.guest.endFrame()
    await settle()
    // A batch that claims strings the host never got.
    const packer = makeNetGLPacker()
    packer.item({ name: 'x', args: [] })
    s.pair.guest.post({ ...packer.flush()!.msg, s0: 100000 })
    await settle()
    expect(s.errors.length).toBe(1)
    s.guest.gl.drawArrays(4, 0, 2)
    s.guest.endFrame()
    await settle()
    s.receiver.drain()
    expect(s.host.calls.map((c) => `${c.name}${c.args[2]}`)).toEqual(['drawArrays1', 'drawArrays2'])
  })

  it('a packed batch is recognised as one', () => {
    const packer = makeNetGLPacker()
    packer.item({ name: 'x', args: [] })
    expect(isNetGLPackedBatch(packer.flush()!.msg)).toBe(true)
    expect(isNetGLPackedBatch({ type: 'netgl:packed' })).toBe(false)
  })
})

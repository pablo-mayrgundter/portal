// Wire 3: a frame's batch packed into one ArrayBuffer.
//
// Wire 2 posts a frame as `{ type: 'netgl:batch', batch: NetGLCall[] }`:
// a few thousand small objects, each with an args array, many with a typed
// array copied into an ArrayBuffer of its own and listed for transfer.
// Structured clone walks every one of them twice (serialise in the guest's
// synchronous postMessage, deserialise on the host), and the guest builds
// them call by call as the framework makes its calls. Wire 3 writes the
// calls straight into typed-array pools as they're recorded and posts the
// frame as one ArrayBuffer, transferred:
//
//   { type: 'netgl:packed', n, buf, w, f, s0, defs?, lits?, objs?, bufs? }
//
// `buf` holds three sections, back to back:
//   [ w × u32 words ][ pad to 8 ][ f × f64 ][ bytes ]
// The words are the stream: per item a header, then its arguments. Numbers
// that aren't small integers go in the f64 section (exact: NaN, ±Infinity,
// -0), and the data of small typed arrays (uniforms, small buffer updates)
// in the bytes section, each at an 8-byte-aligned offset so a view of any
// element type can be made over it in place. Larger payloads, and
// ArrayBuffer and ImageData arguments (whose receivers take the whole
// buffer), are copied into buffers of their own: `bufs`, transferred too.
//
// Strings are interned across batches: `defs` are the strings this batch
// adds to the table, ids `s0`, `s0 + 1`, ...; a method or uniform name sent
// once costs a word from then on. Long strings (shader sources) and any
// beyond the table's cap go once each in `lits`. The host's table follows
// the guest's as long as batches arrive in order and none is lost, which
// postMessage and a MessageChannel guarantee. A batch with `s0` 0 starts
// the table again (a guest that restarted counts from 0); one whose `s0`
// isn't the host's table size is refused.
//
// Anything the packer can't hold (an `ImageBitmap`; a typed array kind the
// replay doesn't know) goes as the object it was, in `objs`, in its place
// in the stream; frame-ends go there too (one a frame). The unpacked items
// are exactly the `NetGLCall`s wire 2 would have carried, so everything on
// the receiving side (frame buffering, re-runs, deferred deletes, replay)
// is unchanged. DESIGN.md, "Wire protocol", wire 3.

import type { NetGLCall, NetGLEncodedValue, NetGLStreamItem } from './messages.js'

/** Wire 3: a frame's stream items packed into one transferred ArrayBuffer. */
export type NetGLPackedBatch = {
  type: 'netgl:packed'
  /** Stream items in it. */
  n: number
  /** The words, the f64s and the bytes, in that order (see above). */
  buf: ArrayBuffer
  /** Words (u32) at the start of `buf`. */
  w: number
  /** f64s after the words, from the next multiple of 8 bytes. */
  f: number
  /** The id of the first string in `defs`: the guest's table size before this batch. */
  s0: number
  /** Strings added to the table, ids `s0` onwards. */
  defs?: string[]
  /** Strings used once, by index. */
  lits?: string[]
  /** Items carried as objects, in stream order. */
  objs?: NetGLStreamItem[]
  /** Payloads carried as buffers of their own. */
  bufs?: ArrayBuffer[]
}

/** Type guard: is this wire message a packed batch? */
export const isNetGLPackedBatch = (msg: unknown): msg is NetGLPackedBatch =>
  typeof msg === 'object' &&
  msg !== null &&
  (msg as { type?: unknown }).type === 'netgl:packed' &&
  (msg as { buf?: unknown }).buf instanceof ArrayBuffer

// Item headers: the low 2 bits.
const K_CALL = 0
const K_CALL_RET = 1
const K_OBJECT = 2

// Value tags: the low 4 bits of a value's first word; the high 28 bits are
// its payload `p`.
const T_NULL = 0
const T_FALSE = 1
const T_TRUE = 2
/** Integer 0 ≤ v < 2^28: v = p. */
const T_UINT = 3
/** Integer 2^28 ≤ v < 2^32: the next word. */
const T_U32 = 4
/** Negative integer ≥ -2^31: the next word, as int32. */
const T_I32 = 5
/** Any other number: the next f64. */
const T_F64 = 6
/** Interned string id p. */
const T_STR = 7
/** Literal string p (`lits`). */
const T_LIT = 8
/** Handle id p; p = 0: the id is the next word. */
const T_HANDLE = 9
/** Typed array of kind p in the bytes section: words offset (from the section's start), length (elements). */
const T_VIEW = 10
/** Typed array of kind p over a buffer of its own: words buffer index, byte offset, length. */
const T_VIEW_BUF = 11
/** ArrayBuffer `bufs[p]`. */
const T_ABUF = 12
/** ImageData over `bufs[p]`: words width, height. */
const T_IMAGEDATA = 13
/** Array of p values, which follow. */
const T_ARRAY = 14

const P = 16 // payload multiplier (p << 4, without the sign)
const P_MAX = 0x10000000 // payloads below 2^28 fit in the word

/** The typed-array kinds the replay rebuilds, by index. */
const KINDS = [
  'Int8Array',
  'Uint8Array',
  'Uint8ClampedArray',
  'Int16Array',
  'Uint16Array',
  'Int32Array',
  'Uint32Array',
  'Float32Array',
  'Float64Array'
] as const
const KIND_OF = new Map<string, number>(KINDS.map((k, i) => [k, i]))
const BPE = [1, 1, 1, 2, 2, 4, 4, 4, 8]
type PoolCtor = new (buffer: ArrayBuffer) => ArrayBufferView & { set(src: ArrayLike<number>, offset?: number): void }
const POOL_CTORS: PoolCtor[] = [
  Int8Array,
  Uint8Array,
  Uint8ClampedArray,
  Int16Array,
  Uint16Array,
  Int32Array,
  Uint32Array,
  Float32Array,
  Float64Array
] as unknown as PoolCtor[]
const CTORS = POOL_CTORS as unknown as Array<new (buffer: ArrayBufferLike, byteOffset: number, length: number) => ArrayLike<number>>

/** Payloads up to this size go in the bytes section; larger ones get a buffer of their own. */
export const NETGL_PACK_INLINE_MAX = 32 * 1024
/** Strings up to this length are interned; longer ones go as literals. */
const MAX_INTERN_LENGTH = 256
/** The string table's cap (both sides keep it for the session). */
const MAX_STRINGS = 1 << 16
const MAX_ARGS = 63

const align8 = (n: number): number => (n + 7) & ~7

/**
 * Where the recorder writes a call directly, without building a `NetGLCall`
 * (wire 3). `call` returns false, having written nothing, when an argument
 * can't be packed; the recorder then encodes and posts the call as before.
 */
export type NetGLPackSink = {
  call(name: string, args: readonly unknown[], returnId: number | undefined, handles: ReadonlyMap<object, number>): boolean
}

export type NetGLPacker = NetGLPackSink & {
  /**
   * Append a stream item: an encoded call (packed if it can be, else
   * carried as an object) or a frame-end (an object). `transfer`: buffers
   * of the item's that are the recorder's own, which may be transferred.
   */
  item(item: NetGLStreamItem, transfer?: readonly Transferable[]): void
  /** Items since the last flush. */
  readonly count: number
  /** The batch so far, and its transfer list; null if empty. Starts the next batch. */
  flush(): { msg: NetGLPackedBatch; transfer: Transferable[] } | null
  /**
   * The batch `flush` just returned wasn't sent (its post threw): forget
   * the strings it defined, so the next batch defines them again. Only
   * valid before anything else is packed.
   */
  abort(msg: NetGLPackedBatch): void
}

export type NetGLPackerOptions = {
  /** Payloads up to this many bytes go in the batch's buffer. Default 32 KiB. */
  inlineMax?: number
}

export const makeNetGLPacker = (options: NetGLPackerOptions = {}): NetGLPacker => {
  const inlineMax = options.inlineMax ?? NETGL_PACK_INLINE_MAX
  let words = new Uint32Array(4096)
  let wN = 0
  let floats = new Float64Array(1024)
  let fN = 0
  let bytes = new ArrayBuffer(64 * 1024)
  let bN = 0
  // Views of `bytes` by kind, made when first needed.
  let pools: Array<(ArrayBufferView & { set(src: ArrayLike<number>, offset?: number): void }) | null> = KINDS.map(() => null)
  let n = 0

  const table = new Map<string, number>()
  let nextString = 0
  let s0 = 0
  let defs: string[] = []
  let lits: string[] = []
  let objs: NetGLStreamItem[] = []
  let bufs: ArrayBuffer[] = []
  let bufIndex = new Map<ArrayBuffer, number>()
  let transfer = new Set<Transferable>()

  const word = (v: number): void => {
    if (wN === words.length) {
      const next = new Uint32Array(words.length * 2)
      next.set(words)
      words = next
    }
    words[wN++] = v
  }

  const float = (v: number): void => {
    if (fN === floats.length) {
      const next = new Float64Array(floats.length * 2)
      next.set(floats)
      floats = next
    }
    floats[fN++] = v
    word(T_F64)
  }

  // An 8-aligned offset for `len` bytes in the bytes section.
  const reserve = (len: number): number => {
    const off = bN
    const end = align8(off + len)
    if (end > bytes.byteLength) {
      let size = bytes.byteLength * 2
      while (size < end) size *= 2
      const next = new ArrayBuffer(size)
      new Uint8Array(next).set(new Uint8Array(bytes, 0, bN))
      bytes = next
      pools = KINDS.map(() => null)
    }
    bN = end
    return off
  }

  const pool = (kind: number) => {
    let p = pools[kind]
    if (!p) {
      p = new POOL_CTORS[kind](bytes)
      pools[kind] = p
    }
    return p
  }

  const addBuf = (b: ArrayBuffer, transferable: boolean): number => {
    let i = bufIndex.get(b)
    if (i === undefined) {
      i = bufs.length
      bufs.push(b)
      bufIndex.set(b, i)
    }
    if (transferable) transfer.add(b)
    return i
  }

  const intern = (s: string): number => {
    let id = table.get(s)
    if (id === undefined) {
      if (s.length > MAX_INTERN_LENGTH || nextString >= MAX_STRINGS) return -1
      id = nextString++
      table.set(s, id)
      defs.push(s)
    }
    return id
  }

  const str = (s: string): void => {
    const id = intern(s)
    if (id >= 0) {
      word(id * P + T_STR)
    } else {
      word(lits.length * P + T_LIT)
      lits.push(s)
    }
  }

  const num = (v: number): void => {
    if (Number.isInteger(v)) {
      if (v > 0 || (v === 0 && 1 / v > 0)) {
        if (v < P_MAX) {
          word(v * P + T_UINT)
          return
        }
        if (v <= 0xffffffff) {
          word(T_U32)
          word(v)
          return
        }
      } else if (v < 0 && v >= -0x80000000) {
        word(T_I32)
        word(v >>> 0)
        return
      }
    }
    float(v)
  }

  const handle = (id: number): void => {
    if (id > 0 && id < P_MAX) {
      word(id * P + T_HANDLE)
    } else {
      word(T_HANDLE)
      word(id >>> 0)
    }
  }

  // A typed array of `kind`: its bytes copied into the batch.
  const view = (v: ArrayBufferView, kind: number, length: number): void => {
    const len = v.byteLength
    if (len <= inlineMax) {
      const off = reserve(len)
      const p = pool(kind) as unknown as number[]
      const at = off / BPE[kind]
      if (length <= 16) {
        // A uniform's few elements: a loop is cheaper than set()'s call.
        const src = v as unknown as ArrayLike<number>
        for (let i = 0; i < length; i += 1) p[at + i] = src[i]
      } else {
        ;(p as unknown as { set(s: ArrayLike<number>, o: number): void }).set(v as unknown as ArrayLike<number>, at)
      }
      word(kind * P + T_VIEW)
      word(off)
      word(length)
    } else {
      const copy = new Uint8Array(v.buffer, v.byteOffset, len).slice().buffer
      word(kind * P + T_VIEW_BUF)
      word(addBuf(copy, true))
      word(0)
      word(length)
    }
  }

  // --- The recorder's arguments, before encoding ---------------------------

  // As the recorder's `encodeArg` would encode it: undefined, functions and
  // other non-objects are null; arrays, typed arrays and ArrayBuffers are
  // copied, as a snapshot. False for a value it can't pack (an
  // ImageBitmap, a DOM image, a DataView, an object it doesn't know), with
  // whatever it wrote left for the caller to roll back.
  const raw = (a: unknown, handles: ReadonlyMap<object, number>): boolean => {
    switch (typeof a) {
      case 'number':
        num(a)
        return true
      case 'string':
        str(a)
        return true
      case 'boolean':
        word(a ? T_TRUE : T_FALSE)
        return true
      case 'object':
        break
      default:
        word(T_NULL)
        return true
    }
    if (a === null) {
      word(T_NULL)
      return true
    }
    const id = handles.get(a)
    if (id !== undefined) {
      handle(id)
      return true
    }
    if (ArrayBuffer.isView(a)) {
      const kind = KIND_OF.get(a.constructor.name)
      if (kind === undefined) return false
      view(a, kind, (a as unknown as { length: number }).length)
      return true
    }
    if (a instanceof ArrayBuffer) {
      word(addBuf(a.slice(0), true) * P + T_ABUF)
      return true
    }
    if (typeof ImageData !== 'undefined' && a instanceof ImageData) {
      const d = a.data
      word(addBuf(d.slice().buffer as ArrayBuffer, true) * P + T_IMAGEDATA)
      word(a.width)
      word(a.height)
      return true
    }
    if (!Array.isArray(a)) return false
    word(a.length * P + T_ARRAY)
    for (const e of a) if (!raw(e, handles)) return false
    return true
  }

  // Undo a call `raw` gave up on part way: everything after the marks.
  const rollback = (w0: number, f0: number, b0: number, d0: number, l0: number, u0: number): void => {
    wN = w0
    fN = f0
    bN = b0
    for (let i = d0; i < defs.length; i += 1) table.delete(defs[i])
    nextString -= defs.length - d0
    defs.length = d0
    lits.length = l0
    // The raw path's buffers are always new copies: nothing before u0 changed.
    for (let i = u0; i < bufs.length; i += 1) {
      bufIndex.delete(bufs[i])
      transfer.delete(bufs[i])
    }
    bufs.length = u0
  }

  // --- Encoded values (checkpoints, calls the app posts) -------------------

  const encodedOk = (v: NetGLEncodedValue): boolean => {
    if (v === null || typeof v !== 'object') return typeof v !== 'undefined'
    if (Array.isArray(v)) {
      for (const e of v) if (!encodedOk(e)) return false
      return true
    }
    const o = v as Record<string, unknown>
    if ('__netgl_handle' in o) return typeof o.__netgl_handle === 'number'
    if ('__netgl_typedarray' in o) {
      // A view the replay can make: else it goes as it was, and the
      // replay reports it as it always has.
      const kind = KIND_OF.get(o.__netgl_typedarray as string)
      const { buffer, offset, length } = o as { buffer: unknown; offset: unknown; length: unknown }
      return (
        kind !== undefined &&
        buffer instanceof ArrayBuffer &&
        Number.isInteger(offset) &&
        Number.isInteger(length) &&
        (offset as number) >= 0 &&
        (length as number) >= 0 &&
        (offset as number) % BPE[kind] === 0 &&
        (offset as number) + (length as number) * BPE[kind] <= buffer.byteLength
      )
    }
    if ('__netgl_arraybuffer' in o) return o.__netgl_arraybuffer instanceof ArrayBuffer
    if ('__netgl_imagedata' in o) {
      return o.buffer instanceof ArrayBuffer && typeof o.width === 'number' && typeof o.height === 'number'
    }
    return false
  }

  const encoded = (v: NetGLEncodedValue, owned: ReadonlySet<unknown> | null): void => {
    switch (typeof v) {
      case 'number':
        num(v)
        return
      case 'string':
        str(v)
        return
      case 'boolean':
        word(v ? T_TRUE : T_FALSE)
        return
    }
    if (v === null) {
      word(T_NULL)
      return
    }
    if (Array.isArray(v)) {
      word(v.length * P + T_ARRAY)
      for (const e of v) encoded(e, owned)
      return
    }
    const o = v as Record<string, unknown>
    if ('__netgl_handle' in o) {
      handle(o.__netgl_handle as number)
      return
    }
    if ('__netgl_typedarray' in o) {
      const kind = KIND_OF.get(o.__netgl_typedarray as string)!
      const buffer = o.buffer as ArrayBuffer
      const offset = o.offset as number
      const length = o.length as number
      if (length * BPE[kind] <= inlineMax) {
        view(new CTORS[kind](buffer, offset, length) as unknown as ArrayBufferView, kind, length)
      } else {
        word(kind * P + T_VIEW_BUF)
        word(addBuf(buffer, owned?.has(buffer) ?? false))
        word(offset)
        word(length)
      }
      return
    }
    if ('__netgl_arraybuffer' in o) {
      const b = o.__netgl_arraybuffer as ArrayBuffer
      word(addBuf(b, owned?.has(b) ?? false) * P + T_ABUF)
      return
    }
    const b = o.buffer as ArrayBuffer
    word(addBuf(b, owned?.has(b) ?? false) * P + T_IMAGEDATA)
    word(o.width as number)
    word(o.height as number)
  }

  const header = (name: string, argc: number, returnId: number | undefined): boolean => {
    if (argc > MAX_ARGS) return false
    if (returnId !== undefined && !(Number.isInteger(returnId) && returnId >= 0 && returnId <= 0xffffffff)) return false
    const id = intern(name)
    if (id < 0) return false
    word(id * 256 + argc * 4 + (returnId === undefined ? K_CALL : K_CALL_RET))
    if (returnId !== undefined) word(returnId)
    return true
  }

  const object = (item: NetGLStreamItem, owned: readonly Transferable[] | undefined): void => {
    objs.push(item)
    if (owned) for (const t of owned) transfer.add(t)
    word(K_OBJECT)
    n += 1
  }

  return {
    call(name, args, returnId, handles) {
      if (args.length > MAX_ARGS) return false
      const w0 = wN
      const f0 = fN
      const b0 = bN
      const d0 = defs.length
      const l0 = lits.length
      const u0 = bufs.length
      if (!header(name, args.length, returnId)) return false
      for (let i = 0; i < args.length; i += 1) {
        if (!raw(args[i], handles)) {
          rollback(w0, f0, b0, d0, l0, u0)
          return false
        }
      }
      n += 1
      return true
    },
    item(item, owned) {
      const call = item as NetGLCall
      if (typeof call.name !== 'string' || !Array.isArray(call.args)) {
        object(item, owned)
        return
      }
      if (call.args.length > MAX_ARGS || !call.args.every(encodedOk)) {
        object(item, owned)
        return
      }
      if (!header(call.name, call.args.length, call.returnId)) {
        object(item, owned)
        return
      }
      const ownedSet = owned && owned.length ? new Set<unknown>(owned) : null
      for (const a of call.args) encoded(a, ownedSet)
      n += 1
    },
    get count() {
      return n
    },
    flush() {
      if (n === 0) return null
      const fBase = align8(wN * 4)
      const bBase = fBase + fN * 8
      const buf = new ArrayBuffer(bBase + bN)
      new Uint32Array(buf, 0, wN).set(words.subarray(0, wN))
      if (fN) new Float64Array(buf, fBase, fN).set(floats.subarray(0, fN))
      if (bN) new Uint8Array(buf, bBase, bN).set(new Uint8Array(bytes, 0, bN))
      const msg: NetGLPackedBatch = { type: 'netgl:packed', n, buf, w: wN, f: fN, s0 }
      if (defs.length) msg.defs = defs
      if (lits.length) msg.lits = lits
      if (objs.length) msg.objs = objs
      if (bufs.length) msg.bufs = bufs
      const list: Transferable[] = [buf]
      for (const t of transfer) list.push(t)
      n = 0
      wN = 0
      fN = 0
      bN = 0
      s0 = nextString
      defs = []
      lits = []
      objs = []
      bufs = []
      bufIndex = new Map()
      transfer = new Set()
      return { msg, transfer: list }
    },
    abort(msg) {
      for (const s of msg.defs ?? []) table.delete(s)
      nextString = msg.s0
      s0 = msg.s0
    }
  }
}

/** The host's side: packed batches back into stream items. */
export type NetGLUnpacker = {
  /**
   * The batch's items, in order: calls as wire 2 carries them (typed
   * arrays as views into the batch's buffer), objects as they were sent.
   * Throws on a batch that doesn't follow the string table or is malformed.
   */
  unpack(msg: NetGLPackedBatch): NetGLStreamItem[]
  /** Strings in the table. */
  readonly strings: number
}

export const makeNetGLUnpacker = (): NetGLUnpacker => {
  const table: string[] = []
  return {
    get strings() {
      return table.length
    },
    unpack(msg) {
      const { buf, n, w, f, s0 } = msg
      const fBase = align8(w * 4)
      const bBase = fBase + f * 8
      if (!(Number.isInteger(n) && Number.isInteger(w) && Number.isInteger(f) && w >= 0 && f >= 0 && bBase <= buf.byteLength)) {
        throw new Error('NetGL packed batch: malformed sections')
      }
      if (!(Number.isInteger(s0) && s0 >= 0)) throw new Error('NetGL packed batch: malformed string id')
      // 0: a guest that (re)started; else the batch must start where the
      // last one ended.
      if (s0 !== 0 && s0 !== table.length) {
        throw new Error(`NetGL packed batch: starts at string ${s0}, the table has ${table.length} (strings never arrived)`)
      }
      table.length = s0
      if (msg.defs) for (const s of msg.defs) table.push(s)
      const lits = msg.lits ?? []
      const objs = msg.objs ?? []
      const bufs = msg.bufs ?? []
      const u32 = new Uint32Array(buf, 0, w)
      const i32 = new Int32Array(buf, 0, w)
      const f64 = new Float64Array(buf, fBase, f)
      let wi = 0
      let fi = 0
      let oi = 0

      const value = (): NetGLEncodedValue => {
        const x = u32[wi++]
        const p = x >>> 4
        switch (x & 15) {
          case T_NULL:
            return null
          case T_FALSE:
            return false
          case T_TRUE:
            return true
          case T_UINT:
            return p
          case T_U32:
            return u32[wi++]
          case T_I32:
            return i32[wi++]
          case T_F64:
            return f64[fi++]
          case T_STR: {
            const s = table[p]
            if (s === undefined) throw new Error(`NetGL packed batch: unknown string ${p}`)
            return s
          }
          case T_LIT:
            return lits[p]
          case T_HANDLE:
            return { __netgl_handle: p === 0 ? u32[wi++] : p }
          case T_VIEW: {
            const off = u32[wi++]
            const length = u32[wi++]
            return { __netgl_typedarray: KINDS[p], buffer: buf, offset: bBase + off, length }
          }
          case T_VIEW_BUF: {
            const b = bufs[u32[wi++]]
            const offset = u32[wi++]
            const length = u32[wi++]
            return { __netgl_typedarray: KINDS[p], buffer: b, offset, length }
          }
          case T_ABUF:
            return { __netgl_arraybuffer: bufs[p] }
          case T_IMAGEDATA: {
            const width = u32[wi++]
            const height = u32[wi++]
            return { __netgl_imagedata: true, width, height, buffer: bufs[p] }
          }
          case T_ARRAY: {
            const out = new Array<NetGLEncodedValue>(p)
            for (let i = 0; i < p; i += 1) out[i] = value()
            return out
          }
          default:
            throw new Error(`NetGL packed batch: unknown value tag ${x & 15}`)
        }
      }

      const items = new Array<NetGLStreamItem>(n)
      for (let k = 0; k < n; k += 1) {
        if (wi >= w) throw new Error('NetGL packed batch: truncated')
        const h = u32[wi++]
        const kind = h & 3
        if (kind === K_OBJECT) {
          if (oi >= objs.length) throw new Error('NetGL packed batch: missing object item')
          items[k] = objs[oi++]
          continue
        }
        const argc = (h >>> 2) & 63
        const name = table[h >>> 8]
        if (name === undefined) throw new Error(`NetGL packed batch: unknown method name ${h >>> 8}`)
        const returnId = kind === K_CALL_RET ? u32[wi++] : undefined
        const args = new Array<NetGLEncodedValue>(argc)
        for (let i = 0; i < argc; i += 1) args[i] = value()
        items[k] = returnId === undefined ? { name, args } : { name, args, returnId }
      }
      if (wi !== w || fi !== f) throw new Error('NetGL packed batch: malformed stream')
      return items
    }
  }
}

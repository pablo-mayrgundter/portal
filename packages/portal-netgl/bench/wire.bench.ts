// Wire 2 against wire 3 on a Cesium-shaped frame (cesium-like-frame.ts),
// in node: `npx vitest bench --run packages/portal-netgl/bench`.
//
// Prints a table per phase, per frame (medians over FRAMES frames after a
// warm-up), then runs the whole round trip under vitest's bench for its
// own statistics:
//   - guest: the frame recorded through the guest context (a no-op shadow)
//     up to the batch handed to the transport: encoding and copies (wire
//     2), or writing into the packer and the flush (wire 3);
//   - post: a real MessageChannel's synchronous postMessage, with the
//     batch's transfer list: the guest's serialisation;
//   - clone: structuredClone with the transfer list, serialise and
//     deserialise, the stand-in for both halves of postMessage;
//   - host: the receiver's handling of the delivered message (unpacking,
//     for wire 3) and its drain of the frame into a no-op GL (the replay's
//     decode, the same code on both wires);
//   - bytes: the serialised size (v8.serialize) and the transfer count.

import { bench, describe } from 'vitest'
import { serialize } from 'node:v8'
import { MessageChannel as NodeMessageChannel } from 'node:worker_threads'
import { makeNetGLGuestContext, type NetGLGuestContext } from '../src/guest-context.js'
import { makeNetGLHostReceiver, type NetGLHostReceiver } from '../src/host-receiver.js'
import type { NetGLTransport } from '../src/renderer.js'
import { cesiumLikeFrameCalls, drawCesiumLikeFrame, setUpCesiumLikeScene, type CesiumLikeScene } from './cesium-like-frame.js'

const FRAMES = 200
const WARMUP = 50

// A shadow that answers the recorder and does nothing: the same on both wires.
const noopShadow = (): WebGL2RenderingContext => {
  const fns = new Map<string, unknown>()
  return new Proxy({} as Record<string, unknown>, {
    get: (_t, p: string) => {
      let f = fns.get(p)
      if (!f) {
        if (p === 'getParameter') f = (pname: number) => (pname === 0x0cf5 ? 4 : 0)
        else if (p === 'getUniformLocation' || p.startsWith('create')) f = () => ({})
        else f = () => undefined
        fns.set(p, f)
      }
      return f
    }
  }) as unknown as WebGL2RenderingContext
}

const noopGl = (): WebGL2RenderingContext => {
  const fns = new Map<string, unknown>()
  return new Proxy({}, {
    get: (_t, p: string) => {
      let f = fns.get(p)
      if (!f) {
        f = p.startsWith('create') || p === 'getUniformLocation' ? () => ({}) : () => undefined
        fns.set(p, f)
      }
      return f
    }
  }) as unknown as WebGL2RenderingContext
}

type Captured = { msg: unknown; transfer: Transferable[] }

const ANCHOR = { position: [0, 0, 0] as const, normal: [0, 0, 1] as const, up: [0, 1, 0] as const }

const makeSide = (wire: 2 | 3) => {
  let captured: Captured | null = null
  const listeners = new Set<(m: unknown) => void>()
  // The guest's transport: acks its ready at once, captures its batches.
  const guestTransport: NetGLTransport = {
    post(msg, transfer) {
      if ((msg as { type?: string }).type === 'netgl:ready') {
        for (const l of [...listeners]) l({ type: 'netgl:ready-ack', wire })
        return
      }
      captured = { msg, transfer: transfer ?? [] }
    },
    onMessage(l) {
      listeners.add(l)
      return () => listeners.delete(l)
    }
  }
  const guest: NetGLGuestContext = makeNetGLGuestContext({
    canvas: { getContext: () => noopShadow() } as unknown as HTMLCanvasElement,
    transport: guestTransport,
    messageChannel: false,
    wire
  })
  guest.announce(ANCHOR)
  // The host's receiver, fed by hand.
  let deliver: (m: unknown) => void = () => {}
  const receiver: NetGLHostReceiver = makeNetGLHostReceiver({
    gl: noopGl(),
    transport: {
      post() {},
      onMessage(l) {
        deliver = l
        return () => {}
      }
    },
    wire,
    onError: (e) => {
      throw e
    }
  })
  deliver({ type: 'netgl:ready', anchor: ANCHOR, background: { r: 0, g: 0, b: 0 }, wire })
  const scene: CesiumLikeScene = setUpCesiumLikeScene(guest.gl)
  guest.endFrame()
  deliver(structuredClone(captured!.msg, { transfer: captured!.transfer }))
  receiver.drain()
  let frame = 0
  return {
    guest,
    receiver,
    record(): Captured {
      captured = null
      drawCesiumLikeFrame(guest.gl, scene, frame++)
      guest.endFrame()
      return captured!
    },
    deliver: (m: unknown) => deliver(m)
  }
}

const median = (xs: number[]): number => {
  const s = [...xs].sort((a, b) => a - b)
  return s[Math.floor(s.length / 2)]
}

const measure = (wire: 2 | 3) => {
  const side = makeSide(wire)
  // A second guest for the MessageChannel: its post detaches what it
  // transfers, and its batches' strings mustn't be missed by \`side\`'s host.
  const sideB = makeSide(wire)
  const channel = new NodeMessageChannel()
  channel.port2.on('message', () => {})
  const t = { guest: [] as number[], post: [] as number[], clone: [] as number[], handle: [] as number[], drain: [] as number[] }
  let bytes = 0
  let transfers = 0
  let items = 0
  for (let i = 0; i < WARMUP + FRAMES; i += 1) {
    const t0 = performance.now()
    const a = side.record()
    const t1 = performance.now()
    // The serialised size, before anything is detached.
    if (i === WARMUP) {
      bytes = serialize(a.msg).length
      transfers = a.transfer.length
      const m = a.msg as { batch?: unknown[]; n?: number }
      items = m.batch ? m.batch.length : m.n ?? 0
    }
    const b = sideB.record()
    const t2 = performance.now()
    channel.port1.postMessage(b.msg, b.transfer as never)
    const t3 = performance.now()
    const cloned = structuredClone(a.msg, { transfer: a.transfer })
    const t4 = performance.now()
    side.deliver(cloned)
    const t5 = performance.now()
    side.receiver.drain()
    const t6 = performance.now()
    if (i >= WARMUP) {
      t.guest.push(t1 - t0)
      t.post.push(t3 - t2)
      t.clone.push(t4 - t3)
      t.handle.push(t5 - t4)
      t.drain.push(t6 - t5)
    }
  }
  channel.port1.close()
  return {
    wire,
    calls: cesiumLikeFrameCalls,
    items,
    'guest ms': +median(t.guest).toFixed(3),
    'post ms': +median(t.post).toFixed(3),
    'clone ms': +median(t.clone).toFixed(3),
    'host handle ms': +median(t.handle).toFixed(3),
    'host drain ms': +median(t.drain).toFixed(3),
    'KB serialised': +(bytes / 1024).toFixed(1),
    transfers
  }
}

describe('wire: a Cesium-shaped frame', () => {
  const rows = [measure(2), measure(3), measure(2), measure(3)]
  console.log('\nPer frame, medians of %d frames (rows repeated to show the spread):', FRAMES)
  console.table(rows)

  for (const wire of [2, 3] as const) {
    const side = makeSide(wire)
    bench(`wire ${wire}: record, clone, unpack, drain`, () => {
      const a = side.record()
      side.deliver(structuredClone(a.msg, { transfer: a.transfer }))
      side.receiver.drain()
    }, { time: 2000, warmupIterations: 20 })
  }
})

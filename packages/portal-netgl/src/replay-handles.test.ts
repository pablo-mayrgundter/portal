// replay.handleOf: the host's object for a guest's handle id, for a host
// that reads a guest's object itself (a depth texture sampled in its own
// pass). A mock receiver records calls; no real GL.

import { describe, expect, it } from 'vitest'
import type { NetGLCall } from './messages.js'
import { makeNetGLReplay } from './replay.js'

const makeMockGl = () => {
  let n = 0
  const calls: string[] = []
  const gl = new Proxy({}, {
    get(_: unknown, prop: string) {
      return () => {
        calls.push(prop)
        return prop.startsWith('create') ? { __mock: prop, n: n++ } : undefined
      }
    }
  })
  return { gl: gl as unknown as WebGL2RenderingContext, calls }
}

describe('makeNetGLReplay handleOf', () => {
  it('answers the object made for a guest id, null for one never seen', () => {
    const { gl, calls } = makeMockGl()
    const replay = makeNetGLReplay(gl)
    replay({ name: 'createTexture', args: [], returnId: 7 } as NetGLCall)
    replay({ name: 'createFramebuffer', args: [], returnId: 8 } as NetGLCall)
    const before = calls.length
    const texture = replay.handleOf(7)
    expect(texture).toMatchObject({ __mock: 'createTexture' })
    expect(replay.handleOf(8)).toMatchObject({ __mock: 'createFramebuffer' })
    expect(replay.handleOf(9)).toBe(null)
    // No GL calls to answer.
    expect(calls.length).toBe(before)
    // The same object the guest's calls get: bound by the handle, it's this.
    replay({ name: 'bindTexture', args: [0x0de1, { __netgl_handle: 7 }] } as NetGLCall)
    expect(replay.handleOf(7)).toBe(texture)
  })

  it("answers null once the object's delete is replayed", () => {
    const { gl } = makeMockGl()
    const replay = makeNetGLReplay(gl)
    replay({ name: 'createTexture', args: [], returnId: 3 } as NetGLCall)
    replay({ name: 'createBuffer', args: [], returnId: 4 } as NetGLCall)
    replay({ name: 'deleteTexture', args: [{ __netgl_handle: 3 }] } as NetGLCall)
    expect(replay.handleOf(3)).toBe(null)
    expect(replay.handleOf(4)).not.toBe(null)
  })
})

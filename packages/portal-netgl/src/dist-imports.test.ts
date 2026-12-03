// The published dist loads as native ES modules, with no bundler: from a
// CDN (jsDelivr, unpkg) through an import map that maps only `three`. A
// browser resolves a relative specifier as a URL, so `from './core'` asks
// for a file named `core` and fails; every relative import in dist must name
// its file, `./core.js`. tsconfig.build.json's NodeNext resolution makes tsc
// refuse a source import without one (TS2835), and this test catches it if
// that setting goes: it builds the package into a temporary directory and
// walks the module graph from each `exports` entry, as a browser would.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const TSC = join(PKG, '..', '..', 'node_modules', 'typescript', 'bin', 'tsc')
// Static `import ... from`, `export ... from`, side-effect `import '...'` and
// dynamic `import('...')`.
const SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(?\s*)(['"])([^'"]+)\1/g
// The bare names dist may import: its peers, which the page's import map
// provides.
const PEERS = new Set(['three'])

const specifiers = (source: string): string[] => [...source.matchAll(SPECIFIER)].map((m) => m[2])

const walkFiles = (dir: string, ext: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walkFiles(path, ext) : path.endsWith(ext) ? [path] : []
  })

describe('dist loads as native ES modules', () => {
  let out = ''

  beforeAll(() => {
    out = mkdtempSync(join(tmpdir(), 'portal-netgl-dist-'))
    execFileSync(process.execPath, [TSC, '-p', join(PKG, 'tsconfig.build.json'), '--outDir', out,
      '--declaration', 'false', '--declarationMap', 'false', '--sourceMap', 'false'], { stdio: 'pipe' })
  })

  afterAll(() => {
    if (out) rmSync(out, { recursive: true, force: true })
  })

  it('names the file in every relative import', () => {
    const bad = walkFiles(out, '.js').flatMap((file) =>
      specifiers(readFileSync(file, 'utf8'))
        .filter((s) => s.startsWith('.') && !s.endsWith('.js'))
        .map((s) => `${relative(out, file)}: ${s}`))
    expect(bad).toEqual([])
  })

  it('reaches only its own files and its peers from each exports entry', () => {
    const pkg = JSON.parse(readFileSync(join(PKG, 'package.json'), 'utf8'))
    const entries = Object.entries(pkg.exports as Record<string, { import: string }>)
    expect(entries.length).toBeGreaterThan(0)
    for (const [name, target] of entries) {
      // dist/x.js in the package is x.js in the build.
      const entry = join(out, relative(join(PKG, 'dist'), join(PKG, target.import)))
      expect(existsSync(entry), `${name} → ${target.import}`).toBe(true)
      const seen = new Set<string>()
      const missing: string[] = []
      const bare = new Set<string>()
      const visit = (file: string): void => {
        if (seen.has(file)) return
        seen.add(file)
        for (const s of specifiers(readFileSync(file, 'utf8'))) {
          if (!s.startsWith('.')) {
            bare.add(s)
            continue
          }
          const next = resolve(dirname(file), s)
          if (existsSync(next) && statSync(next).isFile()) visit(next)
          else missing.push(`${relative(out, file)}: ${s}`)
        }
      }
      visit(entry)
      expect(missing, name).toEqual([])
      expect([...bare].filter((b) => !PEERS.has(b)), name).toEqual([])
    }
  })
})

describe('the sources name the file in relative imports', () => {
  it('ends every relative specifier in src in .js', () => {
    const self = fileURLToPath(import.meta.url)
    const bad = walkFiles(join(PKG, 'src'), '.ts').filter((file) => file !== self).flatMap((file) =>
      specifiers(readFileSync(file, 'utf8'))
        .filter((s) => s.startsWith('.') && !s.endsWith('.js'))
        .map((s) => `${relative(PKG, file)}: ${s}`))
    expect(bad).toEqual([])
  })
})

// Builds the RFC responses (docs/rfcs/responses/*.md and img/*.svg) as a
// static site: one HTML page per response, the summary as index.html, a
// shared header with the demos and a version pulldown, the infographics
// regenerated with the current portal-netgl version. The deploy puts it at
// <base>/rfcs/ (see .github/actions/build/action.yml), and the version
// pulldown reads <site root>/v/versions.json, which the Pages workflow
// writes (see .github/workflows/pages.yml).
//
//   node scripts/build-rfc-site.mjs --base /portal/ --out dist/rfcs
//
// --out is where the responses go; the summary is also written as the site
// root's index.html (<out>/../index.html), and a page per earlier version
// (from the CHANGELOG) goes beside it, at <out>/../versions/. --base is the site's
// path, used to point snapshot links at the production site from a PR
// preview. Links to files outside docs/rfcs/responses/ become links to
// the file on GitHub.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs'
import { resolve, dirname, join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { marked } from 'marked'

const here = dirname(fileURLToPath(import.meta.url))
const repo = resolve(here, '..')
const src = join(repo, 'docs/rfcs/responses')
const args = Object.fromEntries(process.argv.slice(2).map((a, i, all) => a.startsWith('--') ? [a.slice(2), all[i + 1]] : []).filter(Boolean))
const out = resolve(repo, args.out ?? 'dist/rfcs')
// The site's path, and where the version snapshots live: a PR preview (<site>/pr-preview/pr-N/)
// has no snapshots of its own, so its snapshot links go to the production site's.
const sitePath = args.base ?? '/portal/'
const snapshotsRoot = sitePath.replace(/pr-preview\/pr-\d+\/$/, '')
const version = JSON.parse(readFileSync(join(repo, 'packages/portal-netgl/package.json'), 'utf8')).version
const GITHUB = 'https://github.com/pablo-mayrgundter/portal'

const history = JSON.parse(readFileSync(join(src, 'history.json'), 'utf8')).versions
const changelog = readFileSync(join(repo, 'CHANGELOG.md'), 'utf8')

const ROOT = { html: '', nav: 'Summary', title: 'Portal / NetGL: link independent 3D web renderers at the GL layer' }
const CHANGELOG_PAGE = { html: 'changelog.html', nav: 'Changelog', title: 'Changelog' }
const PAGES = [
  { md: 'README.md', html: 'index.html', nav: 'Responses', title: 'Responses to the RFCs' },
  { md: '0001-globe-orbit-layers.md', html: '0001-globe-orbit-layers.html', nav: 'RFC 0001', title: 'RFC 0001: globe + orbit layers' },
  { md: '0002-nested-in-place-guests.md', html: '0002-nested-in-place-guests.html', nav: 'RFC 0002', title: 'RFC 0002: nested in-place guests' },
  { md: '0003-late-frames.md', html: '0003-late-frames.html', nav: 'RFC 0003', title: 'RFC 0003: late frames' },
  { md: 'evolution.md', html: 'evolution.html', nav: 'Evolution', title: 'How NetGL got here' },
]
// The demos live beside the site (the root demo, whose drawer lists the
// rest), so one link, opened in a new tab.
const EXTERNAL_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>'

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const slug = (text) => text.toLowerCase().replace(/[^\w\- ]/g, '').trim().replace(/ /g, '-')

/** The repo directory the markdown being rendered lives in, and the site directory its page lands in (relative to rfcs/). */
let base = { dir: 'docs/rfcs/responses', rfcs: '' } // rfcs: the path from the page being rendered to the rfcs/ directory
const up = () => base.rfcs

/** Rewrites a markdown href for the published site. */
function rewriteHref(href) {
  if (/^(https?:|mailto:|#)/.test(href)) return href
  const [path, anchor] = href.split('#')
  const a = anchor ? '#' + anchor : ''
  const repoPath = posix.normalize(posix.join(base.dir, path))
  const rel = repoPath.startsWith('docs/rfcs/responses/') ? repoPath.slice('docs/rfcs/responses/'.length) : null
  if (rel && rel.startsWith('img/')) return up() + rel
  const page = rel && PAGES.find((pg) => pg.md === rel)
  if (page) return up() + page.html + a
  // Anything else: the file on GitHub, at its repo path.
  return `${GITHUB}/blob/main/${repoPath}${a}`
}

const renderer = {
  heading({ tokens, depth }) {
    const text = this.parser.parseInline(tokens)
    const plain = tokens.map((t) => t.text ?? '').join('')
    return `<h${depth} id="${slug(plain)}">${text}</h${depth}>\n`
  },
  image({ href, text }) {
    return `<a class="figure" href="${esc(href)}" title="Open the SVG"><img src="${esc(href)}" alt="${esc(text)}"></a>`
  },
}
marked.use({ renderer, walkTokens(token) { if (token.type === 'link' || token.type === 'image') token.href = rewriteHref(token.href) } })

const CSS = `
:root { --bg: #fcfcfb; --panel: #fff; --line: #e3e2dd; --ink: #0b0b0b; --ink2: #52514e; --ink3: #8a8984; --host: #2a78d6; --hostbg: #e3eefb; --open: #6250d6; --openbg: #ebe8fa; }
* { box-sizing: border-box; }
html { background: var(--bg); color: var(--ink); font: 16px/1.5 'Helvetica Neue', Helvetica, Arial, sans-serif; }
body { margin: 0; }
a { color: var(--host); }
header.top { position: sticky; top: 0; z-index: 10; background: rgba(252,252,251,.94); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line); }
header.top .row { max-width: 1120px; margin: 0 auto; padding: 10px 16px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; }
header.top .brand { font-weight: 700; font-size: 18px; color: var(--ink); text-decoration: none; letter-spacing: -.01em; }
header.top .brand small { color: var(--ink3); font-weight: 400; font-size: 12px; margin-left: 6px; }
nav.pages a { color: var(--ink2); text-decoration: none; font-size: 14px; padding: 4px 8px; border-radius: 6px; }
nav.pages a:hover { background: var(--hostbg); color: var(--host); }
nav.pages a[aria-current] { background: var(--openbg); color: var(--open); font-weight: 600; }
a.demos { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; color: var(--host); background: var(--hostbg); border: 1px solid #bcd3f3; border-radius: 14px; padding: 4px 12px; text-decoration: none; }
a.demos:hover { background: #d2e2f8; }
a.demos svg { opacity: .8; }
.right { margin-left: auto; display: flex; align-items: center; gap: 12px; }
.right a { font-size: 13px; color: var(--ink2); }
.version { position: relative; display: inline-block; }
.version select { max-width: min(60vw, 320px); text-overflow: ellipsis; appearance: none; -webkit-appearance: none; font: 600 13px 'Helvetica Neue', Helvetica, Arial, sans-serif; color: var(--host); background: var(--hostbg); border: 1px solid var(--host); border-radius: 14px; padding: 4px 26px 4px 12px; cursor: pointer; }
.version::after { content: '▾'; position: absolute; right: 10px; top: 50%; transform: translateY(-50%); color: var(--host); pointer-events: none; font-size: 12px; }
.version.snapshot select { color: var(--open); background: var(--openbg); border-color: var(--open); }
.version.snapshot::after { color: var(--open); }
.notice { max-width: 1120px; margin: 12px auto 0; padding: 8px 16px; font-size: 13px; color: var(--open); }
main.doc { max-width: 1120px; margin: 0 auto; padding: 24px 16px 64px; }
main.doc .version-kicker { color: var(--ink2); font-size: 14px; margin: 8px 0 0; }
main.doc h1 { font-size: 30px; letter-spacing: -.01em; line-height: 1.2; margin: 8px 0 16px; }
main.doc h2 { font-size: 22px; margin: 36px 0 10px; border-bottom: 1px solid var(--line); padding-bottom: 6px; }
main.doc h3 { font-size: 17px; margin: 24px 0 8px; }
main.doc p, main.doc li { max-width: 78ch; }
main.doc li { margin: 4px 0; }
main.doc table { border-collapse: collapse; width: 100%; font-size: 14px; margin: 12px 0 20px; display: block; overflow-x: auto; }
main.doc th, main.doc td { border: 1px solid var(--line); padding: 7px 10px; vertical-align: top; text-align: left; }
main.doc th { background: #f4f3ef; }
main.doc tr:nth-child(even) td { background: #fbfaf7; }
main.doc code { font: 13px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; background: #f1f0ec; padding: 1px 4px; border-radius: 4px; }
main.doc pre { background: #f1f0ec; padding: 12px; border-radius: 8px; overflow-x: auto; }
main.doc pre code { background: none; padding: 0; }
main.doc blockquote { border-left: 3px solid var(--open); margin: 12px 0; padding: 4px 14px; color: var(--ink2); }
main.doc .figure { display: block; margin: 18px 0 26px; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; background: #fcfcfb; }
main.doc svg.overview { display: block; width: 100%; height: auto; margin: 8px 0 20px; border: 1px solid var(--line); border-radius: 10px; background: #fcfcfb; }
main.doc svg.overview a { cursor: pointer; }
main.doc svg.overview a:hover text { text-decoration: underline; }
main.doc .figure img { display: block; width: 100%; height: auto; }
footer { max-width: 1120px; margin: 0 auto; padding: 20px 16px 40px; font-size: 12px; color: var(--ink3); border-top: 1px solid var(--line); }
@media (max-width: 720px) { html { font-size: 15px; } .right { margin-left: 0; } }
`

// Finds the site root from the page's path (…/rfcs/<page>), and the snapshot
// version if the site is a /v/<version>/ snapshot. Fills the pulldown from
// <site root>/v/versions.json and navigates to the same page in the chosen
// version. Without versions.json (a PR preview, a local build) the pulldown
// shows this build's version alone.
const SCRIPT = `
(function () {
  var sel = document.getElementById('version-select'); if (!sel) return;
  var path = location.pathname, i = path.lastIndexOf('/rfcs/'), j = path.lastIndexOf('/versions/');
  // This deploy's root: above rfcs/ (the docs) or versions/ (a version's changelog page), or the
  // summary page's own directory (it is the root).
  var root = i >= 0 ? path.slice(0, i + 1) : j >= 0 ? path.slice(0, j + 1) : path.replace(/[^/]*$/, '');
  var atRoot = i < 0 && j < 0;
  var m = root.match(/^(.*\\/)v\\/([^/]+)\\/$/), siteRoot = m ? m[1] : root, here = m ? m[2] : (sel.dataset.here || 'latest');
  // Where the snapshots live: the production site, since a PR preview has none of its own.
  var snapshotsRoot = sel.dataset.snapshotsRoot || siteRoot.replace(/pr-preview\\/pr-\\d+\\/$/, '');
  var onVersionPage = j >= 0 && i < 0;
  var page = onVersionPage ? 'index.html' : (path.slice(path.lastIndexOf('/') + 1) || 'index.html');
  var meta = {};
  function fill(list, latest) {
    sel.innerHTML = '';
    var opts = [['latest', 'latest · ' + latest]].concat(list.map(function (v) {
      var m = meta[v] || {};
      return [v, 'v' + v + (m.date ? ' · ' + m.date : '')];
    }));
    opts.forEach(function (o) { var e = document.createElement('option'); e.value = o[0]; e.textContent = o[1]; if (o[0] === here) e.selected = true; sel.appendChild(e); });
    if (here !== 'latest' && !list.includes(here)) { var e = document.createElement('option'); e.value = here; e.textContent = 'v' + here + ' snapshot'; e.selected = true; sel.appendChild(e); }
  }
  fetch(siteRoot + 'v/versions.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (j && j.versions) { meta = j.meta || {}; fill(j.versions, j.latest || sel.dataset.version); }
  }).catch(function () {});
  sel.addEventListener('change', function () {
    var v = sel.value;
    // latest: this site's docs. A snapshot with docs of its own: its docs, on the production site.
    // A reconstructed snapshot (demos only): its changelog page, with this header, at versions/<v>.html.
    var toDocs = function (base, m) {
      // The overview is the site root from 0.6.9 on; a 0.6.8 snapshot's root is a demo, its docs at rfcs/.
      var summaryAtRoot = !m || m.layout !== 'demo-root';
      return (atRoot || onVersionPage) && summaryAtRoot ? base : base + 'rfcs/' + page + location.hash;
    };
    if (v === 'latest') location.href = toDocs(siteRoot, null);
    else if (!meta[v] || meta[v].docs) location.href = toDocs(snapshotsRoot + 'v/' + v + '/', meta[v]);
    else location.href = siteRoot + 'versions/' + v + '.html';
  });
})();
`

function template(page, body, { rfcs = '', root = '../', here = 'latest', demosHref, titleOverride } = {}) {
  const u = rfcs
  demosHref ??= root + 'three/'
  const rootHref = root === '' ? './' : root
  // Three sections: the summary (the root), the changelog (its page and the per-version pages), the RFCs (the responses and their pages).
  const section = page === ROOT ? 'summary' : page === CHANGELOG_PAGE || page.section === 'changelog' ? 'changelog' : 'rfcs'
  const cur = (sec) => (section === sec ? ' aria-current="page"' : '')
  const pages = `<a href="${rootHref}"${cur('summary')}>Summary</a><a href="${root}changelog.html"${cur('changelog')}>Changelog</a><a href="${u}index.html"${cur('rfcs')}>RFCs</a>`
  const title = titleOverride ?? page.title
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page === ROOT ? esc(title) : esc(title) + " · Portal"}</title>
<meta name="description" content="The maintainers' response to the Portal RFCs: what each asks, what's built, and the tracks of work and versions that answer them.">
<style>${CSS}</style>
</head>
<body>
<header class="top"><div class="row">
  <a class="brand" href="${rootHref}">Portal / NetGL</a>
  <nav class="pages" aria-label="Pages">${pages}</nav>
  <a class="demos" href="${demosHref}" target="_blank" rel="noopener" title="The demos${here === 'latest' ? '' : ' of v' + esc(here)}, in a new tab">Demos ${EXTERNAL_ICON}</a>
  <div class="right">
    <span class="version" id="version-wrap"><select id="version-select" data-version="${esc(version)}" data-here="${esc(here)}" data-snapshots-root="${esc(snapshotsRoot)}" aria-label="Version"><option value="${esc(here)}" selected>${esc(here === 'latest' ? 'latest · ' + version : 'v' + here)}</option></select></span>
    <a href="${GITHUB}">GitHub</a>
  </div>
</div></header>
<main class="doc">
${body}
</main>
<footer>Built from <a href="${GITHUB}/tree/main/docs/rfcs/responses">docs/rfcs/responses</a> at portal-netgl ${esc(version)}. Each release keeps a snapshot of these pages and the demos under <code>v/&lt;version&gt;/</code>; the pulldown in the header switches between them.</footer>
<script>${SCRIPT}
(function () { var p = location.pathname; if (/\\/v\\/[^/]+\\/rfcs\\//.test(p)) document.getElementById('version-wrap').classList.add('snapshot'); })();
</script>
</body>
</html>
`
}

mkdirSync(join(out, 'img'), { recursive: true })
// The infographics, stamped with this build's version (the root page inlines one of them).
execFileSync(process.execPath, [join(src, 'img/generate.mjs'), '--out', join(out, 'img')], { stdio: 'inherit' })
for (const page of PAGES) {
  base = { dir: 'docs/rfcs/responses', rfcs: '' }
  const md = readFileSync(join(src, page.md), 'utf8')
  writeFileSync(join(out, page.html), template(page, marked.parse(md)))
}

// The site's root: the overview infographic (what Portal and NetGL are), with where to read on.
{
  // The overview inline, so its text is selectable and its links work; sized by CSS, not its attributes.
  const inline = readFileSync(join(out, 'img', 'portal-netgl-inline.svg'), 'utf8')
    .replace(/^<svg ([^>]*?)width="\d+" height="\d+" /, '<svg $1class="overview" role="img" aria-label="Portal and NetGL in one picture" ')
  const body = `
${inline}
<p><strong>Read on:</strong> the <a href="rfcs/index.html">responses to the RFCs</a> (what each asks, the tracks of work and the versions they claim), one page per RFC (<a href="rfcs/0001-globe-orbit-layers.html">0001</a>, <a href="rfcs/0002-nested-in-place-guests.html">0002</a>, <a href="rfcs/0003-late-frames.html">0003</a>), <a href="rfcs/evolution.html">how NetGL got here</a>, the <a href="changelog.html">changelog</a>, and the <a href="three/">demos</a>. The code and the design docs are on <a href="${GITHUB}">GitHub</a>; the package is <a href="https://www.npmjs.com/package/@pablo-mayrgundter/portal-netgl">@pablo-mayrgundter/portal-netgl</a>.</p>
<p>Every release keeps a snapshot of this site, demos included; the version pulldown in the header moves between them.</p>
`
  writeFileSync(join(out, '..', 'index.html'), template(ROOT, body, { rfcs: 'rfcs/', root: '' }))
}

// The CHANGELOG as a page at the site root.
{
  base = { dir: '', rfcs: 'rfcs/' }
  writeFileSync(join(out, '..', 'changelog.html'), template(CHANGELOG_PAGE, marked.parse(changelog), { rfcs: 'rfcs/', root: '' }))
}

// A page per version from the CHANGELOG: what the version pulldown shows for a version
// that predates these docs. The section is the CHANGELOG's `## <version>: ...` (or
// `## Before NetGL ...` for the frame-RPC state), rendered under the same header.
const DEMO_LABEL = { three: 'Local portal', iframe: 'iframe portal', worker: 'Worker portal', netgl: 'NetGL portal', 'netgl-celestiary': 'NetGL + celestiary', 'netgl-cesium': 'NetGL + Cesium', 'netgl-deck': 'NetGL + deck.gl', 'cesium-guest': 'Cesium guest page' }
const DEMO_PATH = { three: 'three/', iframe: 'iframe/', worker: 'worker/', netgl: 'netgl/', 'netgl-celestiary': 'netgl-celestiary/', 'netgl-cesium': 'netgl-cesium/', 'netgl-deck': 'netgl-deck/', 'cesium-guest': 'cesium-guest/' }
function changelogSection(v) {
  const lines = changelog.split('\n')
  const isHead = (l) => /^## /.test(l)
  const matches = (l) => v === '0.0.0-frame-rpc' ? /^## Before NetGL/.test(l) : new RegExp('^## ' + v.replace(/\./g, '\\.') + '\\b').test(l)
  const start = lines.findIndex(matches)
  if (start < 0) return null
  let end = lines.findIndex((l, i) => i > start && isHead(l))
  if (end < 0) end = lines.length
  return { heading: lines[start].replace(/^## /, ''), body: lines.slice(start + 1, end).join('\n').trim() }
}
const versionsOut = join(out, '..', 'versions')
mkdirSync(versionsOut, { recursive: true })
let versionPages = 0
for (const h of history) {
  if (h.docs) continue
  const sec = changelogSection(h.version)
  base = { dir: '', rfcs: '../rfcs/' }
  const snap = `${snapshotsRoot}v/${h.version}/`
  const demoPath = (d) => (d === 'three' && h.layout === 'demo-root' ? '' : DEMO_PATH[d] ?? d + '/')
  const demos = (h.demos || []).map((d) => `<li><a href="${esc(snap)}${demoPath(d)}">${esc(DEMO_LABEL[d] ?? d)}</a></li>`).join('')
  const body = `
<p class="version-kicker">portal-netgl ${esc(h.version === '0.0.0-frame-rpc' ? 'before NetGL' : h.version)} · ${esc(h.date)} · <a href="${GITHUB}/commit/${esc(h.ref)}">${esc(h.ref)}</a></p>
<h1>${esc(sec ? sec.heading : h.label)}</h1>
<p>${esc(h.summary)}</p>
${sec ? marked.parse(sec.body) : '<p><em>No CHANGELOG entry for this version yet.</em></p>'}
<h2 id="demos">The demos at this version</h2>
<p>Rebuilt from commit <code>${esc(h.ref)}</code> and kept at <a href="${esc(snap)}"><code>${esc(snap)}</code></a>, with a banner naming the version:</p>
<ul>${demos}</ul>
<p>The RFC responses and their infographics begin at 0.6.8; this page is this version's entry in the <a href="../changelog.html">changelog</a>. How the releases fit together: <a href="../rfcs/evolution.html">Evolution</a>.</p>
`
  const fake = { html: '../versions/' + h.version + '.html', title: `portal-netgl ${h.version}`, section: 'changelog' }
  writeFileSync(join(versionsOut, h.version + '.html'), template(fake, body, { rfcs: '../rfcs/', root: '../', here: h.version, demosHref: snap + demoPath('three'), titleOverride: `portal-netgl ${h.version}: ${h.label}` }))
  versionPages++
}
console.log(`rfc site: the overview and changelog at ${join(out, '..')}, ${PAGES.length} pages at ${out}, ${versionPages} version pages at ${versionsOut} (portal-netgl ${version}; snapshots at ${snapshotsRoot}v/)`)

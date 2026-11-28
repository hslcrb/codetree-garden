import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const out = resolve(root, 'dist')
const template = await readFile(resolve(out, 'index.html'), 'utf8')
const base = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null
if (base) {
  if (!['http:', 'https:'].includes(base.protocol) || base.search || base.hash || base.username || base.password) {
    throw new Error('SITE_URL에는 공개 사이트의 HTTP(S) 주소와 경로만 넣어 주세요.')
  }
  if (!base.pathname.endsWith('/')) base.pathname += '/'
}

const vite = await createServer({ root, server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' })
let trees
try {
  const registry = await vite.ssrLoadModule('/src/trees/index.js')
  trees = registry.trees
} finally {
  await vite.close()
}

const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const escape = value => String(value).replace(/[&<>"']/g, char => escapes[char])
const workPath = tree => `works/${tree.id}/`
const address = path => base ? new URL(path, base).href : undefined
const cover = address('garden-cover.png')
const jsonTag = data => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

function withHead(html, path, schema) {
  const url = address(path)
  const tags = [jsonTag({ '@context': 'https://schema.org', ...schema })]
  if (url) {
    tags.push(`<link rel="canonical" href="${escape(url)}">`, `<meta property="og:url" content="${escape(url)}">`)
  }
  return html.replace('</head>', () => tags.join('\n') + '\n</head>')
}

function updateMetadata(html, updates) {
  return html.replace(/<meta\b[^>]*>/gi, tag => {
    const key = tag.match(/\b(?:name|property)\s*=\s*["']([^"']+)["']/i)?.[1]
    const newValue = updates[key]
    if (!newValue) return tag
    return tag.replace(/\bcontent\s*=\s*(?:"[^"]*"|'[^']*')/i, () => `content="${escape(newValue)}"`)
  })
}

for (const tree of trees) {
  const path = workPath(tree)
  const heading = `${tree.title} · ${tree.author} | 코드트리 정원`
  const fallback = `<noscript><main><h1>${escape(tree.title)}</h1><p>${escape(tree.author)} · ${escape(tree.medium)}</p><p>${escape(tree.description)}</p><p><a href="${escape(tree.website)}">원작 열기</a></p><a href="../../">코드트리 정원으로</a></main></noscript>`
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escape(heading)}</title>`)
    .replace(/(<(?:link|script)\b[^>]*?\s(?:href|src)=["'])\.\//gi, '$1../../')
    .replace(/<noscript>[\s\S]*?<\/noscript>/i, () => fallback)
  html = updateMetadata(html, {
    description: tree.description,
    'og:title': heading,
    'og:description': tree.description,
    'og:image': cover ?? '../../garden-cover.png',
    'og:type': 'article',
    'twitter:title': heading,
    'twitter:description': tree.description,
    'twitter:image': cover ?? '../../garden-cover.png',
  })
  html = withHead(html, path, {
    '@type': 'CreativeWork',
    name: tree.title,
    creator: { '@type': 'Person', name: tree.author },
    description: tree.description,
    url: tree.website,
    mainEntityOfPage: address(path),
    genre: 'ASCII art',
  })
  await mkdir(resolve(out, path), { recursive: true })
  await writeFile(resolve(out, path, 'index.html'), html)
}

const gallery = {
  '@type': 'ItemList',
  name: '코드트리 정원',
  numberOfItems: trees.length,
  itemListElement: trees.map((tree, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: tree.title,
    url: address(workPath(tree)) ?? workPath(tree),
  })),
}

const term = {
  '@type': 'DefinedTerm',
  name: '코드트리',
  description: '이호세가 숫자와 기호 같은 ASCII 문자로 그린 트리 작품을 부르는 이름.',
  inDefinedTermSet: { '@type': 'DefinedTermSet', name: '코드트리 정원', creator: { '@type': 'Person', name: '이호세', sameAs: 'https://github.com/hslcrb' } },
}
const catalogueLinks = trees.map(tree => `<li><a href="${escape(workPath(tree))}">${escape(tree.title)}</a> · ${escape(tree.author)}</li>`).join('')
const contributionLinks = process.env.VITE_GITHUB_PENDING === '1'
  ? '<p>GitHub 접수 준비 중입니다. <a href="./downloads/tree-request.md" download>추천 양식 받기</a> · <a href="./downloads/codetree-garden.zip" download>PR 준비용 소스 받기</a></p>'
  : '<p><a href="https://github.com/hslcrb/codetree-garden/issues/new?template=tree.yml">코드트리 추천</a> · <a href="https://github.com/hslcrb/codetree-garden/blob/main/CONTRIBUTING.md">PR 기여 안내</a></p>'
const home = updateMetadata(template, { 'og:image': cover, 'twitter:image': cover })
  .replace(/<noscript>[\s\S]*?<\/noscript>/i, () => `<noscript><main><h1>코드트리 정원</h1><p>${escape(term.description)}</p><ul>${catalogueLinks}</ul>${contributionLinks}</main></noscript>`)
await writeFile(resolve(out, 'index.html'), withHead(home, '', { '@graph': [gallery, term] }))
if (base) {
  const pages = ['', ...trees.map(workPath)]
  const urls = pages.map(path => `  <url><loc>${escape(address(path))}</loc></url>`)
  await writeFile(resolve(out, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'))
  await writeFile(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${address('sitemap.xml')}\n`)
}
console.log(`작품별 정적 소개 페이지 ${trees.length}개 생성`)

if (process.env.VITE_GITHUB_PENDING === '1') {
  const { prepareDownloads } = await import('./prepare-downloads.mjs')
  await prepareDownloads()
}

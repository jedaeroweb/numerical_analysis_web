// vite build가 만든 index.html을 틀로 삼아 언어별 HTML, sitemap.xml, robots.txt를 만든다.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build, loadEnv } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const temp = join(root, 'node_modules/.prerender')

function readSiteUrl() {
  const value = loadEnv('production', root, 'SITE_URL').SITE_URL?.trim()
  if (!value) return null
  const url = new URL(value) // 잘못된 주소면 빌드를 멈춘다.
  if (!/^https?:$/.test(url.protocol) || url.pathname !== '/' || url.search || url.hash) {
    throw new Error(`SITE_URL은 https://example.com 형식이어야 합니다: ${value}`)
  }
  return url.origin
}

function fill(template, marker, value) {
  if (template.split(marker).length !== 2) throw new Error(`index.html에 ${marker}가 정확히 하나 있어야 합니다.`)
  return template.replace(marker, () => value)
}

const siteUrl = readSiteUrl()

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/prerender.tsx', outDir: temp, emptyOutDir: true, copyPublicDir: false },
})
const { pages } = await import(pathToFileURL(join(temp, 'prerender.js')).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const results = pages(siteUrl)
for (const page of results) {
  let html = fill(template, '<html lang="ko">', `<html lang="${page.locale}">`)
  html = fill(html, '    <title>수치해석 계산기</title>', page.head)
  html = fill(html, '<div id="root"></div>', `<div id="root">${page.body}</div>`)
  await mkdir(join(dist, page.directory), { recursive: true })
  await writeFile(join(dist, page.directory, 'index.html'), html)
}

await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
)
await rm(temp, { recursive: true, force: true })

console.log(`✓ 페이지 ${results.length}개 생성`)
if (siteUrl) {
  await import('./sitemap.js')
} else {
  console.warn(
    '⚠ SITE_URL이 비어 있어 canonical, hreflang, og:url, og:image, 구조화 데이터, sitemap.xml을 만들지 않았습니다.\n' +
      '  .env에 SITE_URL=https://도메인 을 넣고 다시 빌드하세요.',
  )
}

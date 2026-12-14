// 빌드된 dist의 HTML에서 canonical과 hreflang을 읽어 sitemap.xml을 만든다.
// node_modules 없이 돌아가므로 배포가 끝난 서버에서도 쓸 수 있다 (cap production deploy:refresh_sitemap).
import { glob, readFile, rename, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('../dist', import.meta.url))

const urls = []
for await (const file of glob('**/index.html', { cwd: dist })) {
  const html = await readFile(join(dist, file), 'utf8')
  const loc = html.match(/<link rel="canonical" href="([^"]+)" \/>/)?.[1]
  if (!loc) throw new Error(`dist/${file}에 canonical이 없습니다. .env의 SITE_URL을 확인하고 다시 빌드하세요.`)
  // 주소는 HTML에서 이미 이스케이프되어 있어 XML에 그대로 쓸 수 있다.
  const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)" \/>/g)].map(
    ([, lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />`,
  )
  urls.push({ loc, xml: ['  <url>', `    <loc>${loc}</loc>`, ...links, '  </url>'].join('\n') })
}
if (!urls.length) throw new Error('dist에 페이지가 없습니다. 먼저 npm run build를 실행하세요.')
urls.sort((a, b) => (a.loc < b.loc ? -1 : 1))

// 서비스 중에 다시 만들어도 쓰다 만 파일이 보이지 않도록 다 쓴 뒤에 바꾼다.
const target = join(dist, 'sitemap.xml')
await writeFile(
  `${target}.tmp`,
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => u.xml).join('\n')}
</urlset>
`,
)
await rename(`${target}.tmp`, target)
console.log(`✓ sitemap.xml에 주소 ${urls.length}개 기록`)

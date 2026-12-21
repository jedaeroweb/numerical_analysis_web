import { renderToString } from 'react-dom/server'
import { ADSENSE_CLIENT } from './adsense.ts'
import { ARTICLES } from './i18n/articles/index.ts'
import { LOCALES, MESSAGES, type Locale } from './i18n/index.ts'
import { DEFAULT_LOCALE, PAGES, routePath, type Page, type Route } from './i18n/paths.ts'
import { Root } from './Root.tsx'

// 빌드할 때만 쓰는 코드. scripts/prerender.js가 부른다.

const OG_LOCALES: Record<Locale, string> = {
  ko: 'ko_KR',
  en: 'en_GB',
  ja: 'ja_JP',
  zh: 'zh_CN',
  fr: 'fr_FR',
  es: 'es_ES',
  de: 'de_DE',
  pt: 'pt_BR',
  ru: 'ru_RU',
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** 지원하지 않는 언어를 쓰는 사람에게 검색엔진이 보여 줄 언어 */
const FALLBACK_LOCALE: Locale = 'en'

const PUBLISHER = { '@type': 'Organization', name: 'Jedaeroweb', url: 'https://www.jedaeroweb.co.kr' }

const ogImage = (siteUrl: string) => `${siteUrl}${import.meta.env.BASE_URL}og.png`

/** 같은 페이지의 언어별 주소 */
const alternates = (siteUrl: string, page: Page) => [
  ...LOCALES.map((l) => ({ lang: l.code as string, url: siteUrl + routePath({ locale: l.code, page }) })),
  { lang: 'x-default', url: siteUrl + routePath({ locale: FALLBACK_LOCALE, page }) },
]

/** 검색엔진용 구조화 데이터 (schema.org) */
function structuredData({ locale, page }: Route, siteUrl: string): object[] {
  const url = siteUrl + routePath({ locale, page })
  const name = MESSAGES[locale].title
  const context = 'https://schema.org'

  if (page === 'home') {
    return [
      // 검색 결과의 사이트 이름은 첫 주소의 WebSite에서만 읽는다.
      ...(locale === DEFAULT_LOCALE
        ? [{ '@context': context, '@type': 'WebSite', name, alternateName: MESSAGES.en.title, url, publisher: PUBLISHER }]
        : []),
      {
        '@context': context,
        '@type': 'WebApplication',
        name,
        url,
        description: ARTICLES[locale].home.metaDescription,
        image: ogImage(siteUrl),
        inLanguage: locale,
        publisher: PUBLISHER,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'KRW' },
      },
    ]
  }

  const breadcrumb = {
    '@context': context,
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name, item: siteUrl + routePath({ locale, page: 'home' }) },
      { '@type': 'ListItem', position: 2, name: page === 'privacy' ? ARTICLES[locale].privacy.title : ARTICLES[locale][page].menu, item: url },
    ],
  }
  if (page === 'privacy') return [breadcrumb]
  if (page === 'methods') {
    const { title, metaDescription } = ARTICLES[locale].methods
    return [
      breadcrumb,
      {
        '@context': context,
        '@type': 'Article',
        headline: title,
        description: metaDescription,
        image: ogImage(siteUrl),
        mainEntityOfPage: url,
        inLanguage: locale,
        author: PUBLISHER,
        publisher: PUBLISHER,
      },
    ]
  }

  return [
    breadcrumb,
    {
      '@context': context,
      '@type': 'FAQPage',
      inLanguage: locale,
      mainEntity: ARTICLES[locale].faq.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ]
}

/** siteUrl이 없으면 절대 주소가 필요한 태그는 만들지 않는다. */
function head(route: Route, siteUrl: string | null): string {
  const { locale, page } = route
  const { metaTitle, metaDescription } = ARTICLES[locale][page]
  const name = MESSAGES[locale].title
  const meta = (attribute: 'name' | 'property', key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escape(content)}" />`

  const tags = [
    `<title>${escape(metaTitle)}</title>`,
    meta('name', 'description', metaDescription),
    meta('name', 'robots', 'max-image-preview:large'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', name),
    meta('property', 'og:title', metaTitle),
    meta('property', 'og:description', metaDescription),
    meta('property', 'og:locale', OG_LOCALES[locale]),
    ...LOCALES.filter((l) => l.code !== locale).map((l) =>
      meta('property', 'og:locale:alternate', OG_LOCALES[l.code]),
    ),
    meta('name', 'twitter:card', 'summary_large_image'),
    `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`,
  ]

  if (siteUrl) {
    const url = siteUrl + routePath(route)
    tags.push(
      `<link rel="canonical" href="${escape(url)}" />`,
      ...alternates(siteUrl, page).map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${escape(a.url)}" />`),
      meta('property', 'og:url', url),
      meta('property', 'og:image', ogImage(siteUrl)),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
      ...structuredData(route, siteUrl).map(
        (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
      ),
    )
  }
  return tags.map((t) => `    ${t}`).join('\n')
}

const ROUTES: Route[] = PAGES.flatMap((page) => LOCALES.map((l) => ({ locale: l.code, page })))

export function pages(siteUrl: string | null) {
  return ROUTES.map((route) => ({
    locale: route.locale,
    directory: routePath(route).slice(import.meta.env.BASE_URL.length),
    head: head(route, siteUrl),
    body: renderToString(<Root route={route} />),
  }))
}

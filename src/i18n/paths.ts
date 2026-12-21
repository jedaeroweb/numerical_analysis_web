import { LOCALES, type Locale } from './index.ts'

export const DEFAULT_LOCALE: Locale = 'ko'

export const PAGES = ['home', 'methods', 'faq', 'privacy'] as const
export type Page = (typeof PAGES)[number]

export type Route = { locale: Locale; page: Page }

/** 기본 언어는 /, /faq/ 이고 나머지는 /en/, /en/faq/ 처럼 언어가 앞에 붙는다. */
export function routePath({ locale, page }: Route): string {
  const segments = [locale === DEFAULT_LOCALE ? '' : locale, page === 'home' ? '' : page]
  return import.meta.env.BASE_URL + segments.map((s) => s && `${s}/`).join('')
}

export function parsePath(pathname: string): Route {
  const segments = pathname.slice(import.meta.env.BASE_URL.length).split('/')
  const locale = LOCALES.find((l) => l.code === segments[0])?.code
  const page = PAGES.find((p) => p === segments[locale ? 1 : 0])
  return { locale: locale ?? DEFAULT_LOCALE, page: page ?? 'home' }
}

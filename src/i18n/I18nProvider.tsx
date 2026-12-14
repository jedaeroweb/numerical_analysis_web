import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ARTICLES } from './articles/index.ts'
import { I18nContext, MESSAGES, translate } from './index.ts'
import { parsePath, routePath, type Route } from './paths.ts'

type Props = { initialRoute: Route; children: ReactNode }

/** 언어와 페이지는 주소가 정한다. 새로고침 없이 주소만 옮겨 입력한 식을 지킨다. */
export function I18nProvider({ initialRoute, children }: Props) {
  const [route, setRoute] = useState(initialRoute)
  const { locale, page } = route

  useEffect(() => {
    const onPopState = () => setRoute(parsePath(location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    const { metaTitle, metaDescription } = ARTICLES[locale][page]
    document.title = metaTitle
    // 미리 만든 HTML의 값은 처음 연 페이지의 것이므로 함께 바꾼다. 브라우저의 공유 기능이 canonical 주소를 쓴다.
    document.querySelector('meta[name="description"]')?.setAttribute('content', metaDescription)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(routePath({ locale, page }), canonical.href).href
  }, [locale, page])

  const value = useMemo(
    () => ({
      locale,
      page,
      navigate: (next: Route) => {
        if (next.locale !== locale || next.page !== page) history.pushState(null, '', routePath(next))
        if (next.page !== page) window.scrollTo(0, 0)
        setRoute(next)
        if (next.locale === locale) return
        try {
          // index.html의 스크립트가 다음에 첫 주소로 들어올 때 읽는다.
          localStorage.setItem('locale', next.locale)
        } catch {
          // 저장하지 못해도 이번 방문에는 적용된다.
        }
      },
      t: translate.bind(null, MESSAGES[locale]),
    }),
    [locale, page],
  )

  return <I18nContext value={value}>{children}</I18nContext>
}

import { ARTICLES } from '../i18n/articles/index.ts'
import { useI18n } from '../i18n/index.ts'
import { RouteLink } from './RouteLink.tsx'

export function Header() {
  const { locale, page, t } = useI18n()
  // 다른 페이지에는 본문에 h1이 따로 있다.
  const Title = page === 'home' ? 'h1' : 'p'
  return (
    <header className="site-header">
      <div className="site-inner">
        <Title className="site-title">
          <RouteLink to={{ locale, page: 'home' }}>
            <span aria-hidden="true">📈</span> {t('title')}
          </RouteLink>
        </Title>
        <nav>
          {(['methods', 'faq'] as const).map((p) => (
            <RouteLink key={p} to={{ locale, page: p }} aria-current={p === page ? 'page' : undefined}>
              {ARTICLES[locale][p].menu}
            </RouteLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

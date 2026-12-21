import { ARTICLES } from '../i18n/articles/index.ts'
import { useI18n } from '../i18n/index.ts'
import { RouteLink } from './RouteLink.tsx'

export function PageHeader({ page }: { page: 'methods' | 'faq' | 'privacy' }) {
  const { locale, t } = useI18n()
  const { breadcrumb, [page]: content } = ARTICLES[locale]
  return (
    <div className="page-header">
      <h1>{content.title}</h1>
      <nav aria-label={breadcrumb}>
        <ol>
          <li>
            <RouteLink to={{ locale, page: 'home' }}>{t('title')}</RouteLink>
          </li>
          <li aria-current="page">{'menu' in content ? content.menu : content.title}</li>
        </ol>
      </nav>
    </div>
  )
}

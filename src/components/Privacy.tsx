import { ARTICLES, type PrivacyLink } from '../i18n/articles/index.ts'
import { useI18n } from '../i18n/index.ts'
import { PageHeader } from './PageHeader.tsx'

const LINKS: Record<PrivacyLink, string> = {
  google: 'https://policies.google.com/technologies/partner-sites',
  ads: 'https://myadcenter.google.com/',
  contact: 'https://www.jedaeroweb.co.kr',
}

/** 앱과 웹의 개인정보처리방침. 앱 스토어에 등록하는 주소이므로 경로를 바꾸지 않는다. */
export function Privacy() {
  const { locale } = useI18n()
  const { effective, sections } = ARTICLES[locale].privacy
  return (
    <>
      <PageHeader page="privacy" />
      <article className="privacy">
        <p className="effective">{effective}</p>
        {sections.map(({ title, paragraphs: [first, ...rest], list, link }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{first}</p>
            {list && (
              <ul>
                {list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {link && (
              <p>
                <a href={LINKS[link.to]} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </p>
            )}
          </section>
        ))}
      </article>
    </>
  )
}

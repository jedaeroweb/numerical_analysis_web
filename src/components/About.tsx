import { ARTICLES } from '../i18n/articles/index.ts'
import { useI18n } from '../i18n/index.ts'
import { MathText } from './MathText.tsx'
import { RouteLink } from './RouteLink.tsx'

/** 첫 화면 아래의 짧은 소개. 자세한 설명이 있는 페이지로 이어 준다. */
export function About() {
  const { locale } = useI18n()
  const { methods, faq } = ARTICLES[locale]
  return (
    <section className="about" aria-labelledby="about-title">
      <h2 id="about-title">{methods.intro.title}</h2>
      <p>
        <MathText text={methods.intro.paragraphs[0]} />
      </p>
      <p className="about-links">
        <RouteLink to={{ locale, page: 'methods' }}>{methods.title}</RouteLink>
        <RouteLink to={{ locale, page: 'faq' }}>{faq.title}</RouteLink>
      </p>
    </section>
  )
}

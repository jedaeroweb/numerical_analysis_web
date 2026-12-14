import { ARTICLES, type Section } from '../i18n/articles/index.ts'
import { useI18n } from '../i18n/index.ts'
import { AdBanner } from './AdBanner.tsx'
import { Formula } from './Formula.tsx'
import { MathText } from './MathText.tsx'
import { ApproximationFigure, MethodFigure } from './MethodFigure.tsx'
import { PageHeader } from './PageHeader.tsx'

const sectionId = (s: Section) => s.formula ?? 'real-solutions'

export function Methods() {
  const { locale } = useI18n()
  const { title, intro, sections } = ARTICLES[locale].methods
  return (
    <>
      <PageHeader page="methods" />
      <AdBanner />
      <nav className="method-links" aria-label={title}>
        <a href="#numerical-analysis">{intro.title}</a>
        {sections.map((s) => (
          <a key={sectionId(s)} href={`#${sectionId(s)}`}>
            {s.title}
          </a>
        ))}
      </nav>
      <article className="methods">
        <section id="numerical-analysis">
          <h2>{intro.title}</h2>
          {intro.paragraphs.map((p) => (
            <p key={p}>
              <MathText text={p} />
            </p>
          ))}
          <ApproximationFigure label={intro.title} />
        </section>
        {sections.map((s) => (
          <section key={sectionId(s)} id={sectionId(s)}>
            <h2>{s.title}</h2>
            <p>
              <MathText text={s.paragraphs[0]} />
            </p>
            <MethodFigure method={s.formula} label={s.title} />
            {s.formula && <Formula method={s.formula} />}
            {s.paragraphs.slice(1).map((p) => (
              <p key={p}>
                <MathText text={p} />
              </p>
            ))}
          </section>
        ))}
      </article>
    </>
  )
}

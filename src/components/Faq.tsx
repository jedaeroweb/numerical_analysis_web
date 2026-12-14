import { useEffect, useState } from 'react'
import { ARTICLES, FAQ_CATEGORIES, type FaqCategory } from '../i18n/articles/index.ts'
import { useI18n } from '../i18n/index.ts'
import { AdBanner } from './AdBanner.tsx'
import { MathText } from './MathText.tsx'
import { PageHeader } from './PageHeader.tsx'

/** 펼친 질문을 주소에 남겨 그 질문으로 바로 가는 링크를 보낼 수 있게 한다. */
function replaceHash(id: string | null) {
  history.replaceState(null, '', location.pathname + location.search + (id ? `#${id}` : ''))
}

export function Faq() {
  const { locale } = useI18n()
  const { all, categories, items } = ARTICLES[locale].faq
  const [category, setCategory] = useState<FaqCategory | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  // 주소에 #id가 있으면 그 질문을 펼친다. 미리 만든 HTML에는 #id가 없으므로 화면에 붙은 뒤에 읽는다.
  useEffect(() => {
    const openFromHash = () => {
      const id = location.hash.slice(1)
      if (!document.querySelector(`details[id="${CSS.escape(id)}"]`)) return
      setCategory(null)
      setOpenId(id)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'nearest' }))
    }
    openFromHash()
    window.addEventListener('hashchange', openFromHash)
    return () => window.removeEventListener('hashchange', openFromHash)
  }, [])

  const toggle = (id: string | null) => {
    setOpenId(id)
    replaceHash(id)
  }

  const select = (next: FaqCategory | null) => {
    setCategory(next)
    toggle(null)
  }

  return (
    <>
      <PageHeader page="faq" />
      <AdBanner />
      <div className="faq-categories" role="group" aria-label={ARTICLES[locale].faq.title}>
        <button type="button" aria-pressed={category === null} onClick={() => select(null)}>
          {all}
        </button>
        {FAQ_CATEGORIES.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => select(c)}>
            {categories[c]}
          </button>
        ))}
      </div>
      <div className="faq-list">
        {items
          .filter((item) => category === null || item.category === category)
          .map((item) => (
            <details
              key={item.id}
              id={item.id}
              name="faq"
              open={item.id === openId}
              onToggle={(e) => {
                // 브라우저의 페이지 내 찾기가 접힌 답을 펼친 경우에 맞춘다.
                if (e.currentTarget.open && item.id !== openId) toggle(item.id)
              }}
            >
              <summary
                onClick={(e) => {
                  e.preventDefault()
                  toggle(item.id === openId ? null : item.id)
                }}
              >
                <h2>
                  <MathText text={item.question} />
                </h2>
              </summary>
              <p>
                <MathText text={item.answer} />
              </p>
            </details>
          ))}
      </div>
    </>
  )
}

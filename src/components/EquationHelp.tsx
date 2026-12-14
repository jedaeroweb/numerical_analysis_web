import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { ARTICLES } from '../i18n/articles/index.ts'
import { useI18n } from '../i18n/index.ts'
import { HelpIcon } from './icons.tsx'
import { MathText } from './MathText.tsx'

/** 입력 방법 도움말. 마우스를 올리면 잠시 보이고, 누르면 닫을 때까지 열려 있다. */
export function EquationHelp() {
  const { locale } = useI18n()
  const { title, paragraphs, list } = ARTICLES[locale].home.usage
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const open = hovered || pinned

  useEffect(() => {
    if (!open) return
    const close = () => {
      setHovered(false)
      setPinned(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  // 터치는 누르는 순간 hover도 함께 일어나므로 마우스와 펜만 본다.
  const hover = (value: boolean) => (e: ReactPointerEvent) => {
    if (e.pointerType !== 'touch') setHovered(value)
  }

  return (
    <div ref={ref} className="equation-help" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <button
        type="button"
        className="field-button"
        aria-label={title}
        aria-expanded={open}
        aria-controls="equation-help"
        onClick={() => {
          setPinned(!pinned)
          if (pinned) setHovered(false)
        }}
      >
        <HelpIcon />
      </button>
      {/* 닫혀 있어도 HTML에 남겨 검색엔진이 읽을 수 있게 한다. */}
      <div id="equation-help" className="help-popup" hidden={!open}>
        <div className="help-body">
          <h2>{title}</h2>
          {paragraphs.map((p) => (
            <p key={p}>
              <MathText text={p} />
            </p>
          ))}
          <ul>
            {list?.map((item) => (
              <li key={item}>
                <MathText text={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

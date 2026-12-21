import { useEffect, useRef, useState } from 'react'
import { ARTICLES } from '../i18n/articles/index.ts'
import { LOCALES, useI18n } from '../i18n/index.ts'
import { useTheme } from '../useTheme.ts'
import { CheckIcon, LanguagesIcon, MoonIcon, SunIcon } from './icons.tsx'
import { RouteLink } from './RouteLink.tsx'

export function Footer() {
  const { locale, page } = useI18n()
  return (
    <footer className="site-footer">
      <div className="site-inner">
        <div className="site-settings">
          <ThemeSwitcher />
          <LanguageMenu />
        </div>
        <address>
          <a href="https://www.jedaeroweb.co.kr" target="_blank" rel="noopener noreferrer">
            Jedaeroweb
          </a>
          <span className="divider">|</span>
          <RouteLink to={{ locale, page: 'privacy' }} aria-current={page === 'privacy' ? 'page' : undefined}>
            {ARTICLES[locale].privacy.title}
          </RouteLink>
          <span className="divider">|</span>
          Copyleft © 2020 Jedaeroweb. All wrongs reserved.
        </address>
      </div>
    </footer>
  )
}

function ThemeSwitcher() {
  const { t } = useI18n()
  const [theme, setTheme] = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      className="theme-switcher"
      aria-label={t('changeTheme')}
      title={t('changeTheme')}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

function LanguageMenu() {
  const { locale, page, t } = useI18n()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0]

  // 메뉴가 열려 있을 때 바깥을 누르거나 Esc를 누르면 닫는다.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={menuRef} className="language-menu">
      <button
        ref={buttonRef}
        type="button"
        className="language-button"
        aria-label={`${t('changeLanguage')}: ${current.label}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <LanguagesIcon />
        <img src={current.flag} alt="" width="21" height="16" />
        {current.label}
      </button>
      {/* 닫혀 있어도 HTML에 남겨 검색엔진이 다른 언어 페이지를 찾을 수 있게 한다. */}
      <ul className="language-list" hidden={!open}>
        {LOCALES.map((l) => (
          <li key={l.code}>
            <RouteLink
              to={{ locale: l.code, page }}
              hrefLang={l.code}
              lang={l.code}
              aria-current={l.code === locale ? 'page' : undefined}
              onClick={() => {
                setOpen(false)
                buttonRef.current?.focus()
              }}
            >
              <img src={l.flag} alt="" width="21" height="16" loading="lazy" />
              {l.label}
              {l.code === locale && <CheckIcon />}
            </RouteLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

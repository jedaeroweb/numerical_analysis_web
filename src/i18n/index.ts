import { createContext, use } from 'react'
import br from '../assets/flags/br.svg'
import cn from '../assets/flags/cn.svg'
import deFlag from '../assets/flags/de.svg'
import esFlag from '../assets/flags/es.svg'
import frFlag from '../assets/flags/fr.svg'
import gb from '../assets/flags/gb.svg'
import jp from '../assets/flags/jp.svg'
import kr from '../assets/flags/kr.svg'
import ruFlag from '../assets/flags/ru.svg'
import { de } from './messages/de.ts'
import { en } from './messages/en.ts'
import { es } from './messages/es.ts'
import { fr } from './messages/fr.ts'
import { ja } from './messages/ja.ts'
import { ko, type MessageKey, type Messages } from './messages/ko.ts'
import { pt } from './messages/pt.ts'
import { ru } from './messages/ru.ts'
import { zh } from './messages/zh.ts'
import type { Page, Route } from './paths.ts'

export const LOCALES = [
  { code: 'ko', label: '한국어', flag: kr },
  { code: 'en', label: 'English', flag: gb },
  { code: 'ja', label: '日本語', flag: jp },
  { code: 'zh', label: '中文', flag: cn },
  { code: 'fr', label: 'Français', flag: frFlag },
  { code: 'es', label: 'Español', flag: esFlag },
  { code: 'de', label: 'Deutsch', flag: deFlag },
  { code: 'pt', label: 'Português', flag: br },
  { code: 'ru', label: 'Русский', flag: ruFlag },
] as const

export type Locale = (typeof LOCALES)[number]['code']

export const MESSAGES: Record<Locale, Messages> = { ko, en, ja, zh, fr, es, de, pt, ru }

export type Params = Record<string, string | number>
export type Translate = (key: MessageKey, params?: Params) => string

export function translate(messages: Messages, key: MessageKey, params: Params = {}): string {
  return messages[key].replace(/\{(\w+)\}/g, (whole, name: string) => String(params[name] ?? whole))
}

type I18n = { locale: Locale; page: Page; navigate: (route: Route) => void; t: Translate }

export const I18nContext = createContext<I18n | null>(null)

export function useI18n(): I18n {
  const value = use(I18nContext)
  if (!value) throw new Error('useI18n은 I18nProvider 안에서만 쓸 수 있습니다.')
  return value
}

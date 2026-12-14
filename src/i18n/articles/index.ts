import type { Method } from '../../math/solve.ts'
import type { Locale } from '../index.ts'
import { de } from './de.ts'
import { en } from './en.ts'
import { es } from './es.ts'
import { fr } from './fr.ts'
import { ja } from './ja.ts'
import { ko } from './ko.ts'
import { pt } from './pt.ts'
import { ru } from './ru.ts'
import { zh } from './zh.ts'

export type Section = {
  title: string
  paragraphs: string[]
  list?: string[]
  formula?: Method
}

/** 검색 결과와 브라우저 탭에 보이는 제목과 설명 */
type Meta = { metaTitle: string; metaDescription: string }

export const FAQ_CATEGORIES = ['input', 'results', 'methods'] as const
export type FaqCategory = (typeof FAQ_CATEGORIES)[number]

export type Article = {
  breadcrumb: string
  home: Meta & { usage: Section }
  methods: Meta & { menu: string; title: string; intro: Section; sections: Section[] }
  faq: Meta & {
    menu: string
    title: string
    all: string
    categories: Record<FaqCategory, string>
    /** id는 주소(#id)에 쓰이므로 언어마다 같고, 한번 공개하면 바꾸지 않는다. */
    items: { id: string; category: FaqCategory; question: string; answer: string }[]
  }
}

export const ARTICLES: Record<Locale, Article> = { ko, en, ja, zh, fr, es, de, pt, ru }

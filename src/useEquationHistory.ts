import { useSyncExternalStore } from 'react'

const KEY = 'equationHistory'
const LIMIT = 12
const EMPTY: string[] = []

const listeners = new Set<() => void>()
let cache: string[] | null = null

/** 띄어쓰기만 다른 식은 같은 식으로 본다. */
export const sameEquation = (a: string, b: string) => a.replace(/\s+/g, '') === b.replace(/\s+/g, '')

function read(): string[] {
  if (cache) return cache
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    cache = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string').slice(0, LIMIT) : []
  } catch {
    cache = []
  }
  return cache
}

function write(next: string[]) {
  cache = next
  listeners.forEach((notify) => notify())
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // 저장하지 못해도 이번 방문에는 쓸 수 있다.
  }
}

function subscribe(onChange: () => void) {
  // 다른 탭에서 바꾼 기록도 따라간다.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return
    cache = null
    onChange()
  }
  listeners.add(onChange)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onStorage)
  }
}

/**
 * 식을 기록 맨 앞에 넣는다.
 * replace를 주면 그 식을 대신한다. 한 번 입력하는 동안 중간에 저장된 식을 마지막 식으로 바꿀 때 쓴다.
 */
export function saveEquation(text: string, replace?: string) {
  const value = text.trim()
  if (!value) return
  const rest = read().filter((h) => !sameEquation(h, value) && !(replace && sameEquation(h, replace)))
  write([value, ...rest].slice(0, LIMIT))
}

export function removeEquation(text: string) {
  write(read().filter((h) => !sameEquation(h, text)))
}

/** 사용자가 입력했던 방정식. 최근 것이 앞에 온다. 미리 그린 HTML과 맞추려고 서버에서는 빈 목록이다. */
export function useEquationHistory(): string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY)
}

export function clearEquations() {
  write([])
}

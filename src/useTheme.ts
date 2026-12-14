import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const DARK = '(prefers-color-scheme: dark)'
const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  const system = window.matchMedia(DARK)
  listeners.add(onChange)
  system.addEventListener('change', onChange)
  return () => {
    listeners.delete(onChange)
    system.removeEventListener('change', onChange)
  }
}

/** 직접 고르기 전까지는 기기 설정을 따른다. */
function getTheme(): Theme {
  const chosen = document.documentElement.dataset.theme
  if (chosen === 'light' || chosen === 'dark') return chosen
  return window.matchMedia(DARK).matches ? 'dark' : 'light'
}

function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  listeners.forEach((notify) => notify())
  try {
    // index.html의 첫 화면 스크립트와 같은 키를 쓴다.
    localStorage.setItem('theme', theme)
  } catch {
    // 저장하지 못해도 이번 방문에는 적용된다.
  }
}

export function useTheme(): [Theme, (theme: Theme) => void] {
  return [useSyncExternalStore(subscribe, getTheme, () => 'light'), setTheme]
}

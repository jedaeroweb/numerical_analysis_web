import { useState, type ReactNode } from 'react'
import { parseNumber } from '../math/polynomial.ts'

type Props = {
  label: ReactNode
  ariaLabel: string
  value: number
  emptyValue?: number
  onChange: (value: number) => void
}

/** 편집 중에는 입력한 글자(“-”, “1.”, “1/2”)를 그대로 두고, 숫자로 읽힐 때만 값을 전달한다. */
export function NumberField({ label, ariaLabel, value, emptyValue, onChange }: Props) {
  const [draft, setDraft] = useState<string | null>(null)
  const parsed = draft === null ? value : draft.trim() ? parseNumber(draft) : (emptyValue ?? null)

  const step = (delta: number) => {
    const next = Number(((parsed ?? value) + delta).toPrecision(12))
    setDraft(String(next))
    onChange(next)
  }

  return (
    <label className="number-field">
      <input
        type="text"
        autoComplete="off"
        aria-label={ariaLabel}
        aria-invalid={parsed === null}
        value={draft ?? String(value)}
        onFocus={(e) => e.target.select()}
        onChange={(e) => {
          const text = e.target.value
          setDraft(text)
          const next = text.trim() ? parseNumber(text) : (emptyValue ?? null)
          if (next !== null) onChange(next)
        }}
        onBlur={() => setDraft(null)}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
          e.preventDefault()
          step((e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 0.1 : 1))
        }}
      />
      <span className="number-field-label">{label}</span>
    </label>
  )
}

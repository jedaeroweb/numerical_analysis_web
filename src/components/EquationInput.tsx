import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useI18n } from '../i18n/index.ts'
import { MAX_DEGREE, prettify, trim, toInputText, type ParseResult, type Poly } from '../math/polynomial.ts'
import { removeEquation, sameEquation, saveEquation, useEquationHistory } from '../useEquationHistory.ts'
import { EquationHelp } from './EquationHelp.tsx'
import { HistoryDialog } from './HistoryDialog.tsx'
import { HistoryIcon } from './icons.tsx'
import { NumberField } from './NumberField.tsx'
import { Polynomial } from './Polynomial.tsx'

const EXAMPLES = ['x^4 - 5x^2 + 4 = 0', '(x - 1)^2(x + 2) = 0', 'x^3 = 2x + 1', 'x^4 - 3x^3 + x = 1/2', 'x^2 = 2', 'x^3 - 6x^2 + 11x - 6 = 0'].map(prettify)

/** 입력을 멈추고 이만큼 지나면 기록에 남긴다. */
const SAVE_DELAY = 1500
/** 예시 자리에 보여 줄 최근 기록 수 */
const RECENT_COUNT = 6

const KEYS = [
  { label: <><var>x</var></>, name: 'x', insert: 'x' },
  { label: <><var>x</var><sup>2</sup></>, name: 'x²', insert: 'x²' },
  { label: <><var>x</var><sup>3</sup></>, name: 'x³', insert: 'x³' },
  { label: <><var>x</var><sup>4</sup></>, name: 'x⁴', insert: 'x⁴' },
  { label: '( )', name: null, insert: '()' },
]

type Props = {
  text: string
  result: ParseResult
  /** 마지막으로 올바르게 읽은 식 */
  poly: Poly
  onChange: (text: string) => void
}

export function EquationInput({ text, result, poly, onChange }: Props) {
  const { t } = useI18n()
  const hasError = !result.ok && result.error !== 'empty'
  const inputRef = useRef<HTMLInputElement>(null)
  const fieldRef = useRef<HTMLDivElement>(null)

  const history = useEquationHistory()
  // 목록을 닫았으면 null, 전체를 펼쳤으면 '', 입력 중이면 입력한 글자로 거른다.
  const [query, setQuery] = useState<string | null>(null)
  const [active, setActive] = useState(-1)
  const [dialogOpen, setDialogOpen] = useState(false)
  const suggestions =
    query === null
      ? []
      : query.trim() === ''
        ? history
        : history.filter((h) => !sameEquation(h, query) && h.replace(/\s+/g, '').includes(query.replace(/\s+/g, '')))
  const open = suggestions.length > 0

  // 사용자가 직접 고쳐서 아직 기록하지 않은 식이 있는지
  const dirty = useRef(false)
  // 이번에 입력하는 동안 기록한 식. 더 고치면 새로 쌓지 않고 이것을 바꾼다.
  const session = useRef<string | null>(null)

  const save = (endSession: boolean) => {
    if (dirty.current && result.ok) {
      saveEquation(text, session.current ?? undefined)
      session.current = text
      dirty.current = false
    }
    if (endSession) session.current = null
  }

  // 입력을 잠시 멈추면 기록한다.
  useEffect(() => {
    if (!dirty.current || !result.ok) return
    const id = setTimeout(() => {
      saveEquation(text, session.current ?? undefined)
      session.current = text
      dirty.current = false
    }, SAVE_DELAY)
    return () => clearTimeout(id)
  }, [text, result.ok])

  const close = () => {
    setQuery(null)
    setActive(-1)
  }

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!fieldRef.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const edit = (next: string) => {
    dirty.current = true
    onChange(next)
  }

  const choose = (equation: string) => {
    save(true)
    dirty.current = false
    onChange(equation)
    saveEquation(equation)
    close()
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) {
        setQuery('')
        setActive(e.key === 'ArrowDown' ? 0 : history.length - 1)
        return
      }
      const step = e.key === 'ArrowDown' ? 1 : -1
      // -1(입력 칸)까지 포함해 돈다.
      const slots = suggestions.length + 1
      setActive(((active + 1 + step + slots) % slots) - 1)
    } else if (e.key === 'Enter') {
      if (open && suggestions[active]) {
        e.preventDefault()
        choose(suggestions[active])
      } else {
        save(true)
        close()
      }
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      close()
    }
  }

  const insert = (snippet: string) => {
    const input = inputRef.current
    if (!input) return
    dirty.current = true
    const start = input.selectionStart ?? text.length
    const end = input.selectionEnd ?? start
    const wrapped = snippet === '()' ? `(${text.slice(start, end)})` : snippet
    onChange(text.slice(0, start) + wrapped + text.slice(end))
    const caret = start + wrapped.length - (wrapped === '()' ? 1 : 0)
    input.focus()
    requestAnimationFrame(() => input.setSelectionRange(caret, caret))
  }

  const setCoefficient = (power: number, value: number) => {
    const next = Array.from({ length: MAX_DEGREE + 1 }, (_, i) => poly[i] ?? 0)
    next[power] = value
    dirty.current = true
    onChange(prettify(toInputText(trim(next))))
  }

  return (
    <section className="equation" aria-label={t('equationSection')}>
      <div ref={fieldRef} className={`equation-field${hasError ? ' has-error' : ''}`}>
        <input
          ref={inputRef}
          className="equation-input"
          type="text"
          role="combobox"
          aria-label={t('equation')}
          aria-describedby="equation-status"
          aria-invalid={hasError}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="equation-history"
          aria-activedescendant={open && active >= 0 ? `equation-history-${active}` : undefined}
          placeholder="x^4 − 5x^2 + 4 = 0"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          value={text}
          onChange={(e) => {
            const input = e.target
            // 한글 조합 중에 값을 바꾸면 글자가 깨지므로 조합이 끝난 뒤에 바꾼다.
            if (!(e.nativeEvent as InputEvent).isComposing) {
              const caret = input.selectionStart ?? input.value.length
              const next = prettify(input.value)
              if (next !== input.value) {
                const nextCaret = prettify(input.value.slice(0, caret)).length
                input.value = next
                input.setSelectionRange(nextCaret, nextCaret)
              }
            }
            edit(input.value)
            setQuery(input.value)
            setActive(-1)
          }}
          onKeyDown={onKeyDown}
          onBlur={() => {
            save(true)
            close()
          }}
        />
        {text && (
          <button
            type="button"
            className="field-button"
            aria-label={t('clear')}
            onClick={() => {
              save(true)
              onChange('')
              inputRef.current?.focus()
            }}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        )}
        {history.length > 0 && (
          <button
            type="button"
            className="field-button"
            aria-label={t('history')}
            aria-expanded={open && query === ''}
            aria-controls="equation-history"
            tabIndex={-1}
            // 입력 칸의 포커스를 잃지 않게 한다.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              if (open && query === '') close()
              else {
                setQuery('')
                setActive(-1)
              }
              inputRef.current?.focus()
            }}
          >
            <HistoryIcon />
          </button>
        )}
        <EquationHelp />
        <ul id="equation-history" className="history-popup" role="listbox" aria-label={t('history')} hidden={!open}>
          {suggestions.map((h, i) => (
            <li
              key={h}
              id={`equation-history-${i}`}
              role="option"
              aria-selected={i === active}
              className="history-item"
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(h)}
            >
              <span className="math">{h}</span>
              <button
                type="button"
                className="history-remove"
                tabIndex={-1}
                aria-label={t('removeHistory', { equation: h })}
                onClick={(e) => {
                  e.stopPropagation()
                  removeEquation(h)
                  setActive(-1)
                }}
              >
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p id="equation-status" className="equation-status" aria-live="polite">
        {result.ok ? (
          <>
            <Polynomial poly={result.poly} /> <span className="math">= 0</span>
          </>
        ) : (
          t(`error.${result.error}`, result.params)
        )}
      </p>

      <div className="equation-tools">
        <div className="keys" role="group" aria-label={t('keys')}>
          {KEYS.map((k) => (
            <button key={k.insert} type="button" className="key math" aria-label={t('insertKey', { key: k.name ?? t('parentheses') })} onClick={() => insert(k.insert)}>
              {k.label}
            </button>
          ))}
        </div>
        <div className="coefficients" role="group" aria-label={t('coefficients')}>
          {[4, 3, 2, 1, 0].map((power) => (
            <NumberField
              key={power}
              ariaLabel={power ? t('coefficientOf', { term: ['', 'x', 'x²', 'x³', 'x⁴'][power] }) : t('constantTerm')}
              label={
                power ? (
                  <span className="math">
                    <var>x</var>
                    {power > 1 && <sup>{power}</sup>}
                  </span>
                ) : (
                  t('constant')
                )
              }
              value={poly[power] ?? 0}
              emptyValue={0}
              onChange={(v) => setCoefficient(power, v)}
            />
          ))}
        </div>
      </div>

      <div className="examples">
        {history.length > 0 ? (
          <>
            <button type="button" className="examples-label" aria-haspopup="dialog" onClick={() => setDialogOpen(true)}>
              {t('recent')}
              <span aria-hidden="true">›</span>
            </button>
            {history.slice(0, RECENT_COUNT).map((e) => (
              <button key={e} type="button" className="example math" onClick={() => choose(e)}>
                {e}
              </button>
            ))}
          </>
        ) : (
          <>
            <span>{t('examples')}</span>
            {EXAMPLES.map((e) => (
              <button
                key={e}
                type="button"
                className="example math"
                onClick={() => {
                  save(true)
                  dirty.current = false
                  onChange(e)
                }}
              >
                {e}
              </button>
            ))}
          </>
        )}
      </div>

      <HistoryDialog
        open={dialogOpen}
        history={history}
        onChoose={(e) => {
          choose(e)
          setDialogOpen(false)
        }}
        onClose={() => setDialogOpen(false)}
      />
    </section>
  )
}

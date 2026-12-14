import { useMemo, useState } from 'react'
import { Compare } from './Compare.tsx'
import { EquationInput } from './EquationInput.tsx'
import { Graph } from './Graph.tsx'
import { Iterations } from './Iterations.tsx'
import { fitView, includeStep, type View } from './view.ts'
import { useI18n } from '../i18n/index.ts'
import type { MessageKey } from '../i18n/messages/ko.ts'
import { degree, formatNumber, parseEquation, prettify, type Poly } from '../math/polynomial.ts'
import {
  findRoot,
  METHODS,
  realRoots,
  solve,
  START_KIND,
  suggestStart,
  type Method,
  type StartKind,
  type Trace,
} from '../math/solve.ts'

const INITIAL = prettify('x^4 - 5x^2 + 4 = 0')
const INITIAL_POLY: Poly = [4, 0, -5, 0, 1]

type CustomStarts = Partial<Record<StartKind, number[]>>

const HINTS: Record<StartKind, MessageKey> = { point: 'hintPick', pair: 'hintPickPair', bracket: 'hintSelect' }

const MULTIPLICITY: Record<number, MessageKey> = { 2: 'multiplicity2', 3: 'multiplicity3', 4: 'multiplicity4' }

export function Solver() {
  const { t } = useI18n()
  const [text, setText] = useState(INITIAL)
  const [poly, setPoly] = useState<Poly>(INITIAL_POLY)
  const [method, setMethod] = useState<Method>('newton')
  const [selected, setSelected] = useState(0)
  // 직접 정한 시작값. 없는 것은 고른 해에 맞춰 자동으로 정한다.
  const [customStarts, setCustomStarts] = useState<CustomStarts>({})
  const [customView, setCustomView] = useState<View | null>(null)
  const [step, setStep] = useState<number | null>(null)

  const parsed = useMemo(() => parseEquation(text), [text])
  const roots = useMemo(() => realRoots(poly), [poly])
  const fitted = useMemo(() => fitView(poly, roots), [poly, roots])
  const starts = useMemo(() => {
    const byKind: Record<StartKind, number[]> = {
      point: customStarts.point ?? suggestStart('point', poly, roots, selected),
      pair: customStarts.pair ?? suggestStart('pair', poly, roots, selected),
      bracket: customStarts.bracket ?? suggestStart('bracket', poly, roots, selected),
    }
    return byMethod((m) => byKind[START_KIND[m]])
  }, [customStarts, poly, roots, selected])
  const traces = useMemo(() => byMethod<Trace>((m) => solve(m, poly, starts[m])), [poly, starts])

  const kind = START_KIND[method]
  const trace = traces[method]
  const activeRoot = customStarts[kind] ? findRoot(roots, trace.root) : selected

  const currentStep = step === null ? null : (trace.steps[step] ?? null)

  const changeText = (next: string) => {
    setText(next)
    const result = parseEquation(next)
    if (!result.ok || String(result.poly) === String(poly)) return
    setPoly(result.poly)
    setSelected(0)
    setCustomStarts({})
    setCustomView(null)
    setStep(null)
  }

  const changeMethod = (next: Method) => {
    setMethod(next)
    setStep(null)
  }

  const changeStart = (start: number[], nextStep: number | null) => {
    // 다른 해에 도달하면 그 해를 고른 것으로 보고, 나머지 방법도 그 해를 기준으로 비교한다.
    const reached = findRoot(roots, solve(method, poly, start).root)
    const moved = reached >= 0 && reached !== selected
    if (moved) setSelected(reached)
    setCustomStarts(moved ? { [kind]: start } : { ...customStarts, [kind]: start })
    setStep(nextStep)
  }

  const selectRoot = (index: number) => {
    setSelected(index)
    setCustomStarts({})
    setStep(null)
  }

  return (
    <>
      <p className="intro">{t('subtitle')}</p>

      <EquationInput text={text} result={parsed} poly={poly} onChange={changeText} />

      <div className="workspace">
        <section className="graph-panel" aria-label={t('graph')}>
          <Graph
            poly={poly}
            roots={roots}
            activeRoot={activeRoot}
            step={currentStep}
            view={customView ?? (currentStep ? includeStep(fitted, currentStep) : fitted)}
            isFitted={customView === null}
            stale={!parsed.ok}
            onSelectRoot={selectRoot}
            onViewChange={setCustomView}
            hint={t(HINTS[kind])}
            onPick={
              kind === 'bracket' || degree(poly) === 0
                ? undefined
                : (x) => changeStart(kind === 'point' ? [x] : [starts[method][1], x], 0)
            }
          />
        </section>

        <div className={`results${parsed.ok ? '' : ' is-stale'}`}>
          <section className="panel" aria-labelledby="roots-title">
            <h2 id="roots-title">
              {t('roots')} {roots.length > 0 && <span className="count">{t('rootCount', { n: roots.length })}</span>}
            </h2>
            {roots.length > 0 ? (
              <ul className="roots">
                {roots.map((r, i) => (
                  <li key={r.x}>
                    <button type="button" aria-pressed={i === activeRoot} onClick={() => selectRoot(i)}>
                      <span className="root-key" aria-hidden="true" />
                      <span className="root-value">{formatNumber(r.x)}</span>
                      {r.multiplicity > 1 && <span className="multiplicity">{t(MULTIPLICITY[r.multiplicity])}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-roots">{t(noRootsMessage(poly))}</p>
            )}
          </section>

          {degree(poly) > 0 && (
            <Iterations
              method={method}
              start={starts[method]}
              trace={trace}
              stepIndex={step}
              onMethod={changeMethod}
              onStart={(start) => changeStart(start, null)}
              onStep={setStep}
            />
          )}
        </div>

        {degree(poly) > 0 && (
          <div className={`compare-area${parsed.ok ? '' : ' is-stale'}`}>
            <Compare method={method} starts={starts} traces={traces} onMethod={changeMethod} />
          </div>
        )}
      </div>
    </>
  )
}

function byMethod<T>(value: (method: Method) => T): Record<Method, T> {
  return Object.fromEntries(METHODS.map((m) => [m, value(m)])) as Record<Method, T>
}

function noRootsMessage(poly: Poly): MessageKey {
  if (degree(poly) > 0) return 'noRealRoots'
  return poly[0] === 0 ? 'alwaysTrue' : 'alwaysFalse'
}

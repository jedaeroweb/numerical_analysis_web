import { useI18n } from '../i18n/index.ts'
import { formatNumber } from '../math/polynomial.ts'
import { METHODS, START_KIND, type Method, type Trace } from '../math/solve.ts'
import { MathText } from './MathText.tsx'
import { NumberField } from './NumberField.tsx'

type Props = {
  method: Method
  start: number[]
  trace: Trace
  stepIndex: number | null
  onMethod: (method: Method) => void
  onStart: (start: number[]) => void
  onStep: (index: number | null) => void
}

function formatResidual(value: number): string {
  const abs = Math.abs(value)
  const text = value === 0 ? '0' : abs >= 1e-3 && abs < 1e6 ? value.toFixed(4) : value.toExponential(2)
  return text.replace(/-/g, '−').replace('e+', 'e')
}

export function Iterations({ method, start, trace, stepIndex, onMethod, onStart, onStep }: Props) {
  const { t } = useI18n()
  const { steps } = trace
  const last = steps.length - 1
  const fields = {
    point: [{ label: t('start'), ariaLabel: t('start') }],
    pair: [
      { label: 'x₀', ariaLabel: `${t('start')} x₀` },
      { label: 'x₁', ariaLabel: `${t('start')} x₁` },
    ],
    bracket: [
      { label: 'a', ariaLabel: t('intervalStart') },
      { label: 'b', ariaLabel: t('intervalEnd') },
    ],
  }[START_KIND[method]]
  // 언어마다 값이 놓이는 자리가 달라 {root}를 기준으로 문장을 나눈다.
  const [before, after] = t('reached', { n: steps.length }).split('{root}')

  return (
    <section className="panel" aria-labelledby="iterations-title">
      <h2 id="iterations-title">{t('process')}</h2>

      <div className="method-row">
        <div className="segmented" role="group" aria-label={t('method')}>
          {METHODS.map((m) => (
            <button key={m} type="button" aria-pressed={m === method} onClick={() => onMethod(m)}>
              {t(m)}
            </button>
          ))}
        </div>
        <div className="start-values">
          {fields.map((f, i) => (
            <NumberField
              key={f.ariaLabel}
              label={<MathText text={f.label} />}
              ariaLabel={f.ariaLabel}
              value={start[i]}
              onChange={(v) => onStart(start.map((old, j) => (j === i ? v : old)))}
            />
          ))}
        </div>
      </div>

      <div className="trace-summary">
        <p aria-live="polite">
          {trace.root !== null ? (
            <>
              {before}
              <b>x = {formatNumber(trace.root)}</b>
              {after}
            </>
          ) : (
            t(`fail.${trace.failure}`, { x: formatNumber(trace.x ?? 0, 4) })
          )}
        </p>
        {steps.length > 0 && (
          <div className="stepper" role="group" aria-label={t('stepNav')}>
            <button type="button" aria-label={t('stepPrev')} disabled={!stepIndex} onClick={() => onStep((stepIndex ?? 0) - 1)}>‹</button>
            <span>{stepIndex === null ? t('stepShow') : `${stepIndex + 1} / ${steps.length}`}</span>
            <button
              type="button"
              aria-label={t('stepNext')}
              disabled={stepIndex === last}
              onClick={() => onStep(stepIndex === null ? 0 : stepIndex + 1)}
            >
              ›
            </button>
          </div>
        )}
      </div>

      {steps.length > 0 && (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">{t('step')}</th>
                <th scope="col">x</th>
                <th scope="col">f(x)</th>
              </tr>
            </thead>
            <tbody>
              {steps.map((s, i) => (
                <tr key={i} className={i === stepIndex ? 'is-active' : undefined} onClick={() => onStep(i === stepIndex ? null : i)}>
                  <td>
                    <button
                      type="button"
                      aria-pressed={i === stepIndex}
                      aria-label={t('showStep', { n: i + 1 })}
                      onClick={(e) => {
                        e.stopPropagation()
                        onStep(i === stepIndex ? null : i)
                      }}
                    >
                      {i + 1}
                    </button>
                  </td>
                  <td>{Math.abs(s.x) < 1e7 ? s.x.toFixed(6).replace('-', '−') : formatNumber(s.x)}</td>
                  <td>{formatResidual(s.fx)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

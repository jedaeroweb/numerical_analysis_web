import { useI18n } from '../i18n/index.ts'
import { formatNumber } from '../math/polynomial.ts'
import { METHODS, type Method, type Trace } from '../math/solve.ts'

type Props = {
  method: Method
  starts: Record<Method, number[]>
  traces: Record<Method, Trace>
  onMethod: (method: Method) => void
}

/** 네 방법의 단계 수를 나란히 보여 준다. */
export function Compare({ method, starts, traces, onMethod }: Props) {
  const { t } = useI18n()
  const reachedSteps = METHODS.filter((m) => traces[m].root !== null).map((m) => traces[m].steps.length)
  const most = Math.max(1, ...reachedSteps)

  return (
    <section className="panel compare" aria-labelledby="compare-title">
      <h2 id="compare-title">{t('compare')}</h2>
      <p className="compare-note">{t('compareNote')}</p>
      <table>
        <thead>
          <tr>
            <th scope="col">
              {t('method')} / {t('startValues')}
            </th>
            <th scope="col">{t('stepCount')}</th>
            <th scope="col">{t('reachedValue')}</th>
          </tr>
        </thead>
        <tbody>
          {METHODS.map((m) => {
            const { root, steps } = traces[m]
            return (
              <tr key={m} className={m === method ? 'is-active' : undefined} onClick={() => onMethod(m)}>
                <th scope="row">
                  <button type="button" aria-pressed={m === method}>
                    {t(m)}
                  </button>
                  <span className="compare-start">{starts[m].map((v) => formatNumber(v, 4)).join(', ')}</span>
                </th>
                <td className="compare-steps-cell">
                  {root !== null && (
                    <span className="compare-steps">
                      <span className="compare-count">{steps.length}</span>
                      <span className="compare-track" aria-hidden="true">
                        <span className="compare-bar" style={{ width: `${(steps.length / most) * 100}%` }} />
                      </span>
                    </span>
                  )}
                </td>
                <td className="compare-root">{root !== null ? formatNumber(root) : t('notReached')}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

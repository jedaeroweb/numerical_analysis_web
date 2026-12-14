import { toTerms, type Poly } from '../math/polynomial.ts'

export function Polynomial({ poly }: { poly: Poly }) {
  return (
    <span className="math">
      {toTerms(poly).map((t, i) => (
        <span key={t.power} className="term">
          {t.sign && (i ? ` ${t.sign} ` : t.sign)}
          {t.coefficient}
          {t.power > 0 && <var>x</var>}
          {t.power > 1 && <sup>{t.power}</sup>}
        </span>
      ))}
    </span>
  )
}

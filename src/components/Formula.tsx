import type { ReactNode } from 'react'
import type { Method } from '../math/solve.ts'

const X = ({ n }: { n: ReactNode }) => (
  <span className="nowrap">
    <var>x</var>
    <sub>{n}</sub>
  </span>
)
const F = ({ of }: { of: ReactNode }) => (
  <span className="nowrap">
    <var>f</var>({of})
  </span>
)
/** 가로줄은 CSS로 긋고, 화면 낭독기와 검색엔진에는 "/"로 읽힌다. */
const Fraction = ({ top, bottom }: { top: ReactNode; bottom: ReactNode }) => (
  <span className="fraction">
    <span>{top}</span>
    <span className="visually-hidden"> / </span>
    <span>{bottom}</span>
  </span>
)

const n = <var>n</var>
const a = <var>a</var>
const b = <var>b</var>
const current = <X n={n} />
const next = <X n={<>{n}+1</>} />
const previous = <X n={<>{n}−1</>} />

const FORMULAS: Record<Method, ReactNode> = {
  newton: (
    <>
      {next} = {current} −{' '}
      <Fraction
        top={<F of={current} />}
        bottom={
          <>
            <var>f</var>′({current})
          </>
        }
      />
    </>
  ),
  secant: (
    <>
      {next} = {current} −{' '}
      <Fraction
        top={
          <>
            <F of={current} /> ({current} − {previous})
          </>
        }
        bottom={
          <>
            <F of={current} /> − <F of={previous} />
          </>
        }
      />
    </>
  ),
  bisection: (
    <>
      <var>x</var> ={' '}
      <Fraction
        top={
          <>
            {a} + {b}
          </>
        }
        bottom="2"
      />
    </>
  ),
  falsePosition: (
    <>
      <var>x</var> ={' '}
      <Fraction
        top={
          <>
            {a} <F of={b} /> − {b} <F of={a} />
          </>
        }
        bottom={
          <>
            <F of={b} /> − <F of={a} />
          </>
        }
      />
    </>
  ),
}

export function Formula({ method }: { method: Method }) {
  return <p className="formula math">{FORMULAS[method]}</p>
}

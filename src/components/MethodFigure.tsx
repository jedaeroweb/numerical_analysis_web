import type { ReactNode } from 'react'
import { derivative, evaluate, type Poly } from '../math/polynomial.ts'
import { realRoots, solve, type Method } from '../math/solve.ts'

const W = 520
const H = 340

type Scale = { sx: (x: number) => number; sy: (y: number) => number; x0: number; x1: number; bottom: number }

function scale(x0: number, x1: number, y0: number, y1: number): Scale {
  return {
    x0,
    x1,
    bottom: y0,
    sx: (x) => ((x - x0) / (x1 - x0)) * W,
    sy: (y) => ((y1 - y) / (y1 - y0)) * H,
  }
}

function Frame({ poly, s, label, behind, children }: { poly: Poly; s: Scale; label: string; behind?: ReactNode; children: ReactNode }) {
  const path = Array.from({ length: 131 }, (_, i) => {
    const x = s.x0 + ((s.x1 - s.x0) * i) / 130
    return `${i ? 'L' : 'M'}${s.sx(x).toFixed(1)} ${s.sy(evaluate(poly, x)).toFixed(1)}`
  }).join('')
  return (
    <svg className="method-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {behind}
      <line className="axis" x1={0} x2={W} y1={s.sy(0)} y2={s.sy(0)} />
      <path className="curve" d={path} />
      {children}
      {realRoots(poly).map((r) => (
        <circle key={r.x} className="root-dot" cx={s.sx(r.x)} cy={s.sy(0)} r={6} />
      ))}
    </svg>
  )
}

/** x₀ 같은 이름표. 아래 첨자는 조금 내려 쓴다. */
function Name({ x, y, name, sub }: { x: number; y: number; name: string; sub?: string }) {
  return (
    <text className="figure-name" x={x} y={y} textAnchor="middle">
      {name}
      {sub && (
        <tspan className="figure-sub" dy={5}>
          {sub}
        </tspan>
      )}
    </text>
  )
}

/** 축에서 그래프까지 올린 점선과 그래프 위의 점 */
function Point({ s, x, y }: { s: Scale; x: number; y: number }) {
  return (
    <>
      <line className="trace thin" x1={s.sx(x)} x2={s.sx(x)} y1={s.sy(0)} y2={s.sy(y)} />
      <circle className="trace-dot" cx={s.sx(x)} cy={s.sy(y)} r={5.5} />
    </>
  )
}

function Segment({ s, from, to }: { s: Scale; from: [number, number]; to: [number, number] }) {
  return <line className="trace" x1={s.sx(from[0])} y1={s.sy(from[1])} x2={s.sx(to[0])} y2={s.sy(to[1])} />
}

const Crossing = ({ s, x }: { s: Scale; x: number }) => <circle className="trace-next" cx={s.sx(x)} cy={s.sy(0)} r={5.5} />

// 네 방법은 같은 함수 f(x) = x²/2 − 2 (해 x = 2)로 그려 서로 비교할 수 있게 한다.
const PARABOLA: Poly = [-2, 0, 0.5]
const BRACKET = [0.6, 4.6]

function Newton({ label }: { label: string }) {
  const s = scale(0.2, 5, -2.8, 10)
  const steps = solve('newton', PARABOLA, [4.5]).steps.slice(0, 2)
  const names = [4.5, ...steps.map((step) => ('next' in step ? step.next : step.x))]
  return (
    <Frame poly={PARABOLA} s={s} label={label}>
      {steps.map((step) =>
        step.kind === 'newton' ? (
          <g key={step.x}>
            <Segment s={s} from={[step.x, step.fx]} to={[step.next, 0]} />
            <Point s={s} x={step.x} y={step.fx} />
          </g>
        ) : null,
      )}
      {names.slice(1).map((x) => (
        <Crossing key={x} s={s} x={x} />
      ))}
      {names.map((x, i) => (
        <Name key={x} x={s.sx(x) + (i === 2 ? 8 : 0)} y={s.sy(0) + 28} name="x" sub={String(i)} />
      ))}
    </Frame>
  )
}

function Secant({ label }: { label: string }) {
  const s = scale(0.2, 5, -2.8, 10)
  const step = solve('secant', PARABOLA, [4.6, 3.6]).steps[0]
  if (step.kind !== 'secant') return null
  return (
    <Frame poly={PARABOLA} s={s} label={label}>
      <Segment s={s} from={[step.a, step.fa]} to={[step.next, 0]} />
      <Point s={s} x={step.a} y={step.fa} />
      <Point s={s} x={step.x} y={step.fx} />
      <Crossing s={s} x={step.next} />
      {[step.a, step.x, step.next].map((x, i) => (
        <Name key={x} x={s.sx(x)} y={s.sy(0) + 28} name="x" sub={String(i)} />
      ))}
    </Frame>
  )
}

/** 해가 든 구간이 줄어드는 모습을 축 아래의 막대로 보여 준다. */
function Bracketing({ kind, label }: { kind: 'bisection' | 'falsePosition'; label: string }) {
  const s = scale(0.2, 5, -6, 10)
  const steps = solve(kind, PARABOLA, BRACKET).steps.slice(0, 4)
  const first = steps[0]
  if (!('b' in first)) return null
  const barY = (i: number) => s.sy(0) + 62 + i * 17
  return (
    <Frame poly={PARABOLA} s={s} label={label}>
      {kind === 'falsePosition' && <Segment s={s} from={[first.a, first.fa]} to={[first.b, first.fb]} />}
      <Point s={s} x={first.a} y={first.fa} />
      <Point s={s} x={first.b} y={first.fb} />
      {kind === 'bisection' && <Point s={s} x={first.x} y={first.fx} />}
      <Crossing s={s} x={first.x} />
      <Name x={s.sx(first.a)} y={s.sy(0) - 12} name="a" />
      <Name x={s.sx(first.b)} y={s.sy(0) + 24} name="b" />
      <Name x={s.sx(first.x)} y={s.sy(0) + (kind === 'bisection' ? 24 : -12)} name="x" />
      {steps.map((step, i) =>
        'b' in step ? (
          <line
            key={step.x}
            className="figure-interval"
            x1={s.sx(step.a)}
            x2={s.sx(step.b)}
            y1={barY(i)}
            y2={barY(i)}
            style={{ opacity: 1 - i * 0.2 }}
          />
        ) : null,
      )}
    </Frame>
  )
}

/** 극점으로 나눈 구간마다 해가 많아야 하나 */
function Intervals({ label }: { label: string }) {
  const poly: Poly = [4, 0, -5, 0, 1]
  const s = scale(-2.55, 2.55, -3.6, 7)
  const critical = realRoots(derivative(poly)).map((r) => r.x)
  const edges = [s.x0, ...critical, s.x1]
  return (
    <Frame
      poly={poly}
      s={s}
      label={label}
      behind={
        <>
          {edges.slice(1).map((end, i) =>
            i % 2 === 0 ? (
              <rect key={end} className="bracket" x={s.sx(edges[i])} width={s.sx(end) - s.sx(edges[i])} y={0} height={H} />
            ) : null,
          )}
          {critical.map((x) => (
            <line key={x} className="trace thin" x1={s.sx(x)} x2={s.sx(x)} y1={0} y2={H} />
          ))}
        </>
      }
    >
      {critical.map((x) => (
        <circle key={x} className="trace-dot" cx={s.sx(x)} cy={s.sy(evaluate(poly, x))} r={5.5} />
      ))}
      <text className="figure-name" x={s.sx(0) + 12} y={26}>
        f′(x) = 0
      </text>
    </Frame>
  )
}

/** x² = 2를 1에서 시작해 풀 때, 맞는 자릿수가 늘어나는 모습 */
export function ApproximationFigure({ label }: { label: string }) {
  const steps = solve('newton', [-2, 0, 1], [1]).steps.slice(0, 5)
  const exact = Math.SQRT2.toFixed(7)
  return (
    <svg className="method-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {steps.map(({ x }, i) => {
        const value = x.toFixed(7)
        let correct = 0
        while (correct < value.length && value[correct] === exact[correct]) correct++
        const y = 66 + i * 56
        return (
          <g key={x}>
            <Name x={130} y={y} name="x" sub={String(i)} />
            <text className="figure-number" x={186} y={y}>
              <tspan className="is-correct">{value.slice(0, correct)}</tspan>
              {value.slice(correct)}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function MethodFigure({ method, label }: { method?: Method; label: string }) {
  switch (method) {
    case undefined:
      return <Intervals label={label} />
    case 'newton':
      return <Newton label={label} />
    case 'secant':
      return <Secant label={label} />
    case 'bisection':
    case 'falsePosition':
      return <Bracketing kind={method} label={label} />
  }
}

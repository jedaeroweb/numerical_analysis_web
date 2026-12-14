import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useI18n } from '../i18n/index.ts'
import { derivative, evaluate, formatNumber, type Poly } from '../math/polynomial.ts'
import type { Root, Step } from '../math/solve.ts'
import { MathText } from './MathText.tsx'
import { ticks, zoomView, type View } from './view.ts'

const LEFT = 52
const RIGHT = 16
const TOP = 16
const BOTTOM = 30

type Props = {
  poly: Poly
  roots: Root[]
  activeRoot: number
  step: Step | null
  view: View
  isFitted: boolean
  stale: boolean
  hint: string
  /** 클릭으로 시작값을 고를 수 있을 때만 전달한다. */
  onPick?: (x: number) => void
  onSelectRoot: (index: number) => void
  onViewChange: (view: View | null) => void
}

export function Graph({ poly, roots, activeRoot, step, view, isFitted, stale, hint, onPick, onSelectRoot, onViewChange }: Props) {
  const { t } = useI18n()
  const frameRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; view: View; moved: boolean } | null>(null)
  const [size, setSize] = useState({ width: 720, height: 480 })
  const [hoverX, setHoverX] = useState<number | null>(null)
  const [dragging, setDragging] = useState(false)

  const plotW = Math.max(50, size.width - LEFT - RIGHT)
  const plotH = Math.max(50, size.height - TOP - BOTTOM)
  const sx = (x: number) => LEFT + ((x - view.x0) / (view.x1 - view.x0)) * plotW
  const sy = (y: number) => TOP + ((view.y1 - y) / (view.y1 - view.y0)) * plotH
  const toX = (px: number) => view.x0 + ((px - LEFT) / plotW) * (view.x1 - view.x0)
  const toY = (py: number) => view.y1 - ((py - TOP) / plotH) * (view.y1 - view.y0)
  const limit = (py: number) => Math.max(-20 * size.height, Math.min(20 * size.height, py))
  const pixel = (view.x1 - view.x0) / plotW

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (width && height) setSize({ width, height })
    })
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  // 페이지 스크롤을 막지 않도록 Ctrl+휠(트랙패드 핀치)일 때만 확대한다.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      const box = frame.getBoundingClientRect()
      onViewChange(zoomView(view, Math.exp(e.deltaY * 0.004), toX(e.clientX - box.left), toY(e.clientY - box.top)))
    }
    frame.addEventListener('wheel', onWheel, { passive: false })
    return () => frame.removeEventListener('wheel', onWheel)
  })

  /** 화면 1픽셀보다 세밀하지 않은 깔끔한 값으로 맞춘다. */
  const roundToPixel = (x: number) => Number(x.toFixed(Math.min(12, Math.max(0, Math.ceil(-Math.log10(pixel))))))

  const local = (e: PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect()
    return { x: e.clientX - box.left, y: e.clientY - box.top }
  }

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const p = local(e)
    const d = drag.current
    if (d && (d.moved || Math.hypot(p.x - d.x, p.y - d.y) > 4)) {
      if (!d.moved) {
        d.moved = true
        setDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      const dx = ((p.x - d.x) / plotW) * (d.view.x1 - d.view.x0)
      const dy = ((p.y - d.y) / plotH) * (d.view.y1 - d.view.y0)
      onViewChange({ x0: d.view.x0 - dx, x1: d.view.x1 - dx, y0: d.view.y0 + dy, y1: d.view.y1 + dy })
      setHoverX(null)
      return
    }
    setHoverX(p.x >= LEFT && p.x <= LEFT + plotW ? toX(p.x) : null)
  }

  const endDrag = () => {
    drag.current = null
    setDragging(false)
  }

  const onPointerUp = (e: PointerEvent<SVGSVGElement>) => {
    const d = drag.current
    endDrag()
    if (!d || d.moved) return
    const p = local(e)
    if (p.x < LEFT || p.x > LEFT + plotW) return
    const near = roots
      .map((r, i) => ({ i, distance: Math.hypot(sx(r.x) - p.x, sy(0) - p.y) }))
      .sort((a, b) => a.distance - b.distance)[0]
    if (near && near.distance < 14) onSelectRoot(near.i)
    else onPick?.(roundToPixel(toX(p.x)))
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const current = hoverX ?? (view.x0 + view.x1) / 2
    const jump = pixel * (e.shiftKey ? 40 : 8)
    if (e.key === 'ArrowLeft') setHoverX(Math.max(view.x0, current - jump))
    else if (e.key === 'ArrowRight') setHoverX(Math.min(view.x1, current + jump))
    else if (e.key === 'Enter' && hoverX !== null) onPick?.(roundToPixel(hoverX))
    else if (e.key === '+' || e.key === '=') onViewChange(zoomView(view, 0.7))
    else if (e.key === '-') onViewChange(zoomView(view, 1 / 0.7))
    else return
    e.preventDefault()
  }

  const count = Math.ceil(plotW / 2)
  const curve = Array.from({ length: count + 1 }, (_, i) => {
    const px = LEFT + (plotW * i) / count
    return `${i ? 'L' : 'M'}${px.toFixed(2)} ${limit(sy(evaluate(poly, toX(px)))).toFixed(2)}`
  }).join('')

  const xTicks = ticks(view.x0, view.x1, plotW / 64)
  const yTicks = ticks(view.y0, view.y1, plotH / 56)
  const axisY = sy(0)
  const axisX = sx(0)

  // 가까운 해의 이름표는 축 위아래로 나누고, 그래도 겹치면 생략한다(목록과 툴팁에 값이 있다).
  // 곡선이 지나가는 반대쪽으로 조금 밀어 글자가 선과 겹치지 않게 한다.
  const laneEnd = [-Infinity, -Infinity]
  const slopeAt = derivative(poly)
  const labels = roots.flatMap((r, i) => {
    const x = sx(r.x)
    if (x < LEFT || x > LEFT + plotW) return []
    const text = formatNumber(r.x, 3)
    const half = text.length * 4.5 + 4
    const side = r.multiplicity % 2 === 0 ? 0 : -Math.sign(evaluate(slopeAt, r.x))
    const centers = [side, -side].map((s) =>
      Math.max(LEFT + half, Math.min(LEFT + plotW - half, x + s * (half + 4))),
    )
    const lane = laneEnd.findIndex((end, k) => centers[k] - half > end)
    if (lane < 0) return []
    const cx = centers[lane]
    laneEnd[lane] = cx + half
    return [{ i, text, x: cx, y: axisY + (lane === 0 ? -14 : 25) }]
  })

  const hover = hoverX !== null && hoverX >= view.x0 && hoverX <= view.x1 ? hoverX : null
  const hoverY = hover === null ? 0 : evaluate(poly, hover)
  const hoverPx = hover === null ? 0 : sx(hover)

  return (
    <div className={`graph${stale ? ' is-stale' : ''}`}>
      <div ref={frameRef} className="graph-frame">
        <svg
          viewBox={`0 0 ${size.width} ${size.height}`}
          tabIndex={0}
          role="application"
          aria-label={t('graphLabel', { n: roots.length })}
          className={dragging ? 'is-dragging' : onPick ? 'is-pickable' : undefined}
          onPointerDown={(e) => {
            if (e.button === 0) drag.current = { ...local(e), view, moved: false }
          }}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={endDrag}
          onPointerLeave={() => {
            setHoverX(null)
            if (!dragging) endDrag()
          }}
          onKeyDown={onKeyDown}
          onBlur={() => setHoverX(null)}
        >
          <defs>
            <clipPath id="plot">
              <rect x={LEFT} y={TOP} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          {xTicks.map((tick) => (
            <g key={tick.value}>
              <line className="grid" x1={sx(tick.value)} x2={sx(tick.value)} y1={TOP} y2={TOP + plotH} />
              <text className="tick" x={sx(tick.value)} y={TOP + plotH + 20} textAnchor="middle">{tick.label}</text>
            </g>
          ))}
          {yTicks.map((tick) => (
            <g key={tick.value}>
              <line className="grid" x1={LEFT} x2={LEFT + plotW} y1={sy(tick.value)} y2={sy(tick.value)} />
              <text className="tick" x={LEFT - 8} y={sy(tick.value) + 4} textAnchor="end">{tick.label}</text>
            </g>
          ))}

          <g clipPath="url(#plot)">
            <line className="axis" x1={LEFT} x2={LEFT + plotW} y1={axisY} y2={axisY} />
            <line className="axis" x1={axisX} x2={axisX} y1={TOP} y2={TOP + plotH} />

            {step && 'b' in step && (
              <>
                <rect
                  className="bracket"
                  x={limit(sx(step.a))}
                  width={Math.max(1, limit(sx(step.b)) - limit(sx(step.a)))}
                  y={TOP}
                  height={plotH}
                />
                {step.kind === 'bisection' && (
                  <line className="trace thin" x1={sx(step.x)} x2={sx(step.x)} y1={TOP} y2={TOP + plotH} />
                )}
              </>
            )}

            <path className="curve" d={curve} />

            {step && <StepMarks step={step} view={view} sx={sx} sy={sy} />}

            {hover !== null && (
              <>
                <line className="crosshair" x1={hoverPx} x2={hoverPx} y1={TOP} y2={TOP + plotH} />
                <circle className="curve-dot" cx={hoverPx} cy={limit(sy(hoverY))} r={4} />
              </>
            )}

            {roots.map((r, i) => (
              <g key={r.x}>
                {i === activeRoot && <circle className="root-halo" cx={sx(r.x)} cy={axisY} r={12} />}
                <circle className="root-dot" cx={sx(r.x)} cy={axisY} r={6} />
              </g>
            ))}
            {labels.map((l) => (
              <text key={l.i} className="root-label" x={l.x} y={l.y} textAnchor="middle">{l.text}</text>
            ))}
          </g>
        </svg>

        {hover !== null && (
          <div
            className="tooltip"
            style={{
              top: TOP + 8,
              left: hoverPx,
              transform: hoverPx > size.width / 2 ? 'translateX(calc(-100% - 12px))' : 'translateX(12px)',
            }}
          >
            <span>x</span>
            <b>{formatNumber(hover, 3)}</b>
            <span>f(x)</span>
            <b>{formatNumber(hoverY, 3)}</b>
          </div>
        )}
      </div>

      <div className="graph-footer">
        <p>
          <MathText text={hint} />
        </p>
        <div className="zoom" role="group" aria-label={t('viewControls')}>
          <button type="button" aria-label={t('zoomOut')} onClick={() => onViewChange(zoomView(view, 1 / 0.7))}>−</button>
          <button type="button" aria-label={t('zoomIn')} onClick={() => onViewChange(zoomView(view, 0.7))}>+</button>
          <button type="button" disabled={isFitted} onClick={() => onViewChange(null)}>{t('fitAll')}</button>
        </div>
      </div>
    </div>
  )
}

type StepMarksProps = {
  step: Step
  view: View
  sx: (x: number) => number
  sy: (y: number) => number
}

/** 한 단계의 그림: 계산에 쓴 점과, 다음 값을 정하는 직선(접선·할선·양 끝을 이은 선). */
function StepMarks({ step, view, sx, sy }: StepMarksProps) {
  const axisY = sy(0)
  const far = (py: number) => Math.max(-9999, Math.min(9999, py))

  // 보이는 영역 안에서만 그려 좌표가 지나치게 커지지 않게 한다.
  const line = (x: number, y: number, slope: number) => {
    const atY = (v: number) => x + (v - y) / slope
    const [u, v] = [atY(view.y0), atY(view.y1)]
    const from = Math.max(view.x0, Math.min(u, v))
    const to = Math.min(view.x1, Math.max(u, v))
    if (!(from < to)) return null
    return <line className="trace" x1={sx(from)} x2={sx(to)} y1={sy(y + slope * (from - x))} y2={sy(y + slope * (to - x))} />
  }
  const point = (x: number, y: number) => (
    <>
      <line className="trace thin" x1={sx(x)} x2={sx(x)} y1={axisY} y2={far(sy(y))} />
      <circle className="trace-dot" cx={sx(x)} cy={far(sy(y))} r={5} />
    </>
  )
  const crossing = (x: number) => <circle className="trace-next" cx={sx(x)} cy={axisY} r={5} />

  switch (step.kind) {
    case 'newton':
      return (
        <>
          {step.next !== step.x && line(step.x, step.fx, step.fx / (step.x - step.next))}
          {point(step.x, step.fx)}
          {crossing(step.next)}
        </>
      )
    case 'secant':
      return (
        <>
          {step.x !== step.a && line(step.x, step.fx, (step.fx - step.fa) / (step.x - step.a))}
          {point(step.a, step.fa)}
          {point(step.x, step.fx)}
          {crossing(step.next)}
        </>
      )
    case 'bisection':
      return point(step.x, step.fx)
    case 'falsePosition':
      return (
        <>
          {line(step.a, step.fa, (step.fb - step.fa) / (step.b - step.a))}
          {point(step.a, step.fa)}
          {point(step.b, step.fb)}
          {crossing(step.x)}
        </>
      )
  }
}

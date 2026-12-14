import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/index.ts'
import { clearEquations, removeEquation } from '../useEquationHistory.ts'

type Props = {
  open: boolean
  history: string[]
  onChoose: (equation: string) => void
  onClose: () => void
}

const CloseIcon = ({ size }: { size: number }) => (
  <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true">
    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
)

/** 최근 입력 전체를 보여 주고 고르거나 지우는 창 */
export function HistoryDialog({ open, history, onChoose, onClose }: Props) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="history-dialog"
      aria-labelledby="history-dialog-title"
      // Esc로 닫을 때도 상태를 맞춘다.
      onClose={onClose}
      // 바깥 어두운 부분을 누르면 닫는다.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="history-dialog-body">
        <header className="history-dialog-header">
          <h2 id="history-dialog-title">{t('recent')}</h2>
          <button type="button" className="field-button" aria-label={t('close')} onClick={onClose}>
            <CloseIcon size={16} />
          </button>
        </header>
        <ul className="history-dialog-list">
          {history.map((h) => (
            <li key={h} className="history-dialog-item">
              <button type="button" className="history-dialog-choose math" onClick={() => onChoose(h)}>
                {h}
              </button>
              <button
                type="button"
                className="history-remove"
                aria-label={t('removeHistory', { equation: h })}
                onClick={() => {
                  removeEquation(h)
                  // 마지막 기록을 지우면 더 보여 줄 것이 없으므로 닫는다.
                  if (history.length === 1) onClose()
                }}
              >
                <CloseIcon size={14} />
              </button>
            </li>
          ))}
        </ul>
        <footer className="history-dialog-footer">
          <button
            type="button"
            className="history-clear"
            onClick={() => {
              clearEquations()
              onClose()
            }}
          >
            {t('clearHistory')}
          </button>
        </footer>
      </div>
    </dialog>
  )
}

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useI18n } from '../i18n/index.ts'
import { externalBrowserUrl, isInAppBrowser } from '../inAppBrowser.ts'

const DISMISSED_KEY = 'inAppBrowserDismissed'

function shouldShow() {
  if (!isInAppBrowser(navigator.userAgent)) return false
  try {
    return sessionStorage.getItem(DISMISSED_KEY) === null
  } catch {
    return true
  }
}

const subscribe = () => () => {}

/** 카카오톡 같은 앱 안에서 열면 기본 브라우저로 열도록 안내하는 전체 화면 */
export function InAppBrowserDialog() {
  // 미리 만든 HTML에는 넣지 않고 브라우저에서만 판단한다.
  const show = useSyncExternalStore(subscribe, shouldShow, () => false)
  const [dismissed, setDismissed] = useState(false)
  if (!show || dismissed) return null

  return (
    <OpenDialog
      onClose={() => {
        setDismissed(true)
        try {
          sessionStorage.setItem(DISMISSED_KEY, '1')
        } catch {
          // 저장하지 못해도 새로고침 전까지는 다시 뜨지 않는다.
        }
      }}
    />
  )
}

function OpenDialog({ onClose }: { onClose: () => void }) {
  const { t } = useI18n()
  const ref = useRef<HTMLDialogElement>(null)
  const addressRef = useRef<HTMLInputElement>(null)
  const [copied, setCopied] = useState(false)
  const externalUrl = externalBrowserUrl(location.href, navigator.userAgent)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopied(true)
    } catch {
      // 클립보드 API를 막은 앱에서는 예전 방식으로 복사한다. 그것도 안 되면 주소가 선택된 채로 남는다.
      addressRef.current?.focus()
      addressRef.current?.setSelectionRange(0, location.href.length)
      setCopied(document.execCommand('copy'))
    }
  }

  return (
    <dialog ref={ref} className="in-app-dialog" aria-labelledby="in-app-dialog-title" onClose={onClose}>
      <div className="in-app-dialog-body">
        <h2 id="in-app-dialog-title">{t('inApp.title')}</h2>
        <p>{t('inApp.description')}</p>
        {externalUrl && (
          <a className="in-app-open" href={externalUrl}>
            {t('inApp.open')}
          </a>
        )}
        <p className="in-app-help">{t('inApp.help')}</p>
        <div className="in-app-address">
          <input ref={addressRef} readOnly value={location.href} aria-label={t('inApp.address')} />
          <button type="button" onClick={copy}>
            <span aria-live="polite">{t(copied ? 'inApp.copied' : 'inApp.copy')}</span>
          </button>
        </div>
        <button type="button" className="in-app-continue" onClick={onClose}>
          {t('inApp.continue')}
        </button>
      </div>
    </dialog>
  )
}

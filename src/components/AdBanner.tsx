import { useEffect } from 'react'
import { ADSENSE_CLIENT } from '../adsense.ts'
import { useI18n } from '../i18n/index.ts'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

// Vite가 빌드할 때 실제 값으로 바꿔 넣는다.
declare const process: { env: { NODE_ENV?: string } }

export function AdBanner() {
  const { locale, page } = useI18n()
  // 한번 채운 광고 자리는 다시 쓸 수 없어, 페이지를 옮기면 key를 바꿔 새로 만든다.
  return <AdSlot key={`${locale}/${page}`} />
}

function AdSlot() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    try {
      // 광고 스크립트가 아직 오지 않았으면 배열에 쌓였다가 나중에 처리된다.
      ;(window.adsbygoogle ??= []).push({})
    } catch (e) {
      console.debug('Adsense not ready', e)
    }
  }, [])

  if (process.env.NODE_ENV !== 'production') {
    return <div className="ad-banner ad-placeholder">Adsense</div>
  }

  return (
    <div className="ad-banner">
      <ins
        className="adsbygoogle"
        style={{ display: 'block', height: '280px' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot="8412654331"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}

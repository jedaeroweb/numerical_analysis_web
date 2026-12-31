/**
 * 다른 앱 안에서 열린 브라우저의 User-Agent.
 * 웹뷰 전체(Android의 "; wv)")를 막으면 이 사이트를 띄우는 우리 앱까지 막히므로 앱 이름으로만 찾는다.
 */
const IN_APP_BROWSERS =
  /KAKAOTALK|KAKAOSTORY|NAVER\(inapp|DaumApps|\bBAND\/|everytimeApp|\bLine\/|Instagram|Barcelona|FBAN|FBAV|FB_IAB|Twitter for|TwitterAndroid|MicroMessenger|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Pinterest\/(?:iOS|Android)/i

export const isInAppBrowser = (userAgent: string) => IN_APP_BROWSERS.test(userAgent)

/** 지금 앱을 벗어나 외부 브라우저로 여는 주소. 여는 방법이 없는 환경이면 null */
export function externalBrowserUrl(href: string, userAgent: string): string | null {
  if (/KAKAOTALK/i.test(userAgent)) return `kakaotalk://web/openExternal?url=${encodeURIComponent(href)}`

  const url = new URL(href)
  if (/\bLine\//i.test(userAgent)) {
    url.searchParams.set('openExternalBrowser', '1')
    return url.href
  }

  const scheme = url.protocol.slice(0, -1)
  if (/Android/i.test(userAgent)) {
    // 패키지를 정하지 않아야 기본 브라우저로 열린다. intent 주소는 #을 구분자로 써서 해시는 넣을 수 없다.
    return (
      `intent://${url.host}${url.pathname}${url.search}#Intent;scheme=${scheme};` +
      'action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end'
    )
  }
  // iOS에는 기본 브라우저를 여는 주소가 없어 Safari로 연다. 막아 둔 앱에서는 화면의 안내를 따라야 한다.
  if (/iPhone|iPad|iPod/i.test(userAgent)) return `x-safari-${url.href}`
  return null
}

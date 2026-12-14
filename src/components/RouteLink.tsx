import type { AnchorHTMLAttributes } from 'react'
import { useI18n } from '../i18n/index.ts'
import { routePath, type Route } from '../i18n/paths.ts'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: Route }

/** 검색엔진이 따라갈 수 있는 실제 링크이면서, 누르면 새로고침 없이 옮겨 간다. */
export function RouteLink({ to, onClick, ...rest }: Props) {
  const { navigate } = useI18n()
  return (
    <a
      {...rest}
      href={routePath(to)}
      onClick={(e) => {
        // 새 탭으로 여는 클릭은 브라우저에 맡긴다.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        navigate(to)
        onClick?.(e)
      }}
    />
  )
}

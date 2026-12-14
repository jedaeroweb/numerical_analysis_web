import { StrictMode } from 'react'
import App from './App.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import type { Route } from './i18n/paths.ts'

export function Root({ route }: { route: Route }) {
  return (
    <StrictMode>
      <I18nProvider initialRoute={route}>
        <App />
      </I18nProvider>
    </StrictMode>
  )
}

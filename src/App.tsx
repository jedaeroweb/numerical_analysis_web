import { useState } from 'react'
import './App.css'
import { About } from './components/About.tsx'
import { AdBanner } from './components/AdBanner.tsx'
import { Faq } from './components/Faq.tsx'
import { Footer } from './components/Footer.tsx'
import { Header } from './components/Header.tsx'
import { InAppBrowserDialog } from './components/InAppBrowserDialog.tsx'
import { Methods } from './components/Methods.tsx'
import { Privacy } from './components/Privacy.tsx'
import { Solver } from './components/Solver.tsx'
import { useI18n } from './i18n/index.ts'

function App() {
  const { page } = useI18n()
  const [solverOpened, setSolverOpened] = useState(page === 'home')
  if (page === 'home' && !solverOpened) setSolverOpened(true)

  return (
    <>
      <Header />
      <main>
        {/* 다른 페이지는 제목과 본문 사이에 광고가 있다. */}
        {page === 'home' && <AdBanner />}
        {/* 다른 메뉴를 보고 돌아와도 입력한 식이 남도록 한번 연 풀이 화면은 숨겨만 둔다. */}
        {solverOpened && (
          <div hidden={page !== 'home'}>
            <Solver />
          </div>
        )}
        {page === 'home' && <About />}
        {page === 'methods' && <Methods />}
        {page === 'faq' && <Faq />}
        {page === 'privacy' && <Privacy />}
      </main>
      <Footer />
      <InAppBrowserDialog />
    </>
  )
}

export default App

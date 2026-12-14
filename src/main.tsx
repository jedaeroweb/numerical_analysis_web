import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { parsePath } from './i18n/paths.ts'
import { Root } from './Root.tsx'

const container = document.getElementById('root')!
const app = <Root route={parsePath(location.pathname)} />

// 배포용 빌드에는 미리 만든 HTML이 들어 있고, 개발 서버에서는 비어 있다.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)

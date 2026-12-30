import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/rethink-sans/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import './index.css'
import App from './App.jsx'
import { hire } from './data/site.js'

const root = document.getElementById('root')
// The build saves the hiring page as plain HTML, so only "npm run dev" has to draw it here.
const Page =
  import.meta.env.DEV && location.pathname.startsWith(hire.path) ? (await import('./Hire.jsx')).default : App
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

// The built page already holds its HTML (see scripts/prerender.js). While developing it is empty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

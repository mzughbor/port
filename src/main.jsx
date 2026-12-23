import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const routePath = window.location.pathname.slice(import.meta.env.BASE_URL.length).replace(/\/$/, '')
const projectSlug = routePath.match(/^projects\/([^/]+)$/)?.[1]
const aboutPage = routePath === 'about'
const app = (
  <StrictMode>
    <App projectSlug={projectSlug} aboutPage={aboutPage} />
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

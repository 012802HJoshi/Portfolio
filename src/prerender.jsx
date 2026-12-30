import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.jsx'
import Hire from './Hire.jsx'

export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )

export const renderHire = () => renderToStaticMarkup(<Hire />)

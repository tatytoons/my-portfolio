import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import PortfolioPage from './PortfolioPage.jsx'
import ResumePage from './ResumePage.jsx'
import './styles.css'

const pathname = window.location.pathname

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {pathname.endsWith('/portfolio.html')
      ? <PortfolioPage />
      : pathname.endsWith('/resume.html')
        ? <ResumePage />
        : <App />}
  </React.StrictMode>
)

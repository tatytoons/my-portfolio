import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import PortfolioPage from './PortfolioPage.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {window.location.pathname.endsWith('/portfolio.html') ? <PortfolioPage /> : <App />}
  </React.StrictMode>
)

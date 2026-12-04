import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import PortfolioPage from './PortfolioPage.jsx'
import ResumePage from './ResumePage.jsx'
import ResearchPage from './ResearchPage.jsx'
import CostaRicaPage from './CostaRicaPage.jsx'
import './styles.css'

const pathname = window.location.pathname

function MotionEnhancements() {
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || !('IntersectionObserver' in window)
    ) return undefined

    const revealTargets = document.querySelectorAll([
      '.site-shell > main > section',
      '.site-shell .content-panel',
      '.research-page > section',
      '.resume-page > section',
      '.resume-timeline-item',
      '.resume-detail-card',
      '.portfolio-page > section',
      '.portfolio-art-card',
      '.research-clade-card',
      '.research-photo-card',
    ].join(', '))

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.05, rootMargin: '0px 0px -36px 0px' })

    revealTargets.forEach((element) => {
      const siblingIndex = Array.from(element.parentElement.children).indexOf(element)
      element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 4) * 55}ms`)
      element.classList.add('motion-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return null
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <>
      <MotionEnhancements />
      {pathname.endsWith('/portfolio.html')
        ? <PortfolioPage />
        : pathname.endsWith('/resume.html')
          ? <ResumePage />
          : pathname.endsWith('/research.html')
            ? <ResearchPage />
            : pathname.endsWith('/costa-rica.html')
              ? <CostaRicaPage />
              : <App />}
    </>
  </React.StrictMode>
)

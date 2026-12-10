import React, { useEffect } from 'react'
import { flushSync } from 'react-dom'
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
      '.site-shell .content-panel:not(.portfolio-panel)',
      '.research-page > section:not(.research-intro)',
      '.resume-page > section:not(.resume-journey)',
      '.resume-timeline-item',
      '.resume-detail-card',
      '.portfolio-page > section:not(.portfolio-page-intro)',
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
      if (!element.matches('.resume-timeline-item')) element.classList.add('motion-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return null
}

const root = createRoot(document.getElementById('root'))

// Make the incoming page's shared elements available for the first paint.
flushSync(() => root.render(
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
))

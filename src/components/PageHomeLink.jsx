import SiteLogo from './SiteLogo.jsx'

export default function PageHomeLink({ allowResumeReturn = false, portfolioCategory }) {
  const returnToResume = allowResumeReturn && new URLSearchParams(window.location.search).get('from') === 'resume'
  let href = returnToResume ? './resume.html#journey' : './index.html'
  let label = returnToResume ? 'Back to résumé' : 'Home'

  if (portfolioCategory) {
    href = `./portfolio.html${returnToResume ? '?from=resume' : ''}#${portfolioCategory}`
    label = 'Back to portfolio'
  }

  return (
    <a className="portfolio-home-link" href={href}>
      <SiteLogo /> {label}
    </a>
  )
}

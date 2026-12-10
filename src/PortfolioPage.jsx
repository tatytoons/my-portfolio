import { useEffect, useState } from 'react'
import SiteLogo from './components/SiteLogo.jsx'
import { animationStudies, characterLoops, illustrationStudies } from './lib/portfolioWork.js'

const illustrationWork = [
  {
    title: 'The Arrow-Shaped Micrathena',
    src: 'project-one-spider.png',
    alt: 'Illustrated field guide to the arrow-shaped Micrathena spider',
    description: 'An illustrated introduction to the arrow-shaped Micrathena and its tropical forest habitat.',
  },
  {
    title: 'Original Character Illustration',
    src: 'portfolio-slides/character-design.jpg',
    alt: 'Colorful character illustration of a young woman with curly hair and a backpack, surrounded by playful flower-like shapes.',
    description: 'A character concept surrounded by bright colors, expressive shapes, and personal details.',
  },
  {
    title: 'Ink & Pattern Study',
    src: 'portfolio-slides/ink-pattern-study.jpg',
    alt: 'Black-and-white ink artwork combining organic tentacle forms, web-like curves, geometric patterns, and eye motifs.',
    description: 'An intricate ink drawing built from organic forms, repeated patterns, and bold contrast.',
  },
]

const designWork = [
  {
    title: 'Connecting YOU to the ZOO',
    src: 'connecting-you-to-the-zoo-campaign-cover.jpg',
    pdf: 'connecting-you-to-the-zoo-campaign.pdf',
    alt: 'Illustrated tri-fold campaign brochure connecting people to the zoo',
    description: 'A graphic design campaign brochure promoting care for displaced wild and exotic animals.',
  },
]

const portfolioViews = [
  { id: 'illustration', label: 'Illustration' },
  { id: 'animations', label: 'Animation' },
  { id: 'design', label: 'Design' },
]

function StillArtGallery({ artwork }) {
  return (
    <div className="portfolio-grid">
      {artwork.map((art) => (
        <article className="portfolio-art-card" key={art.src}>
          <div className="portfolio-art-image">
            <a
              className={art.pdf ? 'portfolio-pdf-preview' : 'portfolio-image-link'}
              href={`./${art.pdf ?? art.src}`}
              target="_blank"
              rel="noreferrer"
              aria-label={art.pdf ? `Open full PDF: ${art.title}` : `View full-size artwork: ${art.title}`}
            >
              <img src={`./${art.src}`} alt={art.alt} loading="lazy" />
            </a>
          </div>
          <div className="portfolio-art-copy">
            <h3>{art.title}</h3>
            {art.description && <p>{art.description}</p>}
            {art.pdf && (
              <a className="portfolio-pdf-link" href={`./${art.pdf}`} target="_blank" rel="noreferrer">
                View full campaign PDF <span aria-hidden="true">↗︎</span>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  )
}

export default function PortfolioPage() {
  const [activeView, setActiveView] = useState(() => {
    const requestedView = window.location.hash.slice(1)
    return portfolioViews.find((view) => view.id === requestedView)?.id ?? 'illustration'
  })

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.dataset.theme = savedTheme
      }
    } catch {
      // Keep the default light palette if storage is unavailable.
    }
  }, [])

  return (
    <main className="portfolio-page">
      <header className="portfolio-page-header">
        <a className="portfolio-home-link" href="./index.html"><SiteLogo /> Back to home</a>
        <span>Tatyana Toons</span>
      </header>

      <section className="portfolio-page-intro" aria-labelledby="portfolio-page-title">
        <p className="eyebrow"><span /> art, stories &amp; little discoveries</p>
        <h1 id="portfolio-page-title" className="page-transition-element" style={{ '--page-transition-name': 'portfolio-title' }}>My portfolio<span>.</span></h1>
        <div className="portfolio-view-picker" role="group" aria-label="Portfolio category">
          {portfolioViews.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeView === id}
              onClick={() => {
                setActiveView(id)
                window.history.replaceState(window.history.state, '', `#${id}`)
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {activeView === 'illustration' && (
        <div className="portfolio-gallery" id="illustration">
          <section className="portfolio-gallery-section" aria-labelledby="original-art-title">
            <h2 className="portfolio-gallery-heading" id="original-art-title">Original illustration</h2>
            <StillArtGallery artwork={illustrationWork} />
          </section>
          <section className="portfolio-gallery-section" aria-labelledby="fan-art-title">
            <h2 className="portfolio-gallery-heading" id="fan-art-title">Fan art</h2>
            <StillArtGallery artwork={illustrationStudies} />
          </section>
        </div>
      )}

      {activeView === 'animations' && (
        <div className="portfolio-gallery" id="animations">
          <section className="portfolio-gallery-section" aria-labelledby="animation-studies-title">
            <h2 className="portfolio-gallery-heading" id="animation-studies-title">Animation studies</h2>
            <div className="portfolio-grid">
              {animationStudies.map((video) => (
                <article className="portfolio-art-card" key={video.src}>
                  <div className="portfolio-motion-media portfolio-art-image">
                    <video
                      src={`./${video.src}`}
                      poster={video.poster ? `./${video.poster}` : undefined}
                      aria-label={video.title}
                      controls
                      playsInline
                      preload={video.poster ? 'none' : 'metadata'}
                    />
                  </div>
                  <div className="portfolio-art-copy"><h3>{video.title}</h3></div>
                </article>
              ))}
            </div>
          </section>
          <section className="portfolio-gallery-section" aria-labelledby="character-loops-title">
            <h2 className="portfolio-gallery-heading" id="character-loops-title">Website character loops</h2>
            <div className="portfolio-grid">
              {Object.values(characterLoops).map((loop) => (
                <article className="portfolio-art-card" key={loop.src}>
                  <div className="portfolio-motion-media portfolio-loop-media portfolio-art-image">
                    <img src={`./${loop.src}`} alt={loop.title} loading="lazy" />
                  </div>
                  <div className="portfolio-art-copy"><h3>{loop.title}</h3></div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {activeView === 'design' && (
        <div className="portfolio-gallery portfolio-design-gallery" id="design">
          <section className="portfolio-gallery-section" aria-labelledby="campaign-design-title">
            <h2 className="portfolio-gallery-heading" id="campaign-design-title">Campaign design</h2>
            <StillArtGallery artwork={designWork} />
          </section>
        </div>
      )}
    </main>
  )
}

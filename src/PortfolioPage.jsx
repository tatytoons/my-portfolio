import { useEffect, useRef } from 'react'

const portfolioArt = [
  {
    title: 'The Arrow-Shaped Micrathena',
    type: 'image',
    src: './project-one-spider.png',
    alt: 'Illustrated field guide to the arrow-shaped Micrathena spider',
    description: 'An illustrated introduction to the arrow-shaped Micrathena and its tropical forest habitat.',
  },
  {
    title: 'Animation one',
    type: 'video',
    src: './animation-artwork.mp4',
    description: 'A character animation.',
  },
  {
    title: 'Animation two',
    type: 'video',
    src: './animation-artwork-2.mp4',
    description: 'A character animation.',
  },
  {
    title: 'Animation three',
    type: 'video',
    src: './animation-artwork-3.mp4',
    description: 'A character animation.',
  },
  {
    title: 'Mixed-Media Animation Study',
    type: 'video',
    src: './mixed-media-animation.mp4',
    poster: './mixed-media-animation-poster.jpg',
    autoPlay: false,
    description: 'A mixed-media animation pairing hand-drawn characters with live-action footage.',
  },
  {
    title: 'Connecting YOU to the ZOO',
    type: 'pdf',
    src: './connecting-you-to-the-zoo-campaign-cover.jpg',
    pdf: './connecting-you-to-the-zoo-campaign.pdf',
    alt: 'Illustrated tri-fold campaign brochure connecting people to the zoo',
    description: 'A graphic design campaign brochure promoting care for displaced wild and exotic animals.',
  },
]

export default function PortfolioPage() {
  const carouselRef = useRef(null)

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

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current
    if (!carousel) return

    const card = carousel.querySelector('.portfolio-art-card')
    const distance = card ? card.getBoundingClientRect().width + 20 : carousel.clientWidth
    carousel.scrollBy({ left: distance * direction, behavior: 'smooth' })
  }

  return (
    <main className="portfolio-page">
      <header className="portfolio-page-header">
        <a className="portfolio-home-link" href="./index.html">← Back to home</a>
        <span>Tatyana Toons</span>
      </header>

      <section className="portfolio-page-intro" aria-labelledby="portfolio-page-title">
        <p className="eyebrow"><span /> art, stories &amp; little discoveries</p>
        <h1 id="portfolio-page-title">My portfolio<span>.</span></h1>
        <p>Take a look through my work. Scroll sideways or use the arrows to explore.</p>
      </section>

      <section className="portfolio-carousel-section" aria-label="Portfolio artwork">
        <div className="portfolio-carousel-controls">
          <span>Selected work</span>
          <div>
            <button type="button" aria-label="Scroll to previous artwork" onClick={() => scrollCarousel(-1)}>←</button>
            <button type="button" aria-label="Scroll to next artwork" onClick={() => scrollCarousel(1)}>→</button>
          </div>
        </div>
        <div className="portfolio-carousel" ref={carouselRef} tabIndex="0" aria-label="Scrollable portfolio carousel">
          {portfolioArt.map((art) => (
            <article className="portfolio-art-card" key={art.src}>
              <div className="portfolio-art-image">
                {art.type === 'video' ? (
                  <video
                    src={art.src}
                    poster={art.poster}
                    autoPlay={art.autoPlay ?? true}
                    loop={art.autoPlay ?? true}
                    muted
                    playsInline
                    controls
                    preload={art.autoPlay ? 'none' : 'metadata'}
                    aria-label={art.title}
                  />
                ) : art.type === 'pdf' ? (
                  <a
                    className="portfolio-pdf-preview"
                    href={art.pdf}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full PDF: ${art.title}`}
                  >
                    <img src={art.src} alt={art.alt} />
                  </a>
                ) : (
                  <img src={art.src} alt={art.alt} />
                )}
              </div>
              <div className="portfolio-art-copy">
                <h2>{art.title}</h2>
                <p>{art.description}</p>
                {art.type === 'pdf' && (
                  <a className="portfolio-pdf-link" href={art.pdf} target="_blank" rel="noreferrer">
                    View full campaign PDF <span aria-hidden="true">↗</span>
                  </a>
                )}
                <div className="portfolio-summary-space" aria-label="Space for a project summary" />
              </div>
            </article>
          ))}
        </div>
        <p className="portfolio-scroll-hint" aria-hidden="true">scroll or swipe sideways to see more →</p>
      </section>
    </main>
  )
}

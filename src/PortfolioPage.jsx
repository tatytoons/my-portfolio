import { useEffect } from 'react'

const portfolioArt = [
  {
    title: 'The Arrow-Shaped Micrathena',
    type: 'image',
    src: './project-one-spider.png',
    alt: 'Illustrated field guide to the arrow-shaped Micrathena spider',
    description: 'An illustrated introduction to the arrow-shaped Micrathena and its tropical forest habitat.',
  },
  {
    title: 'Connecting YOU to the ZOO',
    type: 'pdf',
    src: './connecting-you-to-the-zoo-campaign-cover.jpg',
    pdf: './connecting-you-to-the-zoo-campaign.pdf',
    alt: 'Illustrated tri-fold campaign brochure connecting people to the zoo',
    description: 'A graphic design campaign brochure promoting care for displaced wild and exotic animals.',
  },
  {
    title: 'Original Character Illustration',
    type: 'image',
    src: './portfolio-slides/character-design.jpg',
    alt: 'Colorful character illustration of a young woman with curly hair and a backpack, surrounded by playful flower-like shapes.',
    description: 'A character concept surrounded by bright colors, expressive shapes, and personal details.',
  },
  {
    title: 'Ink & Pattern Study',
    type: 'image',
    src: './portfolio-slides/ink-pattern-study.jpg',
    alt: 'Black-and-white ink artwork combining organic tentacle forms, web-like curves, geometric patterns, and eye motifs.',
    description: 'An intricate ink drawing built from organic forms, repeated patterns, and bold contrast.',
  },
]

export default function PortfolioPage() {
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
        <a className="portfolio-home-link" href="./index.html">←︎ Back to home</a>
        <span>Tatyana Toons</span>
      </header>

      <section className="portfolio-page-intro" aria-labelledby="portfolio-page-title">
        <p className="eyebrow"><span /> art, stories &amp; little discoveries</p>
        <h1 id="portfolio-page-title">My portfolio<span>.</span></h1>
        <p>Explore my illustration and design work. My animations are in the Projects tab on the homepage.</p>
      </section>

      <section className="portfolio-gallery-section" aria-label="Portfolio artwork">
        <div className="portfolio-gallery-heading">
          <span>Selected work</span>
        </div>
        <div className="portfolio-masonry" aria-label="Portfolio gallery">
          {portfolioArt.map((art) => (
            <article className="portfolio-art-card" key={art.src}>
              <div className="portfolio-art-image">
                {art.type === 'pdf' ? (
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
                  <a
                    className="portfolio-image-link"
                    href={art.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View full-size artwork: ${art.title}`}
                  >
                    <img src={art.src} alt={art.alt} />
                  </a>
                )}
              </div>
              <div className="portfolio-art-copy">
                <h2>{art.title}</h2>
                <p>{art.description}</p>
                {art.type === 'pdf' && (
                  <a className="portfolio-pdf-link" href={art.pdf} target="_blank" rel="noreferrer">
                    View full campaign PDF <span aria-hidden="true">↗︎</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

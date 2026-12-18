import { useEffect, useState } from 'react'
import { projectDetails } from './lib/projectDetails.js'
import PageHomeLink from './components/PageHomeLink.jsx'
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
  { id: 'research', label: 'Research & Fieldwork' },
  { id: 'design', label: 'Design' },
  { id: 'animations', label: 'Animation' },
  { id: 'illustration', label: 'Illustration' },
]

const researchWork = [
  {
    title: 'Independent Research on Cosmetus',
    src: 'research/cosmetus-poster-presentation.jpg',
    alt: 'Tatyana presenting her Cosmetus research poster.',
    href: './research.html',
    description: 'I compared harvestman anatomy and DNA evidence to investigate how species in the genus Cosmetus are related. See the research poster and scientific illustrations.',
  },
  {
    title: 'Costa Rica Fieldwork',
    src: 'costa-rica/field-sampling.jpg',
    alt: 'Researchers searching the forest floor in Costa Rica.',
    href: './costa-rica.html',
    description: 'I observed and collected harvestmen in their natural habitat and photographed other wildlife along the way. Explore my field notes and photos.',
  },
]

const portfolioGroups = [
  { category: 'illustration', pieces: [...illustrationWork, ...illustrationStudies] },
  { category: 'animations', pieces: [...animationStudies, ...Object.values(characterLoops)] },
  { category: 'design', pieces: designWork },
]

const projectId = (piece) => piece.src.split('/').at(-1).split('.')[0]
function projectHref(piece) {
  const params = new URLSearchParams({ work: projectId(piece) })
  if (new URLSearchParams(window.location.search).get('from') === 'resume') params.set('from', 'resume')
  return `./portfolio.html?${params}`
}

const sonicSeries = illustrationStudies.filter((piece) => piece.chapter).sort((a, b) => a.chapter - b.chapter)
const otherFanArt = illustrationStudies.filter((piece) => !piece.chapter)

function ProjectDetail({ piece }) {
  const [purpose, process, tools] = projectDetails[projectId(piece)]
  const isVideo = piece.src.endsWith('.mp4')

  return (
    <article className="portfolio-project-detail">
      <h1>{piece.chapterTitle ?? piece.title}</h1>
      {piece.chapter && <p>Part {piece.chapter} of {sonicSeries.length} · Sonic Through the Years</p>}
      {piece.description && <p>{piece.description}</p>}
      <div className="portfolio-project-layout">
        <div className="portfolio-project-media">
          {isVideo ? (
            <video src={`./${piece.src}`} poster={piece.poster && `./${piece.poster}`} controls playsInline preload="metadata" aria-label={piece.title} />
          ) : (
            <img src={`./${piece.src}`} alt={piece.alt ?? piece.title} />
          )}
          {!isVideo && (
            <a className="portfolio-pdf-link" href={`./${piece.pdf ?? piece.src}`} target="_blank" rel="noreferrer">
              {piece.pdf ? 'View full campaign PDF' : 'Open full-size artwork'} ↗
            </a>
          )}
        </div>
        <div className="portfolio-project-notes">
          <section><h2>Why it was made</h2><p>{purpose}</p></section>
          <section><h2>Thought process</h2><p>{process}</p></section>
          <section><h2>Tools and materials</h2><p>{tools}</p></section>
        </div>
      </div>
      {piece.chapter && (
        <nav className="portfolio-series-nav" aria-label="Sonic Through the Years">
          <h2>Explore the series</h2>
          <ol>
            {sonicSeries.map((chapter) => (
              <li key={chapter.src}>
                <a href={projectHref(chapter)} aria-current={chapter === piece ? 'page' : undefined}>{chapter.chapterTitle}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </article>
  )
}

function StillArtGallery({ artwork }) {
  return (
    <div className="portfolio-grid">
      {artwork.map((art) => (
        <article className="portfolio-art-card" key={art.src}>
          <div className="portfolio-art-image">
            <a
              className="portfolio-image-link"
              href={art.href ?? projectHref(art)}
              aria-label={`View project: ${art.title}`}
            >
              <img src={`./${art.src}`} alt={art.alt} loading="lazy" />
            </a>
          </div>
          <div className="portfolio-art-copy">
            <h3><a href={art.href ?? projectHref(art)}>{art.title}</a></h3>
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
  const requestedProject = new URLSearchParams(window.location.search).get('work')
  const projectGroup = portfolioGroups.find(({ pieces }) => pieces.some((piece) => projectId(piece) === requestedProject))
  const project = projectGroup?.pieces.find((piece) => projectId(piece) === requestedProject)

  const [activeView, setActiveView] = useState(() => {
    const requestedView = window.location.hash.slice(1)
    return portfolioViews.find((view) => view.id === requestedView)?.id ?? portfolioViews[0].id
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

  useEffect(() => {
    if (project) document.title = `${project.chapterTitle ?? project.title} | Tatyana Toons`
  }, [project])

  return (
    <main className="portfolio-page">
      <header className="portfolio-page-header">
        <PageHomeLink allowResumeReturn portfolioCategory={projectGroup?.category} />
        <span>Tatyana Toons</span>
      </header>

      {project ? (
        <ProjectDetail piece={project} />
      ) : (
        <>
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
                  <h3>Sonic Through the Years</h3>
                  <p className="portfolio-series-intro">My freshman-year college art final called for three studies in different media and palettes. I turned them into one story, moving from early pixel graphics through a gold 2D transformation to a full-color reveal inspired by Sonic’s 2000s-era style.</p>
                  <StillArtGallery artwork={sonicSeries.map((piece) => ({ ...piece, title: piece.chapterTitle }))} />
                  <h3>More fan art</h3>
                  <StillArtGallery artwork={otherFanArt} />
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
                      <div className="portfolio-art-copy"><h3><a href={projectHref(video)}>{video.title}</a></h3></div>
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
                        <a className="portfolio-image-link" href={projectHref(loop)}><img src={`./${loop.src}`} alt={loop.title} loading="lazy" /></a>
                      </div>
                      <div className="portfolio-art-copy"><h3><a href={projectHref(loop)}>{loop.title}</a></h3></div>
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

          {activeView === 'research' && (
            <div className="portfolio-gallery portfolio-research-gallery" id="research">
              <section className="portfolio-gallery-section" aria-labelledby="research-work-title">
                <h2 className="portfolio-gallery-heading" id="research-work-title">Harvestmen in the field and lab</h2>
                <StillArtGallery artwork={researchWork} />
              </section>
            </div>
          )}
        </>
      )}
    </main>
  )
}

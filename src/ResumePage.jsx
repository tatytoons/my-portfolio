import { useEffect, useRef, useState } from 'react'
import PageHomeLink from './components/PageHomeLink.jsx'
import { linkedInUrl } from './lib/contactLinks.js'
import { characterLoops } from './lib/portfolioWork.js'

const publicAsset = (filename) => new URL(`${import.meta.env.BASE_URL}${filename}`, document.baseURI).href

const resumeDocuments = [
  { title: 'Simple résumé', filename: 'tatyana-simple-resume.pdf' },
  { title: 'Designed résumé', filename: 'tatyana-field-notes-resume.pdf' },
]

const milestones = [
  {
    date: 'Spring 2026',
    kind: 'Research',
    title: 'Independent research · Cosmetus',
    subtitle: 'Opiliones (Cosmetidae), Costa Rica',
    link: { href: './research.html?from=resume', label: 'Read the Cosmetus research', transitionName: 'research-title' },
    details: [
      'Studied morphology and phylogenomics, including questions around the genus Cosmetus and its non-monophyly.',
      'Created scientific illustrations and analyzed spine morphology.',
      "Developed a research poster for Moravian University's Scholar's Day / LVEES.",
    ],
  },
  {
    date: 'May 2026',
    kind: 'Field notes',
    title: 'Costa Rica environmental field experience',
    link: { href: './costa-rica.html?from=resume', label: 'Explore the Costa Rica field experience', transitionName: 'costa-rica-title' },
    details: [
      "Made field observations and studied biodiversity across Costa Rica's ecosystems.",
      'Explored conservation, habitat connections, and climate impacts.',
      'Learned with local communities, including the Maleku, about cultural and environmental connections.',
    ],
  },
  {
    date: '2024 to present',
    kind: 'The studio',
    title: 'Portfolio projects',
    link: { href: './portfolio.html?from=resume', label: 'View my portfolio', transitionName: 'portfolio-title' },
    details: [
      'Create animation, illustration, and design work with environmental themes.',
      'Explore educational storytelling, environmental technology, and emerging ideas.',
      'Use visual storytelling to encourage connection, awareness, and action.',
    ],
  },
]

const tools = [
  'Photoshop',
  'Illustrator',
  'InDesign',
  'After Effects',
  'Premiere Pro',
  'Procreate',
  'Fiji / ImageJ',
  'MaxEnt',
  'R basics',
]

const strengths = [
  'Scientific research & data analysis',
  'Field observation & data collection',
  'Scientific illustration & digital art',
  'Design & layout',
  'Storytelling & communication',
  'Environmental education & outreach',
]

export default function ResumePage() {
  const [preview, setPreview] = useState(null)
  const previewDialog = useRef(null)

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
    <main className="resume-page">
      <header className="portfolio-page-header resume-page-header">
        <PageHomeLink />
        <span>Field notes · Tatyana Figuereo</span>
      </header>

      <section className="field-notes-intro" aria-labelledby="field-notes-title">
        <div>
          <p className="eyebrow"><span aria-hidden="true">✳</span> a living field journal</p>
          <h1 id="field-notes-title">Where science meets <em>story.</em></h1>
          <div className="field-notes-actions">
            {resumeDocuments.map((document) => (
              <button
                className="resume-download-link"
                key={document.filename}
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setPreview(document)
                  previewDialog.current.showModal()
                }}
              >
                {document.title}
              </button>
            ))}
            <a className="resume-text-link" href="#journey">Follow the trail <span aria-hidden="true">↓︎</span></a>
          </div>
        </div>
        <figure className="field-notes-illustration">
          <img
            className="character-animation"
            src={publicAsset(characterLoops.about.src)}
            alt="Tatyana's animated character"
          />
          <figcaption>curiosity is the beginning of every good story</figcaption>
        </figure>
      </section>

      <section className="resume-journey" id="journey" aria-labelledby="journey-title">
        <div className="resume-section-heading">
          <p className="eyebrow">selected experiences</p>
          <h2 id="journey-title">Trail markers<span>.</span></h2>
        </div>
        <ol className="resume-timeline">
          {milestones.map((milestone) => (
            <li className="resume-timeline-item" key={milestone.title}>
              <div className="resume-timeline-date">
                <span>{milestone.date}</span>
                <span className="resume-timeline-kind">{milestone.kind}</span>
              </div>
              <article className="resume-experience-card">
                <h3 className="page-transition-element" style={{ '--page-transition-name': milestone.link?.transitionName }}>{milestone.title}</h3>
                {milestone.subtitle && <p className="resume-card-subtitle">{milestone.subtitle}</p>}
                <ul>
                  {milestone.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                {milestone.link && (
                  <a className="resume-download-link" href={milestone.link.href}>
                    {milestone.link.label} <span aria-hidden="true">↗︎</span>
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section className="resume-details-grid" aria-label="Education and skills">
        <article className="resume-detail-card">
          <p className="eyebrow">the study nook</p>
          <h2>Education<span>.</span></h2>
          <h3>Moravian University</h3>
          <p>Bachelor of Science in Environmental Science <span className="resume-note">(in progress)</span></p>
          <p>Animation, Design &amp; Visual Arts coursework</p>
          <div className="resume-subsection">
            <h3>Areas of study</h3>
            <p>Ecology · Wildlife biology · Botany · Environmental science · Scientific illustration · Graphic design · Animation · Publication design</p>
          </div>
        </article>

        <article className="resume-detail-card">
          <p className="eyebrow">tools in my field kit</p>
          <h2>Skills<span>.</span></h2>
          <h3>Creative &amp; research tools</h3>
          <ul className="resume-tags" aria-label="Software and tools">
            {tools.map((tool) => <li key={tool}>{tool}</li>)}
          </ul>
          <h3 className="resume-subsection-title">What I bring</h3>
          <ul className="resume-strength-list">
            {strengths.map((strength) => <li key={strength}>{strength}</li>)}
          </ul>
        </article>
      </section>

      <section className="resume-purpose" aria-labelledby="purpose-title">
        <p className="eyebrow">the north star</p>
        <h2 id="purpose-title">A little science. A little art. A lot of care.</h2>
        <p>
          My goal is to use science, art, and storytelling to raise awareness about
          wildlife and the environment. I hope to help inspire a more sustainable
          future.
        </p>
      </section>

      <footer className="resume-contact">
        <div>
          <p className="eyebrow">follow up or say hello</p>
          <h2>Let’s make something meaningful.</h2>
          <a href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn ↗︎</a>
        </div>
      </footer>

      <dialog className="resume-preview" ref={previewDialog} aria-labelledby="resume-preview-title" onClose={() => setPreview(null)}>
        <div className="resume-preview-header">
          <h2 id="resume-preview-title">{preview?.title}</h2>
          <button className="resume-download-link" type="button" onClick={() => previewDialog.current.close()}>Close</button>
        </div>
        {preview && (
          <>
            <iframe src={publicAsset(preview.filename)} title={preview.title} />
            <div className="resume-preview-actions">
              <a className="resume-download-link" href={publicAsset(preview.filename)} download>Download PDF</a>
              <a className="resume-text-link" href={publicAsset(preview.filename)} target="_blank" rel="noreferrer">Open PDF in a new tab ↗</a>
            </div>
          </>
        )}
      </dialog>
    </main>
  )
}

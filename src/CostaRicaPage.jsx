import { useEffect } from 'react'
import SiteLogo from './components/SiteLogo.jsx'

const publicAsset = (filename) => new URL(`${import.meta.env.BASE_URL}${filename}`, document.baseURI).href

const fieldPhotos = [
  {
    src: 'costa-rica/cosmetus-in-habitat-1.jpg',
    alt: 'Close view of a Cosmetus harvestman observed during fieldwork in Costa Rica.',
    caption: 'A Cosmetus harvestman observed in the field.',
    className: 'costa-rica-photo-feature',
  },
  {
    src: 'costa-rica/cosmetus-in-habitat-2.jpg',
    alt: 'Second close photograph documenting the body and legs of a Cosmetus harvestman.',
    caption: 'Photographing details that connect field observations with morphology.',
  },
  {
    src: 'costa-rica/field-sampling.jpg',
    alt: 'Two researchers examining the forest floor during a Costa Rica field search.',
    caption: 'Searching carefully for specimens in the forest.',
  },
  {
    src: 'costa-rica/forest-search.jpg',
    alt: 'Tatyana examining vegetation along a rainforest trail.',
    caption: 'Looking closely at the habitat where field observations were made.',
  },
  {
    src: 'costa-rica/harvestman-on-branch.jpg',
    alt: 'A long-legged harvestman resting on a branch in the forest.',
    caption: 'Another harvestman photographed among the forest understory.',
  },
  {
    src: 'costa-rica/red-eyed-tree-frog.jpg',
    alt: 'A red-eyed tree frog resting on a tropical plant at night.',
    caption: 'A nighttime biodiversity observation: a red-eyed tree frog.',
  },
  {
    src: 'costa-rica/motmot.jpg',
    alt: 'A colorful motmot perched in the forest with an insect in its beak.',
    caption: 'A motmot carrying an insect through the forest.',
  },
  {
    src: 'costa-rica/night-hike-bat.jpg',
    alt: 'A bat resting beneath a broad leaf during a night observation.',
    caption: 'Night hikes revealed wildlife that was easy to miss by day.',
  },
]

export default function CostaRicaPage() {
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.dataset.theme = savedTheme
      }
    } catch {
      // Keep the default palette if storage is unavailable.
    }
  }, [])

  return (
    <main className="research-page costa-rica-page">
      <header className="portfolio-page-header research-page-header">
        <a className="portfolio-home-link" href="./index.html"><SiteLogo /> Back to home</a>
        <span>Field notes · BIOL 128 · May 2026</span>
        <a className="research-header-link" href="./research.html">Cosmetus research ↗︎</a>
      </header>

      <section className="research-intro costa-rica-intro" aria-labelledby="costa-rica-title">
        <div className="research-intro-copy">
          <p className="eyebrow">Costa Rica · Field experience · Dr. Daniel Proud</p>
          <h1 id="costa-rica-title" className="page-transition-element" style={{ '--page-transition-name': 'costa-rica-title' }}>From the field,<br /><em>to the research.</em></h1>
          <p className="research-lede">
            In Costa Rica, I encountered the harvestmen I had been studying in their
            natural environment. Observing and collecting <i>Cosmetus</i> specimens
            made the connection between my research and the living forest tangible.
          </p>
          <ul className="research-tags" aria-label="Field experience topics">
            <li>Field observation</li>
            <li><i>Cosmetus</i></li>
            <li>Biodiversity photography</li>
          </ul>
        </div>
        <figure className="research-intro-photo">
          <a
            href={publicAsset('costa-rica/field-sampling.jpg')}
            target="_blank"
            rel="noreferrer"
            aria-label="Open full-size photo: Field searching in Costa Rica"
          >
            <img
              className="page-transition-element"
              style={{ '--page-transition-name': 'costa-rica-photo' }}
              src={publicAsset('costa-rica/field-sampling.jpg')}
              alt="Researchers searching the forest floor during fieldwork in Costa Rica."
              fetchPriority="high"
            />
          </a>
          <figcaption>Field searching in Costa Rica</figcaption>
        </figure>
      </section>

      <section className="research-question costa-rica-story" aria-labelledby="fieldwork-title">
        <div className="research-section-label">
          <span>01</span>
          <p>In the field</p>
        </div>
        <div>
          <h2 id="fieldwork-title">Meeting a study organism in its own habitat.</h2>
          <p>
            Before the trip, I had independently researched <i>Cosmetus</i> as part of
            my work on harvestman morphology and phylogenomics with Dr. Proud. In
            Costa Rica, I was able to find and observe <i>Cosmetus</i> in the wild, then
            collect specimens for the project. Seeing the animals in the environments
            they inhabit gave a new dimension to the questions I had been exploring
            through research.
          </p>
          <p>
            I photographed the harvestmen and paid close attention to their visible
            features. Those field observations connected naturally with the later work
            of comparing morphology and interpreting evolutionary relationships.
          </p>
        </div>
      </section>

      <section className="costa-rica-field-kit" aria-label="Fieldwork takeaways">
        <article>
          <span aria-hidden="true">01</span>
          <h2>Find</h2>
          <p>Look for the study organism where it lives, not only in a paper or specimen image.</p>
        </article>
        <article>
          <span aria-hidden="true">02</span>
          <h2>Observe</h2>
          <p>Notice body form, variation, and the habitat context around each encounter.</p>
        </article>
        <article>
          <span aria-hidden="true">03</span>
          <h2>Document</h2>
          <p>Use photographs and collected specimens to bring field experiences into continued study.</p>
        </article>
      </section>

      <section className="research-contribution costa-rica-reflection" aria-labelledby="reflection-title">
        <div>
          <p className="eyebrow">More than one study species</p>
          <h2 id="reflection-title">A forest full of questions worth noticing.</h2>
        </div>
        <div className="research-contribution-copy">
          <p>
            While following the harvestmen that informed my research, I also
            photographed other wildlife, including a red-eyed tree frog, a motmot, and
            a bat. Night hikes and time on forest trails made biodiversity feel
            immediate: each observation belonged to a larger ecosystem, not a list of
            unrelated species.
          </p>
          <p>
            The experience strengthened my interest in wildlife biology and reminded
            me that understanding biodiversity depends on careful observation and
            healthy habitats. It also helped me see fieldwork as a meaningful bridge
            between questions developed in the lab and the organisms living in nature.
          </p>
        </div>
      </section>

      <section className="research-gallery-section" aria-labelledby="costa-rica-gallery-title">
        <div className="research-section-heading">
          <p className="eyebrow">Field photographs · Costa Rica</p>
          <h2 id="costa-rica-gallery-title">Small encounters, larger connections<span>.</span></h2>
          <p>
            Photographs from field searches, <i>Cosmetus</i> observations, and other
            wildlife encountered along the way.
          </p>
        </div>
        <div className="research-gallery">
          {fieldPhotos.map((photo) => (
            <figure className={`research-photo-card ${photo.className ?? ''}`} key={photo.src}>
              <a
                href={publicAsset(photo.src)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open full-size photo: ${photo.caption}`}
              >
                <img src={publicAsset(photo.src)} alt={photo.alt} loading="lazy" />
              </a>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="research-takeaway costa-rica-takeaway" aria-labelledby="costa-rica-takeaway-title">
        <p className="eyebrow">Costa Rica Big Takeaways · BIOL 128 · 28 May 2026</p>
        <h2 id="costa-rica-takeaway-title">Fieldwork made the science feel alive.</h2>
        <p>
          Studying <i>Cosmetus</i> before the trip gave me questions to carry into the
          forest. Finding and collecting specimens, observing other wildlife, and
          documenting what I saw made the research more concrete and reinforced why
          biodiversity and the habitats that support it matter.
        </p>
        <a className="resume-download-link" href="./research.html">Read the Cosmetus research <span aria-hidden="true">↗︎</span></a>
      </section>
    </main>
  )
}

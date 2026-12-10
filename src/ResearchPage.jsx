import { useEffect } from 'react'
import SiteLogo from './components/SiteLogo.jsx'

const publicAsset = (filename) => new URL(`${import.meta.env.BASE_URL}${filename}`, document.baseURI).href

const clades = [
  {
    number: '01',
    title: 'A sturdy taper',
    description: 'A prominent dorsal spine with a robust base that gradually narrows toward its tip. This form was consistent across the sampled individuals.',
    sketch: 'robust',
  },
  {
    number: '02',
    title: 'A fine point',
    description: 'A shorter, more slender spine ending in a sharp point. This shape was consistently observed in the sampled specimens.',
    sketch: 'slender',
  },
  {
    number: '03',
    title: 'A divided form',
    description: 'A longer spine with a visible division, possibly two fused or closely associated structures. Limited sampling leaves its consistency uncertain.',
    sketch: 'divided',
  },
]

const photographs = [
  {
    src: 'research/cosmetus-poster-presentation.jpg',
    alt: 'Tatyana standing beside her Cosmetus research poster at a university research event.',
    caption: 'Sharing the Cosmetus project at a research poster session.',
    className: 'research-photo-feature',
  },
  {
    src: 'research/poster-discussion.jpg',
    alt: 'Tatyana discussing the research poster with visitors during a poster session.',
    caption: 'Explaining the findings and answering questions.',
  },
  {
    src: 'research/microscope-work.jpg',
    alt: 'Tatyana examining a harvestman specimen at a microscope, with a magnified view on screen.',
    caption: 'Looking closely at specimen morphology.',
  },
  {
    src: 'research/lab-poster-session.jpg',
    alt: 'Tatyana with members of the research group in front of a harvestman research poster.',
    caption: 'Celebrating research with members of the lab.',
  },
]

function SpineSketch({ type }) {
  const paths = {
    robust: 'M53 91 C49 75 51 61 56 46 C61 30 71 16 86 7 C80 27 73 43 69 57 C65 71 66 83 72 91 Z',
    slender: 'M58 91 C59 73 61 54 67 34 C71 21 78 10 86 5 C82 23 77 39 73 54 C69 69 69 82 71 91 Z',
    divided: 'M57 91 C58 75 60 57 65 40 C69 27 74 15 81 7 C80 24 78 38 75 51 C82 42 90 34 101 29 C97 43 91 54 83 64 C76 74 73 84 73 91 Z',
  }

  return (
    <svg className={`spine-sketch spine-sketch-${type}`} viewBox="0 0 120 100" aria-hidden="true">
      <path className="spine-sketch-guide" d="M22 91H102" />
      <path className="spine-sketch-shape" d={paths[type]} />
    </svg>
  )
}

export default function ResearchPage() {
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
    <main className="research-page">
      <header className="portfolio-page-header research-page-header">
        <a className="portfolio-home-link" href="./index.html"><SiteLogo /> Back to home</a>
        <span>Research notes · Moravian University</span>
        <a className="research-header-link" href="./resume.html">Field notes résumé ↗︎</a>
      </header>

      <section className="research-intro" aria-labelledby="research-title">
        <div className="research-intro-copy">
          <p className="eyebrow">Undergraduate research · Opiliones · Systematics</p>
          <h1 id="research-title" className="page-transition-element" style={{ '--page-transition-name': 'research-title' }}>One familiar spine.<br /><em>Three separate branches.</em></h1>
          <p className="research-lede">
            A UCE phylogeny and comparative morphology reveal that the harvestman genus
            <i> Cosmetus</i> is not a single evolutionary group.
          </p>
          <ul className="research-tags" aria-label="Research topics">
            <li>Phylogenomics</li>
            <li>Morphology</li>
            <li>Taxonomy</li>
          </ul>
        </div>
        <figure className="research-intro-photo">
          <img
            className="page-transition-element"
            style={{ '--page-transition-name': 'research-photo' }}
            src={publicAsset(photographs[0].src)}
            alt={photographs[0].alt}
            fetchPriority="high"
          />
          <figcaption>Presenting my Cosmetus research</figcaption>
        </figure>
      </section>

      <section className="research-question" aria-labelledby="research-question-title">
        <div className="research-section-label">
          <span>01</span>
          <p>The question</p>
        </div>
        <div>
          <h2 id="research-question-title">Does one defining feature tell the whole story?</h2>
          <p>
            The genus <i>Cosmetus</i> was traditionally recognized in part by a single
            dorsal spine. I explored how that visible trait compares with evolutionary
            relationships recovered from ultraconserved elements (UCEs), alongside
            differences in body form and spine structure.
          </p>
        </div>
      </section>

      <section className="research-result" aria-labelledby="research-result-title">
        <div className="research-result-copy">
          <p className="eyebrow">The central finding</p>
          <h2 id="research-result-title"><i>Cosmetus</i> resolved into three clades.</h2>
          <p>
            In the UCE phylogeny, sampled species assigned to <i>Cosmetus</i> did not
            cluster as one monophyletic group. Instead, they appeared in three separate
            clades. Because a similar dorsal spine occurs across these distinct
            lineages. This pattern is consistent with convergent evolution, rather than
            proving that all of these species belong to one genus.
          </p>
          <p>
            The clades may represent undescribed genera, but they remain unnamed and
            undescribed. This project identifies a classification question; it does not
            formally establish new genera.
          </p>
        </div>
        <aside className="research-result-note">
          <span className="research-result-mark" aria-hidden="true">3</span>
          <p>distinct clades recovered</p>
          <small>One traditional character can arise in separate lineages.</small>
        </aside>
      </section>

      <section className="research-morphology" aria-labelledby="morphology-title">
        <div className="research-section-heading">
          <p className="eyebrow">Reading the morphology</p>
          <h2 id="morphology-title">Three clades, three spine patterns<span>.</span></h2>
          <p>
            These simplified drawings interpret the observed descriptions; they are
            schematics, not specimen images, and are not to scale.
          </p>
        </div>
        <div className="research-clade-grid">
          {clades.map((clade) => (
            <article className="research-clade-card" key={clade.number}>
              <div className="research-clade-art">
                <span>Clade {clade.number}</span>
                <SpineSketch type={clade.sketch} />
              </div>
              <div className="research-clade-copy">
                <h3>{clade.title}</h3>
                <p>{clade.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="research-caveat" aria-labelledby="type-species-title">
        <div className="research-caveat-stamp" aria-hidden="true">Field<br />note</div>
        <div>
          <p className="eyebrow">An important limit</p>
          <h2 id="type-species-title">The type species was outside the sample.</h2>
          <p>
            The type species, <i>Cosmetus varius</i>, is known from the Atlantic Forest
            of eastern Brazil. That region was not included in this sampling, so the
            study could not directly compare <i>C. varius</i> with the recovered clades.
            Broader sampling is needed before the placement of the nominal genus can be
            resolved with confidence.
          </p>
        </div>
      </section>

      <section className="research-contribution" aria-labelledby="contribution-title">
        <div>
          <p className="eyebrow">My work &amp; what I learned</p>
          <h2 id="contribution-title">Connecting evolutionary evidence to visible traits.</h2>
        </div>
        <div className="research-contribution-copy">
          <p>
            I examined how the UCE-based phylogeny and morphological observations tell
            complementary parts of the same story. Comparing dorsal spine forms across
            the three clades helped me question whether a familiar character accurately
            reflects shared ancestry.
          </p>
          <p>
            Presenting the work as a scientific poster also gave me practice translating
            complex systematics into clear visuals and an explanation people can follow.
            The project strengthened my interest in combining careful biological
            observation, molecular evidence, and visual communication.
          </p>
        </div>
      </section>

      <section className="research-mentor" aria-labelledby="mentor-title">
        <div className="research-mentor-symbol" aria-hidden="true">✳</div>
        <div>
          <p className="eyebrow">Research mentorship · Moravian University</p>
          <h2 id="mentor-title">Learning in Dr. Daniel Proud’s lab.</h2>
          <p>
            Dr. Proud leads the “Opilihomies” biology research lab, which studies
            Opiliones, a group of arachnids known as harvestmen, with a focus on
            morphology and genetics. Working under his mentorship gave me the
            opportunity to explore how anatomical traits and molecular relationships
            can be brought together
            to investigate biodiversity and classification.
          </p>
        </div>
      </section>

      <section className="research-poster-section" aria-labelledby="poster-title">
        <div className="research-section-heading">
          <p className="eyebrow">The complete project</p>
          <h2 id="poster-title">Explore the research poster<span>.</span></h2>
          <p>
            The poster brings together the study question, methods, phylogeny,
            morphological comparisons, and conclusions.
          </p>
        </div>
        <figure className="research-poster">
          <a
            href={publicAsset('research/cosmetus-research-poster.jpg')}
            target="_blank"
            rel="noreferrer"
            aria-label="Open the full-size Cosmetus research poster in a new tab"
          >
            <img
              src={publicAsset('research/cosmetus-research-poster.jpg')}
              alt="Research poster titled “Morphological and Phylogenomic Analysis of the Genus Cosmetus (Opiliones: Cosmetidae) Reveals a Non-Monophyletic Group,” by Tatyana Figuereo and Daniel N. Proud."
              loading="lazy"
            />
          </a>
          <figcaption>
            <span>Moravian University · Tatyana Figuereo &amp; Daniel N. Proud</span>
            <a href={publicAsset('research/cosmetus-research-poster.jpg')} download>
              Download poster <span aria-hidden="true">↓︎</span>
            </a>
          </figcaption>
        </figure>
      </section>

      <section className="research-gallery-section" aria-labelledby="gallery-title">
        <div className="research-section-heading">
          <p className="eyebrow">From the research process</p>
          <h2 id="gallery-title">At the poster, in the lab, and in the details<span>.</span></h2>
        </div>
        <div className="research-gallery">
          {photographs.map((photo) => (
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

      <section className="research-takeaway" aria-labelledby="takeaway-title">
        <p className="eyebrow">Why this matters</p>
        <h2 id="takeaway-title">Better classification begins with better evidence.</h2>
        <p>
          Combining morphology and molecular phylogenetics can give systematists a
          stronger basis for understanding relationships and identifying species.
          Clearer taxonomy contributes to biodiversity research and can support
          conservation work by making species distinctions more accurate.
        </p>
        <a className="resume-download-link" href="./index.html">Back to my portfolio <span aria-hidden="true">↗︎</span></a>
      </section>
    </main>
  )
}

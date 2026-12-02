// placeholder icons: simple hand-drawn style SVGs, swap for your own art later
// (drop images in /public and use <img> in DesktopIcon instead)

const AboutShapes = () => (
  <>
    <path d="M48 12C27 12 12 26 12 44c0 10 5 18 13 23l-5 15 18-8c3 1 6 2 10 2 21 0 36-14 36-32S69 12 48 12Z" />
    <circle cx="48" cy="31" r="3" />
    <path d="M44 42h5v18m-5 0h10" />
  </>
)

const LinksShapes = () => (
  <g transform="rotate(-45 48 48)">
    <rect x="6" y="36" width="50" height="24" rx="12" />
    <rect x="40" y="36" width="50" height="24" rx="12" />
  </g>
)

const WorkShapes = () => (
  <>
    <path d="M10 30v46h76V38H44l-6-8H14Z" />
    <g transform="rotate(8 52 30)">
      <rect x="34" y="12" width="34" height="30" />
      <path d="M40 22h22M40 30h16" />
    </g>
    <path d="M10 78l8-32h74l-8 32Z" />
  </>
)

const FaqShapes = () => (
  <>
    <path d="M26 10h32l14 14v60H26Z" />
    <path d="M58 10v14h14" />
    <text x="49" y="64" textAnchor="middle" fontSize="34" fontWeight="700" fontFamily="Roboto Mono, monospace" stroke="none" fill="currentColor">?</text>
  </>
)

const ContactShapes = () => (
  <>
    <path d="M10 40 48 12l38 28v40H10Z" />
    <rect x="30" y="20" width="36" height="34" />
    <text x="48" y="45" textAnchor="middle" fontSize="22" fontWeight="700" fontFamily="Roboto Mono, monospace" stroke="none" fill="currentColor">@</text>
    <path d="M10 80l30-26m46 26L56 54M10 40l38 24 38-24" />
  </>
)

const SHAPES = {
  about: AboutShapes,
  links: LinksShapes,
  work: WorkShapes,
  faq: FaqShapes,
  contact: ContactShapes,
}

// draws the shapes twice: a soft offset shadow underneath, then the outline
export default function Icon({ name }) {
  const Shapes = SHAPES[name]
  if (!Shapes) return null
  return (
    <svg className="icon-svg" viewBox="0 0 96 96" aria-hidden="true">
      <g className="icon-shadow" transform="translate(3 4)">
        <Shapes />
      </g>
      <g className="icon-line">
        <Shapes />
      </g>
    </svg>
  )
}

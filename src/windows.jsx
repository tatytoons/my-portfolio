// every desktop icon + its popup window lives here
// to add one: add an entry below, and a matching shape in components/Icons.jsx
// all text is placeholder, replace it with your own

const PLACEHOLDER_LINKS = ['github', 'linkedin', 'itch.io', 'youtube', 'instagram', 'email']

export const WINDOWS = [
  {
    id: 'about',
    label: 'about',
    title: 'about',
    width: 520,
    content: () => (
      <>
        <h2>your name</h2>
        <p className="muted">your title / what you do</p>
        <hr />
        <p>hi! write a short intro about yourself here. what you make, what you're learning, what you're looking for.</p>
        <h3>EDUCATION</h3>
        <p>your degree, school, year</p>
        <h3>OTHER INTERESTS</h3>
        <ul>
          <li>interest one</li>
          <li>interest two</li>
        </ul>
      </>
    ),
  },
  {
    id: 'links',
    label: 'links',
    title: 'links',
    width: 420,
    content: () => (
      <>
        <div className="link-grid">
          {PLACEHOLDER_LINKS.map((name) => (
            <a key={name} className="link-tile" href="#" onClick={(e) => e.preventDefault()}>
              {name}
            </a>
          ))}
        </div>
        <p className="muted small">placeholder links: set each href and add target="_blank" rel="noreferrer"</p>
      </>
    ),
  },
  {
    id: 'work',
    label: 'work',
    title: 'work',
    width: 600,
    content: () => (
      <>
        <p>
          <strong>Open to work!</strong> contact me at <a href="mailto:you@example.com">you@example.com</a>
        </p>
        <h3>SKILLS</h3>
        <div className="chips">
          {['Python', 'JavaScript', 'React', 'SQL', 'Git'].map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
        <h3>PROJECTS</h3>
        <div className="project">
          <div className="project-img">image</div>
          <div>
            <h4>Project one</h4>
            <p>one or two sentences about what it is and what you did.</p>
            <a href="#" onClick={(e) => e.preventDefault()}>view project</a>
          </div>
        </div>
        <div className="project">
          <div className="project-img">image</div>
          <div>
            <h4>Project two</h4>
            <p>one or two sentences about what it is and what you did.</p>
            <a href="#" onClick={(e) => e.preventDefault()}>view project</a>
          </div>
        </div>
      </>
    ),
  },
  {
    id: 'faq',
    label: 'faq',
    title: 'frequently asked questions',
    width: 460,
    content: () => (
      <>
        {[
          ['question one?', 'answer one.'],
          ['question two?', 'answer two.'],
          ['question three?', 'answer three.'],
        ].map(([q, a]) => (
          <details key={q} className="faq-item">
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </>
    ),
  },
  {
    id: 'contact',
    label: 'contact',
    title: 'contact',
    width: 440,
    content: () => (
      <>
        <h2>yayy mail!</h2>
        <p>the easiest way to reach me is email. write a line or two about what you'd like people to contact you for.</p>
        <p>email me at: <strong>you@example.com</strong></p>
        <a className="btn" href="mailto:you@example.com">send me an email!</a>
      </>
    ),
  },
]

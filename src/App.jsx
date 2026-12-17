import { useCallback, useEffect, useRef, useState } from 'react'
import SiteLogo from './components/SiteLogo.jsx'
import Window from './components/Window.jsx'
import { contactEmail, linkedInUrl } from './lib/contactLinks.js'
import { animationStudies, characterLoops, characterStudies, illustrationStudies } from './lib/portfolioWork.js'
import { isSupabaseConfigured, ownerEmail, supabase } from './lib/supabase.js'
import {
  createVisitorDoodle,
  createVisitorNote,
  deleteVisitorPost,
  fetchVisitorPosts,
  subscribeToVisitorPosts,
} from './lib/visitorNotes.js'

const portfolioTabs = {
  Research: [
    {
      number: '01',
      title: 'Cosmetus: three distinct clades',
      description: 'How morphology and UCE phylogenomics challenge a genus.',
      href: './research.html',
      image: 'research/cosmetus-poster-presentation.jpg',
      transitionName: 'research-photo',
    },
  ],
  Projects: [
    {
      number: '01',
      title: 'The Arrow-Shaped Micrathena',
      description: 'An illustrated field guide to a tropical forest spider.',
      details: 'An illustrated introduction to the arrow-shaped Micrathena and its tropical forest habitat.',
    },
    {
      number: '02',
      title: 'Animation & motion studies',
      description: 'Watch four character and mixed-media animations.',
      type: 'animation-gallery',
    },
  ],
  Adventures: [
    {
      number: '01',
      title: 'Field notes from Costa Rica',
      description: 'Finding Cosmetus and documenting biodiversity.',
      href: './costa-rica.html',
      image: 'costa-rica/field-sampling.jpg',
      transitionName: 'costa-rica-photo',
    },
  ],
}

const creativeCategories = {
  Animations: characterStudies,
  Illustrations: illustrationStudies,
}

const publicAsset = (filename) => new URL(`${import.meta.env.BASE_URL}${filename}`, document.baseURI).href

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // storage blocked, fall through
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function getInitialSoundEnabled() {
  try {
    const saved = localStorage.getItem('button-sound')
    if (saved === 'on' || saved === 'off') return saved === 'on'
  } catch {
    // storage blocked, keep button sounds enabled
  }
  return true
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  )
}

function MicrophoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="3" width="8" height="12" rx="4" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" />
    </svg>
  )
}

function AboutAnimation({ showFaq }) {
  return (
    <div className="mini-persona about-animation-card">
      <div className="about-animation-media">
        <img
          className="artwork-image character-animation"
          src={publicAsset(characterLoops.about.src)}
          alt="Tatyana's animated character"
          aria-hidden={showFaq}
        />
        <img
          className="artwork-image character-animation faq-animation"
          src={publicAsset(characterLoops.faq.src)}
          alt="FAQ character animation"
          aria-hidden={!showFaq}
        />
      </div>
    </div>
  )
}

export default function App() {
  const audioContextRef = useRef(null)
  const nextWindowId = useRef(0)
  const nextWindowZ = useRef(10000)
  const [theme, setTheme] = useState(getInitialTheme)
  const [activeTab, setActiveTab] = useState(() => {
    const savedTab = window.history.state?.portfolioTab
    return Object.hasOwn(portfolioTabs, savedTab) ? savedTab : 'Research'
  })
  const [showFaq, setShowFaq] = useState(false)
  const [windows, setWindows] = useState([])
  const [showEmailThanks, setShowEmailThanks] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(getInitialSoundEnabled)
  const [showNotes, setShowNotes] = useState(false)
  const [notesTab, setNotesTab] = useState('write')
  const [visitorPosts, setVisitorPosts] = useState([])
  const [postsStatus, setPostsStatus] = useState(isSupabaseConfigured ? 'loading' : 'unconfigured')
  const [postsError, setPostsError] = useState('')
  const [noteText, setNoteText] = useState('')
  const [noteAuthor, setNoteAuthor] = useState('')
  const [doodleColor, setDoodleColor] = useState('#71394f')
  const [doodleSize, setDoodleSize] = useState(4)
  const [isSubmittingPost, setIsSubmittingPost] = useState(false)
  const [isOwner, setIsOwner] = useState(false)
  const [showOwnerLogin, setShowOwnerLogin] = useState(false)
  const [ownerEmailInput, setOwnerEmailInput] = useState(ownerEmail)
  const [ownerAuthMessage, setOwnerAuthMessage] = useState('')
  const [ownerAuthError, setOwnerAuthError] = useState('')
  const [isSendingOwnerLink, setIsSendingOwnerLink] = useState(false)
  const doodleCanvasRef = useRef(null)
  const isDrawingRef = useRef(false)
  const postsRequestRef = useRef(0)

  const loadVisitorPosts = useCallback(async ({ background = false } = {}) => {
    if (!isSupabaseConfigured) {
      setPostsStatus('unconfigured')
      return
    }

    const request = ++postsRequestRef.current
    if (!background) {
      setPostsStatus('loading')
      setPostsError('')
    }
    try {
      const posts = await fetchVisitorPosts()
      if (request !== postsRequestRef.current) return
      setVisitorPosts(posts)
      setPostsStatus('ready')
    } catch (error) {
      console.error('Unable to load visitor notes and drawings.', error)
      if (request !== postsRequestRef.current) return
      setPostsStatus((status) => background && status === 'ready' ? status : 'error')
    }
  }, [])

  const playButtonClick = (event) => {
    const button = event.target.closest('button')
    if (!soundEnabled || !button || button.classList.contains('sound-toggle') || !window.AudioContext) return

    const audioContext = audioContextRef.current ?? new window.AudioContext()
    audioContextRef.current = audioContext
    if (audioContext.state === 'suspended') void audioContext.resume()

    const now = audioContext.currentTime
    const isThemeToggle = button.classList.contains('theme-toggle')
    if (isThemeToggle && theme === 'light') {
      const chimeFrequencies = [880, 1320]
      chimeFrequencies.forEach((frequency, index) => {
        const chime = audioContext.createOscillator()
        const volume = audioContext.createGain()
        const start = now + index * 0.09

        chime.type = 'sine'
        chime.frequency.setValueAtTime(frequency, start)
        volume.gain.setValueAtTime(0.0001, start)
        volume.gain.exponentialRampToValueAtTime(0.035, start + 0.01)
        volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.55)
        chime.connect(volume)
        volume.connect(audioContext.destination)
        chime.start(start)
        chime.stop(start + 0.56)
      })
      return
    }

    const oscillator = audioContext.createOscillator()
    const volume = audioContext.createGain()

    oscillator.type = isThemeToggle ? 'triangle' : 'sine'
    oscillator.frequency.setValueAtTime(isThemeToggle ? 650 : 1100, now)
    oscillator.frequency.exponentialRampToValueAtTime(
      isThemeToggle ? 980 : 500,
      now + (isThemeToggle ? 0.11 : 0.035),
    )
    volume.gain.setValueAtTime(0.0001, now)
    volume.gain.exponentialRampToValueAtTime(isThemeToggle ? 0.035 : 0.045, now + 0.004)
    volume.gain.exponentialRampToValueAtTime(0.0001, now + (isThemeToggle ? 0.12 : 0.04))
    oscillator.connect(volume)
    volume.connect(audioContext.destination)
    oscillator.start(now)
    oscillator.stop(now + (isThemeToggle ? 0.12 : 0.04))
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // storage blocked, ignore
    }
  }, [theme])

  useEffect(() => {
    try {
      localStorage.setItem('button-sound', soundEnabled ? 'on' : 'off')
    } catch {
      // storage blocked, keep the preference for this visit
    }
  }, [soundEnabled])

  useEffect(() => {
    if (!showNotes || !isSupabaseConfigured) return undefined

    void loadVisitorPosts()
    const refresh = () => void loadVisitorPosts({ background: true })
    const unsubscribe = subscribeToVisitorPosts(refresh)
    const refreshOnReturn = () => {
      if (document.visibilityState === 'visible') refresh()
    }
    document.addEventListener('visibilitychange', refreshOnReturn)
    return () => {
      unsubscribe()
      document.removeEventListener('visibilitychange', refreshOnReturn)
      postsRequestRef.current += 1
    }
  }, [showNotes, loadVisitorPosts])

  useEffect(() => {
    if (!supabase) return undefined

    let active = true
    const updateOwner = (session) => {
      const signedInEmail = session?.user?.email?.trim().toLowerCase()
      setIsOwner(Boolean(ownerEmail && signedInEmail === ownerEmail))
    }

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (error) throw error
        if (active) updateOwner(data.session)
      })
      .catch((error) => {
        console.error('Unable to restore the owner sign-in session.', error)
        if (active) setOwnerAuthError('Could not restore owner sign-in. Please refresh and try again.')
      })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      updateOwner(session)
      setOwnerAuthMessage('')
      setOwnerAuthError('')
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!supabase) return undefined

    const channel = supabase
      .channel('public-visitor-notes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'visitor_notes' }, () => {
        void loadVisitorPosts()
      })
      .subscribe((status, error) => {
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          console.error('Live note updates are unavailable.', error ?? status)
        }
      })

    return () => {
      void supabase.removeChannel(channel)
    }
  }, [loadVisitorPosts])

  useEffect(() => {
    if (!windows.length) return undefined

    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setWindows((current) => {
        const topWindow = current.reduce((top, item) => item.z > top.z ? item : top)
        return current.filter((item) => item.id !== topWindow.id)
      })
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [windows.length])

  useEffect(() => {
    if (!showEmailThanks) return undefined

    const timeout = window.setTimeout(() => setShowEmailThanks(false), 4000)
    return () => window.clearTimeout(timeout)
  }, [showEmailThanks])

  const openPortfolio = () => {
    window.location.href = './portfolio.html'
  }

  const addNote = async (event) => {
    event.preventDefault()
    const message = noteText.trim()
    if (!message || isSubmittingPost) return

    setPostsError('')
    setIsSubmittingPost(true)
    try {
      const post = await createVisitorNote({
        message,
        author: noteAuthor.trim() || 'a visitor',
        color: visitorPosts.length % 3,
      })
      setVisitorPosts((current) => current.some((item) => item.id === post.id) ? current : [...current, post])
      setPostsStatus('ready')
      void loadVisitorPosts({ background: true })
      setNoteText('')
      setNoteAuthor('')
      setNotesTab('read')
    } catch (error) {
      console.error('Unable to publish visitor note.', error)
      setPostsError(error instanceof Error ? error.message : 'Could not publish your note. Please try again.')
    } finally {
      setIsSubmittingPost(false)
    }
  }

  const getCanvasPoint = (event) => {
    const canvas = doodleCanvasRef.current
    const bounds = canvas.getBoundingClientRect()
    return {
      x: (event.clientX - bounds.left) * (canvas.width / bounds.width),
      y: (event.clientY - bounds.top) * (canvas.height / bounds.height),
    }
  }

  const startDoodle = (event) => {
    const canvas = doodleCanvasRef.current
    const point = getCanvasPoint(event)
    const context = canvas.getContext('2d')
    context.beginPath()
    context.moveTo(point.x, point.y)
    context.strokeStyle = doodleColor
    context.lineWidth = doodleSize
    context.lineCap = 'round'
    context.lineJoin = 'round'
    isDrawingRef.current = true
    canvas.setPointerCapture(event.pointerId)
  }

  const drawDoodle = (event) => {
    if (!isDrawingRef.current) return
    const point = getCanvasPoint(event)
    const context = doodleCanvasRef.current.getContext('2d')
    context.lineTo(point.x, point.y)
    context.stroke()
  }

  const stopDoodle = () => {
    isDrawingRef.current = false
  }

  const clearDoodle = () => {
    const canvas = doodleCanvasRef.current
    if (!canvas) return
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
  }

  const pinDoodle = async () => {
    const canvas = doodleCanvasRef.current
    if (!canvas || isSubmittingPost) return
    const context = canvas.getContext('2d')
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
    let hasDrawing = false
    for (let index = 3; index < pixels.length; index += 4) {
      if (pixels[index] !== 0) {
        hasDrawing = true
        break
      }
    }
    if (!hasDrawing) {
      setPostsError('Draw something first, then pin your doodle.')
      return
    }

    setPostsError('')
    setIsSubmittingPost(true)
    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw new Error('Could not prepare your drawing. Please try again.')

      const post = await createVisitorDoodle(blob, visitorPosts.length % 3)
      setVisitorPosts((current) => current.some((item) => item.id === post.id) ? current : [...current, post])
      setPostsStatus('ready')
      void loadVisitorPosts({ background: true })
      clearDoodle()
      setNotesTab('read')
    } catch (error) {
      console.error('Unable to publish visitor drawing.', error)
      setPostsError(error instanceof Error ? error.message : 'Could not publish your drawing. Please try again.')
    } finally {
      setIsSubmittingPost(false)
    }
  }

  const sendOwnerSignInLink = async (event) => {
    event.preventDefault()
    if (!supabase || isSendingOwnerLink) return

    const email = ownerEmailInput.trim().toLowerCase()
    if (!ownerEmail || email !== ownerEmail) {
      setOwnerAuthError('Enter the owner email configured for this site.')
      setOwnerAuthMessage('')
      return
    }

    setOwnerAuthError('')
    setOwnerAuthMessage('')
    setIsSendingOwnerLink(true)
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: window.location.href },
      })
      if (error) throw error
      setOwnerAuthMessage('Check the owner email inbox for your sign-in link.')
    } catch (error) {
      console.error('Unable to send the owner sign-in link.', error)
      setOwnerAuthError(error instanceof Error ? error.message : 'Could not send the sign-in link. Please try again.')
    } finally {
      setIsSendingOwnerLink(false)
    }
  }

  const signOutOwner = async () => {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Unable to sign out the site owner.', error)
      setOwnerAuthError(error.message)
      return
    }
    setIsOwner(false)
    setOwnerAuthMessage('')
  }

  const removeVisitorPost = async (post) => {
    if (!isOwner) return
    setPostsError('')
    try {
      await deleteVisitorPost(post)
      setVisitorPosts((current) => current.filter((item) => item.id !== post.id))
      void loadVisitorPosts({ background: true })
    } catch (error) {
      console.error('Unable to delete visitor post.', error)
      setPostsError(error instanceof Error ? error.message : 'Could not delete the post. Please try again.')
    }
  }

  const openWindow = (entry, width, height, anchorElement) => {
    const offset = (windows.length % 5) * 24
    const shell = document.querySelector('.site-shell')
    const shellBounds = shell?.getBoundingClientRect()
    const anchorBounds = anchorElement?.getBoundingClientRect()
    const shellLeft = shellBounds?.left ?? 0
    const shellTop = shellBounds?.top ?? 0
    const shellWidth = shellBounds?.width ?? window.innerWidth
    const availableRight = window.innerWidth - (anchorBounds?.right ?? 0)
    const left = anchorBounds
      ? (availableRight >= width + 16
        ? anchorBounds.right - shellLeft + 12
        : anchorBounds.left - shellLeft - width - 12)
      : (window.innerWidth - width) / 2 + offset - shellLeft
    const top = anchorBounds
      ? Math.max(72, anchorBounds.top - shellTop - height - 12)
      : (window.innerHeight - height) / 2 + offset - shellTop
    const id = `portfolio-window-${nextWindowId.current++}`
    const z = ++nextWindowZ.current
    const key = entry.type === 'contact'
      ? 'contact'
      : entry.type === 'creative'
        ? `creative:${entry.category}`
        : `project:${entry.category}:${entry.number}`

    setWindows((current) => {
      if (current.some((item) => item.key === key)) {
        return current.map((item) => item.key === key ? { ...item, z } : item)
      }

      return [
        ...current,
        {
          id,
          key,
          entry,
          width,
          x: Math.max(8, Math.min(left, shellWidth - 80)),
          y: Math.max(72, top),
          z,
        },
      ]
    })
  }

  const openContact = () => {
    setShowEmailThanks(false)
    const width = Math.min(460, window.innerWidth - 16)
    openWindow({ type: 'contact' }, width, 540)
  }

  const openCreativeCategory = (category, anchorElement) => {
    const width = Math.min(640, window.innerWidth - 16)
    openWindow({ type: 'creative', category }, width, 420, anchorElement)
  }

  const openEntry = (entry, anchorElement) => {
    const width = Math.min(560, window.innerWidth - 16)
    openWindow({ ...entry, category: activeTab }, width, 400, anchorElement)
  }

  return (
    <div
      className="site-shell"
      onClickCapture={playButtonClick}
      style={{ '--campaign-banner': `url("${publicAsset('campaign-banner.jpg')}")` }}
    >
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Tatyana home">
          <SiteLogo />
          <span>Tatyana Toons</span>
        </a>
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☼' : '☾'}
        </button>
      </header>

      <main className="dashboard" id="top">
        <section className="hero-banner" aria-labelledby="hero-title">
          <div className="hero-character-area">
            <img
              className="hero-character character-animation"
              src={publicAsset(characterLoops.banner.src)}
              alt=""
              aria-hidden="true"
            />
          </div>
          <div className="hero-copy">
            <p className="eyebrow"><span /> art with purpose</p>
            <h1 id="hero-title">Hi! I'm <em>Tatyana.</em></h1>
            <div className="hero-social-links" role="group" aria-label="Social media">
              <a className="instagram-icon" href="https://www.instagram.com/tatyanatoons/" target="_blank" rel="noreferrer" aria-label="Tatyana Toons on Instagram">
                <InstagramIcon />
                Instagram
              </a>
              <a className="linkedin-icon" href={linkedInUrl} target="_blank" rel="noreferrer" aria-label="Tatyana Figuereo on LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM5 10h3v10H5zm5 0h3v1.4a3.7 3.7 0 0 1 3-1.6c2.5 0 3.5 1.6 3.5 4V20h-3v-5.6c0-1.2-.4-1.9-1.5-1.9s-2 .8-2 2V20h-3z" />
                </svg>
                LinkedIn
              </a>
              <button className="social-placeholder" type="button" disabled aria-label="TikTok" title="TikTok">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 3h3c.3 2.4 1.7 3.9 4 4.1v3a7.6 7.6 0 0 1-4-1.3v6.5a5.8 5.8 0 1 1-5.8-5.8v3a2.8 2.8 0 1 0 2.8 2.8z" />
                </svg>
                TikTok
              </button>
              <button className="social-placeholder" type="button" disabled aria-label="Behance" title="Behance">
                <span aria-hidden="true">Bē</span> Behance
              </button>
            </div>
            <p className="mission">
              I'm an illustrator, animator, and storyteller who loves combining art, creativity, and environmental science to tell meaningful stories and make a positive impact
            </p>
            <a className="portfolio-button" href="./portfolio.html">
              open my portfolio <span aria-hidden="true">↗︎</span>
            </a>
            <a className="resume-home-link" href="./resume.html">
              read my field notes résumé <span aria-hidden="true">↗︎</span>
            </a>
          </div>
        </section>

        <section className="content-panels" aria-label="Explore my work">
          <article className="content-panel about-panel">
            <AboutAnimation showFaq={showFaq} />
            <div className="panel-copy">
              <p className="eyebrow">{showFaq ? 'good to know' : 'a little introduction'}</p>
              <h2>{showFaq ? 'faq' : 'more about me'}<span>.</span></h2>
              {showFaq ? (
                <div className="faq-copy" role="region" aria-label="Frequently asked questions" tabIndex={0}>
                  <p><strong>What kinds of roles are you looking for?</strong><br />I’m interested in fieldwork, lab research, and public outreach. I’d be excited to monitor wildlife, help document specimens, or create educational materials for a conservation project.</p>
                  <p><strong>Is there a particular species you want to work with?</strong><br />I’m open to working with many kinds of organisms. I’m especially drawn to projects that help endangered species and vulnerable populations recover.</p>
                  <p><strong>What conservation research have you done?</strong><br />I’ve studied the anatomy and evolutionary relationships of harvestmen from Costa Rica. I also made scientific illustrations to document their features. You can read more on my <a href="./research.html">research page</a>.</p>
                  <p><strong>How would you use art in conservation?</strong><br />I’d use illustration to show details people might miss, animation to explain how a species depends on its habitat, and advertising to give people a clear way to help.</p>
                  <p><strong>Where can I see your work or get in touch?</strong><br />My <a href="./portfolio.html">portfolio</a> has examples of my illustration, animation, and campaign design. My <a href="./resume.html">field notes résumé</a> covers my research and fieldwork. If you have a project in mind, use the <strong>contact</strong> button to reach me.</p>
                </div>
              ) : (
                <p className="panel-description">
                  I’m looking for work that helps protect endangered species and gives vulnerable populations a chance to recover. I’m open to working with many kinds of organisms and taking on different roles, from fieldwork and lab research to the behind-the-scenes work that brings conservation to the public. I’d love to use illustration, animation, and advertising to make conservation science easier to understand and show people how they can help.
                </p>
              )}
            </div>
            <nav className="main-nav about-nav" aria-label="Main navigation">
              <button type="button" onClick={() => setShowFaq(false)}>about</button>
              <button type="button" onClick={() => setShowFaq(true)}>faq</button>
              <button type="button" onClick={() => setShowNotes(true)}>leave a note</button>
              <button type="button" onClick={openContact}>contact</button>
            </nav>
          </article>

          <section className="content-panel portfolio-panel" aria-label="Research, projects, and adventures">
            <div className="tab-list" role="tablist" aria-label="Portfolio categories">
              {Object.keys(portfolioTabs).map((tab) => (
                <button
                  key={tab}
                  id={`tab-${tab.toLowerCase()}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls="portfolio-tab-content"
                  onClick={() => {
                    setActiveTab(tab)
                    window.history.replaceState({ ...window.history.state, portfolioTab: tab }, '')
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div
              className="tab-content"
              id="portfolio-tab-content"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab.toLowerCase()}`}
              key={activeTab}
            >
              {portfolioTabs[activeTab].map((entry) => (
                entry.href ? (
                  <a
                    className="portfolio-entry portfolio-entry-with-photo"
                    key={entry.number}
                    href={entry.href}
                    aria-label={`Read ${activeTab.toLowerCase()} details: ${entry.title}`}
                  >
                    <img
                      className="entry-thumbnail page-transition-element"
                      style={{ '--page-transition-name': entry.transitionName }}
                      src={publicAsset(entry.image)}
                      alt=""
                    />
                    <span className="entry-copy"><span className="entry-title">{entry.title}</span><span className="entry-description">{entry.description}</span></span>
                    <span className="entry-arrow" aria-hidden="true">↗︎</span>
                  </a>
                ) : (
                  <button
                    className="portfolio-entry"
                    key={entry.number}
                    type="button"
                    onClick={(event) => openEntry(entry, event.currentTarget)}
                    aria-label={`Open ${activeTab.toLowerCase()} details: ${entry.title}`}
                  >
                    <span className="entry-number">{entry.number}</span>
                    <span className="entry-copy"><span className="entry-title">{entry.title}</span><span className="entry-description">{entry.description}</span></span>
                    <span className="entry-arrow" aria-hidden="true">↗︎</span>
                  </button>
                )
              ))}
            </div>
          </section>

          <section className="content-panel creative-panel" aria-labelledby="creative-title">
            <p className="eyebrow">things i love to make</p>
            <h2 id="creative-title">creative work<span>.</span></h2>
            <div className="creative-list">
              {Object.keys(creativeCategories).map((category) => (
                <button
                  className="creative-entry"
                  key={category}
                  type="button"
                  onClick={(event) => openCreativeCategory(category, event.currentTarget)}
                >
                  <span className="creative-icon" aria-hidden="true">
                    {category === 'Animations' ? '▶' : '✿'}
                  </span>
                  <span>{category}</span>
                  <span className="entry-arrow" aria-hidden="true">↗︎</span>
                </button>
              ))}
            </div>
          </section>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="site-footer-content">
          <a className="footer-brand" href="#top">Tatyana Toons</a>
          <div className="footer-social-links">
            <button
              className="sound-toggle"
              type="button"
              onClick={() => setSoundEnabled((current) => !current)}
              aria-label={`${soundEnabled ? 'Turn off' : 'Turn on'} button sounds`}
              aria-pressed={soundEnabled}
              title={`${soundEnabled ? 'Turn off' : 'Turn on'} button sounds`}
            >
              <MicrophoneIcon />
              <span className="sound-toggle-status" aria-hidden="true">{soundEnabled ? 'on' : 'off'}</span>
            </button>
            <button className="mail-link" type="button" onClick={openContact} aria-label="Open contact details">
              <MailIcon />
            </button>
          </div>
        </div>
      </footer>

      {showNotes && (
        <div className="notes-backdrop" role="presentation" onClick={(event) => {
          if (event.target === event.currentTarget) setShowNotes(false)
        }}>
          <section className="notes-board" role="dialog" aria-modal="true" aria-labelledby="notes-title">
            <header className="notes-board-header">
              <div>
                <p className="eyebrow">a little space to share</p>
                <h2 id="notes-title">leave a note<span>.</span></h2>
              </div>
              <button type="button" className="notes-close" onClick={() => setShowNotes(false)} aria-label="Close notes">×</button>
            </header>
            <div className="notes-owner-tools">
              {isOwner ? (
                <>
                  <span>Signed in as site owner</span>
                  <button type="button" onClick={signOutOwner}>sign out</button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setShowOwnerLogin((current) => !current)
                    setOwnerAuthError('')
                    setOwnerAuthMessage('')
                  }}
                  disabled={!isSupabaseConfigured || !ownerEmail}
                >
                  {showOwnerLogin ? 'close owner sign-in' : 'owner sign-in'}
                </button>
              )}
            </div>
            {showOwnerLogin && !isOwner && isSupabaseConfigured && (
              <form className="owner-login-form" onSubmit={sendOwnerSignInLink}>
                <label htmlFor="owner-email">Owner email</label>
                <div>
                  <input
                    id="owner-email"
                    type="email"
                    autoComplete="email"
                    value={ownerEmailInput}
                    onChange={(event) => setOwnerEmailInput(event.target.value)}
                    required
                  />
                  <button type="submit" className="note-submit" disabled={isSendingOwnerLink}>
                    {isSendingOwnerLink ? 'sending…' : 'send sign-in link'}
                  </button>
                </div>
              </form>
            )}
            {ownerAuthMessage && <p className="notes-status" role="status">{ownerAuthMessage}</p>}
            {ownerAuthError && <p className="notes-status notes-status--error" role="alert">{ownerAuthError}</p>}
            {!isSupabaseConfigured && (
              <p className="notes-status" role="status">
                Shared notes are not set up yet. The site owner needs to connect the Supabase project.
              </p>
            )}
            {isSupabaseConfigured && (
              <p className="notes-status">Pinned notes and doodles are public and visible on all devices.</p>
            )}
            <div className="notes-tabs" role="group" aria-label="Visitor notes">
              <button type="button" aria-pressed={notesTab === 'read'} className={notesTab === 'read' ? 'is-active' : ''} onClick={() => setNotesTab('read')}>read notes{postsStatus === 'ready' ? ` (${visitorPosts.length})` : ''}</button>
              <button type="button" aria-pressed={notesTab === 'write'} className={notesTab === 'write' ? 'is-active' : ''} onClick={() => setNotesTab('write')}>write a note</button>
              <button type="button" aria-pressed={notesTab === 'draw'} className={notesTab === 'draw' ? 'is-active' : ''} onClick={() => setNotesTab('draw')}>draw a doodle</button>
            </div>
            {notesTab === 'write' ? (
              <form className="note-form" onSubmit={addNote}>
                <label htmlFor="note-message">Your note or doodle</label>
                <textarea
                  id="note-message"
                  value={noteText}
                  onChange={(event) => setNoteText(event.target.value)}
                  placeholder="Write something sweet... or add a little ☆ doodle!"
                  maxLength={240}
                  required
                />
                <div className="note-form-footer">
                  <input
                    type="text"
                    value={noteAuthor}
                    onChange={(event) => setNoteAuthor(event.target.value)}
                    placeholder="your name (optional)"
                    maxLength={40}
                    aria-label="Your name (optional)"
                  />
                  <button type="submit" className="note-submit" disabled={!isSupabaseConfigured || isSubmittingPost}>
                    {isSubmittingPost ? 'pinning…' : 'pin it!'}
                  </button>
                </div>
              </form>
            ) : notesTab === 'draw' && (
              <div className="doodle-panel">
                <p className="doodle-help">Draw something tiny, silly, or sweet!</p>
                <canvas
                  ref={doodleCanvasRef}
                  className="doodle-canvas"
                  width="600"
                  height="300"
                  onPointerDown={startDoodle}
                  onPointerMove={drawDoodle}
                  onPointerUp={stopDoodle}
                  onPointerCancel={stopDoodle}
                  aria-label="Drawing area"
                />
                <div className="doodle-controls">
                  <label>color <input type="color" value={doodleColor} onChange={(event) => setDoodleColor(event.target.value)} /></label>
                  <label>brush <input type="range" min="2" max="14" value={doodleSize} onChange={(event) => setDoodleSize(Number(event.target.value))} /></label>
                  <button type="button" onClick={clearDoodle}>clear</button>
                  <button
                    type="button"
                    className="note-submit"
                    onClick={pinDoodle}
                    disabled={!isSupabaseConfigured || isSubmittingPost}
                  >
                    {isSubmittingPost ? 'pinning…' : 'pin doodle!'}
                  </button>
                </div>
              </div>
            )}
            {postsError && <p className="notes-status notes-status--error" role="alert">{postsError}</p>}
            {notesTab === 'read' && (
              <div className="notes-list" aria-live="polite">
                {postsStatus === 'loading' && <p className="notes-empty">Loading shared notes…</p>}
                {postsStatus === 'error' && (
                  <div className="notes-empty">
                    <p>{postsError || 'Could not load notes and drawings.'}</p>
                    <button type="button" onClick={() => void loadVisitorPosts()}>try again</button>
                  </div>
                )}
                {postsStatus === 'ready' && visitorPosts.map((post) => (
                  <article className={`sticky-note sticky-note-${post.color}`} key={post.id}>
                    {post.image ? (
                      <img className="sticky-doodle" src={post.image} alt="Visitor drawing" />
                    ) : (
                      <>
                        <p>{post.message}</p>
                        <span>By {post.author}</span>
                      </>
                    )}
                    {isOwner && (
                      <button
                        type="button"
                        className="sticky-note-delete"
                        onClick={() => void removeVisitorPost(post)}
                        aria-label={`Delete ${post.image ? 'drawing' : `note by ${post.author}`}`}
                        title="Delete this post"
                      >
                        ×
                      </button>
                    )}
                  </article>
                ))}
                {postsStatus === 'ready' && !visitorPosts.length && (
                  <p className="notes-empty">Be the first to leave a little kindness here!</p>
                )}
              </div>
            )}
          </section>
        </div>
      )}

      {windows.map((popup) => {
        const selectedEntry = popup.entry
        return (
          <Window
            key={popup.id}
            win={popup}
            title={selectedEntry.type === 'contact'
              ? 'contact'
              : selectedEntry.type === 'creative'
                ? selectedEntry.category
                : `${selectedEntry.category.toLowerCase()}: ${selectedEntry.title}`}
            width={popup.width}
            onClose={(id) => setWindows((current) => current.filter((item) => item.id !== id))}
            onFocus={(id) => {
              const z = ++nextWindowZ.current
              setWindows((current) => current.map((item) => item.id === id ? { ...item, z } : item))
            }}
            onMove={(id, x, y) => {
              setWindows((current) => current.map((item) => item.id === id ? { ...item, x, y } : item))
            }}
          >
          {selectedEntry.type === 'contact' ? (
            <div className="contact-window-content">
              <p className="detail-lead">I'd love to hear from you!</p>
              <dl className="contact-details">
                <div>
                  <dt>Email</dt>
                  <dd>{contactEmail}</dd>
                </div>
              </dl>
              <a
                className="contact-email-button"
                href={`mailto:${contactEmail}?subject=Hello%20Tatyana`}
                onClick={() => setShowEmailThanks(true)}
              >
                Send me an email
              </a>
              <h3>Open to</h3>
              <p>Illustration, animation, storytelling, and creative collaborations.</p>
              <img className="contact-illustration" src={publicAsset('tatyana-contact.png')} alt="Tatyana holding an envelope" />
            </div>
          ) : selectedEntry.type === 'creative' ? (
            <div className="artwork-gallery">
              <p className="detail-lead">A little gallery for my {selectedEntry.category.toLowerCase()}.</p>
              <div className="artwork-grid">
                {creativeCategories[selectedEntry.category].map((entry) => (
                  selectedEntry.category === 'Illustrations' ? (
                    <figure className="artwork-placeholder illustration-card" key={entry.src}>
                      <img className="artwork-image" src={publicAsset(entry.src)} alt={entry.alt} loading="lazy" />
                      <figcaption className="artwork-placeholder-label">{entry.title}</figcaption>
                    </figure>
                  ) : (
                    <div className="artwork-placeholder" key={entry.src}>
                      <video
                        className="artwork-image"
                        src={publicAsset(entry.src)}
                        aria-label={entry.title}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                      />
                    </div>
                  )
                ))}
              </div>
            </div>
          ) : selectedEntry.type === 'animation-gallery' ? (
            <div className="artwork-gallery">
              <p className="detail-lead">A selection of my character animation and mixed-media work.</p>
              <div className="artwork-grid animation-project-grid">
                {animationStudies.map((video) => (
                  <article className="animation-project-card" key={video.src}>
                    <video
                      className="artwork-image"
                      src={publicAsset(video.src)}
                      poster={video.poster ? publicAsset(video.poster) : undefined}
                      aria-label={video.title}
                      controls
                      muted
                      playsInline
                      preload={video.poster ? 'none' : 'metadata'}
                    />
                    <h3>{video.title}</h3>
                  </article>
                ))}
              </div>
            </div>
          ) : selectedEntry.category === 'Projects' && selectedEntry.number === '01' ? (
            <div className="project-detail">
              <img
                className="project-detail-image"
                src={publicAsset('project-one-spider.png')}
                alt="Illustrated project about the arrow-shaped Micrathena spider"
              />
              <section className="project-summary" aria-label="Project summary space">
                <h3>Summary</h3>
                <div className="project-summary-space" aria-hidden="true" />
              </section>
            </div>
          ) : (
            <>
              <p className="detail-lead">{selectedEntry.description}</p>
              <p>{selectedEntry.details}</p>
              <h3>{selectedEntry.category === 'Adventures' ? 'A few highlights' : 'Inside this project'}</h3>
              <ul>
                {selectedEntry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </>
          )}
          </Window>
        )
      })}
      {showEmailThanks && (
        <div className="email-thanks-toast" role="status">
          Thanks for reaching out!
        </div>
      )}
    </div>
  )
}

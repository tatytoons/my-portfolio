import { useRef, useState } from 'react'

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi)

export default function Window({ win, title, width, onClose, onFocus, onMove, children }) {
  const drag = useRef(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const onPointerDown = (e) => {
    onFocus(win.id)
    if (e.target.closest('button')) return

    const element = e.currentTarget.closest('.window')
    drag.current = {
      element,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      windowX: win.x,
      windowY: win.y,
      x: win.x,
      y: win.y,
    }
    element.classList.add('is-dragging')
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    const current = drag.current
    if (!current || current.pointerId !== e.pointerId) return

    const page = current.element.offsetParent ?? document.documentElement
    const bounds = page.getBoundingClientRect()
    // Keep enough of the title bar within the page container to grab it again.
    current.x = clamp(current.windowX + e.clientX - current.startX, 80 - width, bounds.width - 80)
    const maxY = current.element.offsetParent ? page.scrollHeight - 40 : window.innerHeight - 40
    current.y = clamp(current.windowY + e.clientY - current.startY, 0, maxY)
    current.element.style.translate = `${current.x - current.windowX}px ${current.y - current.windowY}px`
  }

  const onPointerUp = (e) => {
    const current = drag.current
    if (!current || current.pointerId !== e.pointerId) return

    onPointerMove(e)
    drag.current = null
    current.element.style.left = `${current.x}px`
    current.element.style.top = `${current.y}px`
    current.element.style.translate = 'none'
    current.element.classList.remove('is-dragging')
    current.element.classList.add('has-been-dragged')
    onMove(win.id, current.x, current.y)
  }

  return (
    <section
      className={`window${isFullscreen ? ' is-fullscreen' : ''}`}
      role="dialog"
      aria-label={title}
      style={{ left: win.x, top: win.y, width, zIndex: win.z }}
      onPointerDown={() => onFocus(win.id)}
    >
      <header
        className="titlebar"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <button
          type="button"
          className="fullscreen-btn"
          aria-label={`${isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'} for ${title}`}
          aria-pressed={isFullscreen}
          onClick={() => setIsFullscreen((fullscreen) => !fullscreen)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {isFullscreen ? (
              <path d="M5.5 2v3.5H2M10.5 2v3.5H14M2 10.5h3.5V14M14 10.5h-3.5V14" />
            ) : (
              <path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" />
            )}
          </svg>
        </button>
        <span className="titlebar-text">{title}</span>
        <button type="button" className="close-btn" aria-label={`close ${title}`} onClick={() => onClose(win.id)}>
          x
        </button>
      </header>
      <div className="window-body">{children}</div>
    </section>
  )
}

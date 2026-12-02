import Icon from './Icons.jsx'

export default function DesktopIcon({ id, label, active, onOpen }) {
  return (
    <button
      type="button"
      className={`desktop-icon${active ? ' is-open' : ''}`}
      onClick={() => onOpen(id)}
      aria-haspopup="dialog"
    >
      <Icon name={id} />
      <span className="icon-label">{label}</span>
    </button>
  )
}

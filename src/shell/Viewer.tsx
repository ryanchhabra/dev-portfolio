import { useEffect, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { styles, type StyleEntry } from '../registry'

export default function Viewer({ entry, children }: { entry: StyleEntry; children: ReactNode }) {
  const navigate = useNavigate()
  const i = styles.findIndex((s) => s.slug === entry.slug)
  const prev = styles[(i - 1 + styles.length) % styles.length]
  const next = styles[(i + 1) % styles.length]

  useEffect(() => {
    document.title = `${entry.num} ${entry.name} — Prototypes`
    window.scrollTo(0, 0)
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement
      if (t && /input|textarea/i.test(t.tagName)) return
      if (e.key === 'ArrowRight' || e.key === 'j') navigate(`/s/${next.slug}`)
      if (e.key === 'ArrowLeft' || e.key === 'k') navigate(`/s/${prev.slug}`)
      if (e.key === 'Escape') navigate('/prototypes')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [entry.slug, navigate, next.slug, prev.slug])

  return (
    <>
      {children}
      <nav className="viewer-bar" aria-label="Prototype navigation">
        <Link className="vb-btn" to={`/s/${prev.slug}`} aria-label="Previous prototype">←</Link>
        <Link className="vb-home" to="/prototypes">
          <span className="vb-num">{entry.num}</span>
          <span className="vb-name">{entry.name}</span>
        </Link>
        <Link className="vb-btn" to={`/s/${next.slug}`} aria-label="Next prototype">→</Link>
      </nav>
    </>
  )
}

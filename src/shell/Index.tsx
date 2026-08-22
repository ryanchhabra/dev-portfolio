import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import { styles } from '../registry'

export default function Index() {
  useEffect(() => {
    document.title = 'Portfolio Prototypes'
  }, [])
  return (
    <main className="idx">
      <header className="idx-head">
        <h1>Four portfolios.</h1>
        <p>
          Four dark, nav-driven portfolios — no scrolling; the nav swaps the view in place.
          Same placeholder content throughout. Open one, then use <kbd>←</kbd> <kbd>→</kbd> to move
          between them and <kbd>esc</kbd> to come back here.
        </p>
      </header>

      <ol className="idx-list">
        {styles.map((s) => (
          <li key={s.slug}>
            <Link to={`/s/${s.slug}`} className="idx-item">
              <span className="idx-num">{s.num}</span>
              <span className="idx-body">
                <span className="idx-name">{s.name}</span>
                <span className="idx-tag">{s.tagline}</span>
                <span className="idx-lineage">{s.lineage}</span>
              </span>
              <span className="idx-swatch" aria-hidden="true">
                {s.swatch.map((c) => (
                  <i key={c} style={{ background: c }} />
                ))}
              </span>
              <span className="idx-tone">{s.tone}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  )
}

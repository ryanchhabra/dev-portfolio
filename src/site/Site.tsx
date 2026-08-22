import './site.css'
import { useEffect, useRef } from 'react'
import {
  profile,
  projects,
  experience,
  skills,
  stats,
  techMarks,
} from '../content'
import TechMark from '../shell/TechMark'

const Arrow = () => (
  <span className="site-arrow" aria-hidden="true">
    ↗
  </span>
)

/** Adds `.site-in` to observed sections as they scroll into view. No-op (all
 * visible immediately) when the user prefers reduced motion. */
function useRevealOnScroll() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const targets = root.querySelectorAll<HTMLElement>('.site-observe')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((t) => t.classList.add('site-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('site-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return rootRef
}

export default function Site() {
  const rootRef = useRevealOnScroll()
  const firstName = profile.name.split(' ')[0]

  return (
    <div className="site" ref={rootRef}>
      <div className="site-container">
        <header className="site-header">
          <span className="site-wordmark">
            {firstName}
            <i>.</i>
          </span>
          <span className="site-avail">
            <i className="site-dot" />
            {profile.available}
          </span>
        </header>

        <main>
          {/* ---------------- hero ---------------- */}
          <section className="site-hero site-observe" aria-label="Introduction">
            <div className="site-hero-grid">
              <div className="site-tile site-t-intro">
                <p className="site-kicker">{profile.role}</p>
                <h1>{profile.name}</h1>
                <p>{profile.blurb}</p>
              </div>

              <div className="site-social-stack site-gs1">
                {profile.links.slice(0, 2).map((l) => (
                  <a key={l.label} className="site-tile site-t-social" href={l.href}>
                    {l.icon ? (
                      <TechMark name={l.icon} size={22} />
                    ) : (
                      <b className="site-mark-fallback">in</b>
                    )}
                    <span>{l.label}</span>
                  </a>
                ))}
              </div>

              <div className="site-social-stack site-gs2">
                {profile.links.slice(2, 4).map((l) => (
                  <a key={l.label} className="site-tile site-t-social" href={l.href}>
                    {l.icon ? (
                      <TechMark name={l.icon} size={22} />
                    ) : (
                      <b className="site-mark-fallback">in</b>
                    )}
                    <span>{l.label}</span>
                  </a>
                ))}
              </div>

              <div className="site-tile site-t-say">
                <p>Building tools people keep using.</p>
                <p className="site-sub">{profile.blurbShort}</p>
              </div>
            </div>
          </section>

          {/* ---------------- selected work ---------------- */}
          <section className="site-work site-observe" aria-label="Selected work">
            <div className="site-section-head">
              <h2>Selected work</h2>
              <span className="site-count">{projects.length} projects · 2023 — 2025</span>
            </div>
            <div className="site-work-grid">
              {projects.map((p, i) => (
                <a
                  key={p.id}
                  className={`site-tile site-proj site-linkcard site-proj-${i}`}
                  href={p.href}
                >
                  <span className="site-proj-idx">{p.index}</span>
                  <h3>
                    {p.title}
                    <em>{p.year}</em>
                  </h3>
                  <p>{p.blurb}</p>
                  <div
                    className="site-plate"
                    data-label={`Plate ${p.index} — ${p.title} — ${p.ratio}`}
                  />
                  <div className="site-chips">
                    {p.stack.map((s) => (
                      <i key={s}>{s}</i>
                    ))}
                  </div>
                  <div className="site-tile-foot">
                    <span className="site-metric">{p.metric}</span>
                    <Arrow />
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* ---------------- skills + stats ---------------- */}
          <section className="site-skills site-observe" aria-label="Skills and stats">
            <div className="site-skills-grid">
              <div className="site-tile site-t-marks">
                <p className="site-kicker">Most used</p>
                <div className="site-marks">
                  {techMarks.map((m) => (
                    <span key={m.key} title={m.label}>
                      <TechMark name={m.key} size={24} />
                    </span>
                  ))}
                </div>
              </div>

              <div className="site-tile site-t-stats">
                <p className="site-kicker">By the numbers</p>
                <div className="site-statgrid">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <strong>{s.value}</strong>
                      <span>{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- about / experience ---------------- */}
          <section className="site-about site-observe" aria-label="About">
            <div className="site-about-grid">
              <div className="site-tile site-t-bio">
                <h2>About</h2>
                <p>{profile.blurb}</p>
                <p>
                  Based in {profile.location}, working across the stack since{' '}
                  {profile.years.split(' — ')[0]}. Most of what I build is developer tooling
                  — the kind of software whose success looks like nobody mentioning it.
                </p>
                <div className="site-groups">
                  {skills.map((g) => (
                    <div key={g.group}>
                      <h4>{g.group}</h4>
                      <ul>
                        {g.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="site-tile site-t-exp">
                <p className="site-kicker">Experience</p>
                {experience.map((j) => (
                  <div className="site-exp-row" key={j.company}>
                    <div>
                      <b>{j.company}</b>
                      <em>
                        {j.role} — {j.note}
                      </em>
                    </div>
                    <time>{j.period}</time>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- contact ---------------- */}
          <section className="site-contact site-observe" aria-label="Contact">
            <div className="site-contact-grid">
              <div className="site-tile site-t-mail">
                <p className="site-kicker">Get in touch</p>
                <a className="site-maillink" href={`mailto:${profile.email}`}>
                  {profile.email}
                  <sup aria-hidden="true">↗</sup>
                </a>
                <span className="site-avail site-avail--inline">
                  <i className="site-dot" />
                  {profile.available} · {profile.location}
                </span>
              </div>

              <div className="site-tile site-t-links">
                <p className="site-kicker">Elsewhere</p>
                {profile.links.map((l) => (
                  <a className="site-linkrow" key={l.label} href={l.href}>
                    {l.label}
                    <em>{l.handle}</em>
                  </a>
                ))}
              </div>

              <div className="site-tile site-t-note">
                <p>
                  Best for a short brief and a rough timeline. I reply to everything within a
                  couple of working days.
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span className="site-footer-links">
            {profile.links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </span>
        </footer>
      </div>
    </div>
  )
}

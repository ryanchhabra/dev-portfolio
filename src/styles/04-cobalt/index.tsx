import { useState } from 'react'
import './style.css'
import TechMark from '../../shell/TechMark'
import { profile, projects, experience, stats, techMarks, navItems, type NavItem } from '../../content'

export default function Prototype() {
  const [active, setActive] = useState<NavItem>('Home')

  return (
    <div className="p-cobalt">
      <div className="cb-frame">
        <nav className="cb-nav" aria-label="Primary">
          <span className="cb-wordmark">{profile.initials}</span>
          <ul className="cb-nav-items">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className={`cb-nav-btn${active === item ? ' is-active' : ''}`}
                  aria-current={active === item ? 'page' : undefined}
                  onClick={() => setActive(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
          <a className="cb-cta" href={`mailto:${profile.email}`}>
            Book a call
          </a>
        </nav>

        <main className="cb-main">
          <div key={active} className="cb-view">
            {active === 'Home' && <HomeView />}
            {active === 'Work' && <WorkView />}
            {active === 'About' && <AboutView />}
            {active === 'Contact' && <ContactView />}
          </div>
        </main>
      </div>
    </div>
  )
}

function HomeView() {
  const pills = stats.slice(0, 4)
  return (
    <section className="cb-home" aria-label="Home">
      <div className="cb-home-left">
        <p className="cb-microlabel">{profile.role}</p>
        <h1 className="cb-headline">
          Hi! I&rsquo;m {profile.name}, building
          <br />
          <em className="cb-italic">Digital Experiences.</em>
        </h1>
        <p className="cb-blurb">{profile.blurb}</p>
        <div className="cb-home-actions">
          <a className="cb-btn cb-btn-fill" href="#work-view" onClick={(e) => e.preventDefault()}>
            View my work
          </a>
          <a className="cb-btn cb-btn-outline" href={`mailto:${profile.email}`}>
            Get in touch
          </a>
        </div>
      </div>

      <div className="cb-home-right">
        {/* Pills anchor to this wrapper (which hugs the plate), not to the whole
            column — otherwise negative offsets push them past the viewport. */}
        <div className="cb-plate-wrap">
          <div className="cb-plate">
            <span className="cb-plate-label">{profile.location}</span>
            <span className="cb-plate-sub">{profile.years}</span>
          </div>
          {pills.map((s, i) => (
            <div key={s.label} className={`cb-stat-pill cb-pill-${i}${i === 0 ? ' is-accent' : ''}`}>
              <span className="cb-stat-value">{s.value}</span>
              <span className="cb-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WorkView() {
  return (
    <section className="cb-work" aria-label="Work">
      <div className="cb-work-head">
        <p className="cb-microlabel">Selected work</p>
        <h2 className="cb-h2">Projects</h2>
      </div>
      <div className="cb-work-grid">
        {projects.map((p) => (
          <article className="cb-card cb-project-card" key={p.id}>
            <div className="cb-project-plate">
              <span>{p.index}</span>
              <span className="cb-plate-corner">↗</span>
            </div>
            <h3 className="cb-project-title">{p.title}</h3>
            <p className="cb-project-blurb">{p.blurb}</p>
            <ul className="cb-chip-row">
              {p.stack.map((s) => (
                <li className="cb-chip" key={s}>
                  {s}
                </li>
              ))}
            </ul>
            <p className="cb-metric">{p.metric}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function AboutView() {
  return (
    <section className="cb-about" aria-label="About">
      <div className="cb-card cb-about-prose">
        <p className="cb-microlabel">About</p>
        <h2 className="cb-h2">{profile.roleLong}</h2>
        <p className="cb-blurb">{profile.blurb}</p>
        <ul className="cb-exp-list">
          {experience.map((job) => (
            <li className="cb-exp-row" key={job.company}>
              <div className="cb-exp-main">
                <span className="cb-exp-company">{job.company}</span>
                <span className="cb-exp-role">{job.role}</span>
              </div>
              <span className="cb-exp-period">{job.period}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="cb-about-right">
        <div className="cb-card cb-tech-card">
          <p className="cb-microlabel">Toolkit</p>
          <div className="cb-tech-grid">
            {techMarks.map((t) => (
              <div className="cb-tech-item" key={t.key}>
                <TechMark name={t.key} size={22} />
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cb-card cb-stats-card">
          <p className="cb-microlabel">By the numbers</p>
          <div className="cb-stats-grid">
            {stats.map((s) => (
              <div className="cb-stat-block" key={s.label}>
                <span className="cb-stat-value cb-stat-big">{s.value}</span>
                <span className="cb-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactView() {
  return (
    <section className="cb-contact" aria-label="Contact">
      <div className="cb-card cb-contact-card">
        <p className="cb-microlabel">Contact</p>
        <h2 className="cb-h2">Let&rsquo;s build something.</h2>
        <a className="cb-contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul className="cb-chip-row cb-links-row">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a className="cb-chip cb-link-chip" href={l.href}>
                <span className="cb-link-label">{l.label}</span>
                <span className="cb-link-handle">{l.handle}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="cb-availability">
          <span className="cb-dot" aria-hidden="true" />
          {profile.available}
        </p>
        <p className="cb-closing">Based in {profile.location}. Usually replies within a day.</p>
      </div>
    </section>
  )
}

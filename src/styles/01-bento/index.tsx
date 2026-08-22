import './style.css'
import { useState, type ComponentType } from 'react'
import {
  profile,
  projects,
  experience,
  skills,
  stats,
  techMarks,
  navItems,
  type NavItem,
} from '../../content'
import TechMark from '../../shell/TechMark'

const Arrow = () => (
  <span className="arrow" aria-hidden="true">
    ↗
  </span>
)

function Home() {
  return (
    <div className="view home">
      <section className="tile t-intro">
        <p className="kicker">{profile.role}</p>
        <h1>{profile.name}</h1>
        <p>{profile.blurb}</p>
        <span className="avail">
          <i className="dot" />
          {profile.available}
        </span>
      </section>

      {/* two stacked pairs of small social tiles */}
      <div className="social-stack gs1">
        {profile.links.slice(0, 2).map((l) => (
          <a key={l.label} className="tile t-social" href={l.href}>
            {l.icon ? <TechMark name={l.icon} size={22} /> : <b className="mark-fallback">in</b>}
            <span>{l.label}</span>
          </a>
        ))}
      </div>

      <div className="social-stack gs2">
        {profile.links.slice(2, 4).map((l) => (
          <a key={l.label} className="tile t-social" href={l.href}>
            {l.icon ? <TechMark name={l.icon} size={22} /> : <b className="mark-fallback">in</b>}
            <span>{l.label}</span>
          </a>
        ))}
      </div>

      <section className="tile t-say">
        <p>Building tools people keep using.</p>
        <p className="sub">{profile.blurbShort}</p>
      </section>

      <section className="tile t-skills linkcard">
        <p className="kicker">Most used</p>
        <div className="marks">
          {techMarks.slice(0, 12).map((m) => (
            <span key={m.key} title={m.label}>
              <TechMark name={m.key} size={24} />
            </span>
          ))}
        </div>
        <div className="tile-foot">
          <span className="tile-label">
            <span>Toolkit</span>
            <strong>Skills</strong>
          </span>
        </div>
      </section>

      <section className="tile t-work">
        <div className="thumbs">
          <div className="plate" data-label={`plate 01 — ${projects[0].title} — 16:10`} />
          <div className="plate" data-label={`plate 02 — ${projects[1].title} — 16:10`} />
        </div>
        <div className="tile-foot">
          <span className="tile-label">
            <span>Showcase</span>
            <strong>Projects</strong>
          </span>
          <Arrow />
        </div>
      </section>

      <section className="tile t-hobby">
        <div className="plate plate--amber" data-label="plate 03 — personal work — 4:3" />
        <div className="tile-foot">
          <span className="tile-label">
            <span>Outside work</span>
            <strong>Writing</strong>
          </span>
          <Arrow />
        </div>
      </section>
    </div>
  )
}

function Work() {
  return (
    <div className="view work-view">
      <div className="view-head">
        <h2>Selected work</h2>
        <span className="count">{projects.length} projects · 2023 — 2025</span>
      </div>
      <div className="work-grid">
        {projects.map((p) => (
          <a key={p.id} className="tile proj linkcard" href={p.href}>
            <span className="proj-idx">{p.index}</span>
            <h3>
              {p.title}
              <em>{p.year}</em>
            </h3>
            <p>{p.blurb}</p>
            <div className="chips">
              {p.stack.map((s) => (
                <i key={s}>{s}</i>
              ))}
            </div>
            <div className="tile-foot">
              <span className="metric">{p.metric}</span>
              <Arrow />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

function About() {
  return (
    <div className="view about">
      <section className="tile t-bio">
        <h2>About</h2>
        <p>{profile.blurb}</p>
        <p>
          Based in {profile.location}, working across the stack since {profile.years.split(' — ')[0]}.
          Most of what I build is developer tooling — the kind of software whose success looks like
          nobody mentioning it.
        </p>
        <div className="groups">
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
      </section>

      <section className="tile t-stats">
        <p className="kicker">By the numbers</p>
        <div className="statgrid">
          {stats.map((s) => (
            <div key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="tile t-exp">
        <p className="kicker">Experience</p>
        {experience.map((j) => (
          <div className="exp-row" key={j.company}>
            <div>
              <b>{j.company}</b>
              <em>
                {j.role} — {j.note}
              </em>
            </div>
            <time>{j.period}</time>
          </div>
        ))}
      </section>
    </div>
  )
}

function Contact() {
  return (
    <div className="view contact">
      <section className="tile t-mail">
        <p className="kicker">Get in touch</p>
        <a className="maillink" href={`mailto:${profile.email}`}>
          {profile.email}
          <sup aria-hidden="true">↗</sup>
        </a>
        <span className="avail">
          <i className="dot" />
          {profile.available} · {profile.location}
        </span>
      </section>

      <section className="tile t-links">
        <p className="kicker">Elsewhere</p>
        {profile.links.map((l) => (
          <a className="linkrow" key={l.label} href={l.href}>
            {l.label}
            <em>{l.handle}</em>
          </a>
        ))}
      </section>

      <section className="tile t-note">
        <p>
          Best for a short brief and a rough timeline. I reply to everything within a couple of
          working days.
        </p>
      </section>
    </div>
  )
}

const views: Record<NavItem, ComponentType> = {
  Home,
  Work,
  About,
  Contact,
}

export default function Prototype() {
  const [view, setView] = useState<NavItem>('Home')
  const View = views[view]

  return (
    <div className="p-bento">
      <nav className="nav" aria-label="Sections">
        <span className="wordmark">
          {profile.name.split(' ')[0]}
          <i>.</i>
        </span>
        <ul className="nav-items">
          {navItems.map((item) => (
            <li key={item}>
              <button
                className="nav-btn"
                aria-current={view === item ? 'page' : undefined}
                onClick={() => setView(item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
        <a className="cta" href={`mailto:${profile.email}`}>
          Let&rsquo;s talk
        </a>
      </nav>

      <main className="stage">
        <View key={view} />
      </main>
    </div>
  )
}

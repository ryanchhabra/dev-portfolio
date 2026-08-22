import { useState } from 'react'
import './style.css'
import TechMark from '../../shell/TechMark'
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

function HomeView() {
  const [surname, ...rest] = profile.name.split(' ').reverse()
  const firstNames = rest.reverse().join(' ')
  return (
    <div className="p-panel-view p-panel-home">
      <section className="p-panel-col p-panel-col-left">
        <p className="p-panel-kicker">// hello, world</p>
        <h1 className="p-panel-name">
          {firstNames} <span className="p-panel-accent">{surname}</span>
        </h1>
        <p className="p-panel-role">&ldquo;{profile.role}&rdquo;</p>
        <a className="p-panel-link-row" href={`mailto:${profile.email}`}>
          <span>Get in touch</span>
          <span className="p-panel-arrow" aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="p-panel-col p-panel-col-mid" aria-hidden="true">
        <div className="p-panel-plate">
          <span>index / status</span>
        </div>
      </section>

      <section className="p-panel-col p-panel-col-right">
        {stats.slice(0, 2).map((s, i) => (
          <div className="p-panel-stat" key={s.label}>
            <p className="p-panel-stat-caption">{s.label}</p>
            <p className="p-panel-stat-value">{s.value}</p>
            {i === 0 && <div className="p-panel-hairline" />}
          </div>
        ))}
      </section>
    </div>
  )
}

function WorkView() {
  return (
    <div className="p-panel-view p-panel-work">
      <div className="p-panel-work-head">
        <p className="p-panel-kicker">// selected work</p>
        <h2 className="p-panel-work-title">Projects</h2>
      </div>
      <div className="p-panel-rows" role="list">
        {projects.map((p) => (
          <a className="p-panel-row" href={p.href} key={p.id} role="listitem">
            <span className="p-panel-row-index">{p.index}</span>
            <span className="p-panel-row-title">{p.title}</span>
            <span className="p-panel-row-blurb">{p.blurb}</span>
            <span className="p-panel-row-stack">{p.stack.join(' · ')}</span>
            <span className="p-panel-row-metric">{p.metric}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

function AboutView() {
  return (
    <div className="p-panel-view p-panel-about">
      <section className="p-panel-col p-panel-about-left">
        <p className="p-panel-kicker">// about</p>
        <p className="p-panel-prose">{profile.blurb}</p>
        <div className="p-panel-exp-list">
          {experience.map((job) => (
            <div className="p-panel-exp-row" key={job.company}>
              <div className="p-panel-exp-main">
                <span className="p-panel-exp-company">{job.company}</span>
                <span className="p-panel-exp-role">{job.role}</span>
              </div>
              <span className="p-panel-exp-period">{job.period}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="p-panel-col p-panel-about-right">
        <p className="p-panel-kicker">// stack</p>
        <div className="p-panel-marks">
          {techMarks.map((t) => (
            <div className="p-panel-mark" key={t.key}>
              <TechMark name={t.key} size={22} />
              <span>{t.label}</span>
            </div>
          ))}
        </div>
        <div className="p-panel-skills">
          {skills.map((g) => (
            <div className="p-panel-skill-group" key={g.group}>
              <p className="p-panel-skill-label">{g.group}</p>
              <p className="p-panel-skill-items">{g.items.join(' / ')}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function ContactView() {
  return (
    <div className="p-panel-view p-panel-contact">
      <section className="p-panel-col p-panel-contact-left">
        <p className="p-panel-kicker">// contact</p>
        <a className="p-panel-email" href={`mailto:${profile.email}`}>
          {profile.email} <span aria-hidden="true">↗</span>
        </a>
        <p className="p-panel-availability">
          <span className="p-panel-dot" aria-hidden="true" />
          {profile.available}
        </p>
      </section>
      <section className="p-panel-col p-panel-contact-right">
        {profile.links.map((l) => (
          <a className="p-panel-contact-row" href={l.href} key={l.label}>
            <span className="p-panel-contact-label">{l.label}</span>
            <span className="p-panel-contact-handle">{l.handle}</span>
          </a>
        ))}
      </section>
    </div>
  )
}

export default function Prototype() {
  const [active, setActive] = useState<NavItem>('Home')

  return (
    <div className="p-panel">
      <nav className="p-panel-nav" aria-label="Primary">
        <span className="p-panel-wordmark">{profile.initials}</span>
        <ul className="p-panel-nav-items">
          {navItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                className={`p-panel-nav-btn${active === item ? ' is-active' : ''}`}
                aria-current={active === item ? 'page' : undefined}
                onClick={() => setActive(item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
        <a className="p-panel-cta" href={`mailto:${profile.email}`}>
          Let&rsquo;s talk
        </a>
      </nav>
      <main className="p-panel-main" key={active}>
        {active === 'Home' && <HomeView />}
        {active === 'Work' && <WorkView />}
        {active === 'About' && <AboutView />}
        {active === 'Contact' && <ContactView />}
      </main>
    </div>
  )
}

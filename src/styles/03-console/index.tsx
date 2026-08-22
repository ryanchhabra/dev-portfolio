import { useState } from 'react'
import './style.css'
import TechMark from '../../shell/TechMark'
import {
  profile,
  projects,
  experience,
  techMarks,
  navItems,
  type NavItem,
} from '../../content'

function CodeTag({ text, className }: { text: string; className: string }) {
  return (
    <span className={`p-console-tag ${className}`} aria-hidden="true">
      {text}
    </span>
  )
}

function HomeView() {
  return (
    <div className="p-console-view p-console-home">
      <CodeTag text="<html>" className="p-console-tag-a" />
      <CodeTag text="<body>" className="p-console-tag-b" />
      <CodeTag text="<h1/>" className="p-console-tag-c" />
      <CodeTag text="</body>" className="p-console-tag-d" />
      <CodeTag text="</html>" className="p-console-tag-e" />

      <div className="p-console-home-left">
        <h1 className="p-console-headline">
          Hello,
          <br />
          I&rsquo;m Ryan,
          <br />
          <span className="p-console-mint">full-stack</span> engineer
        </h1>
        <p className="p-console-mono-role">// {profile.roleLong}</p>
        <div className="p-console-cta-row">
          <a className="p-console-btn" href="#">
            View my CV
          </a>
          <a className="p-console-link" href={`mailto:${profile.email}`}>
            Booking
          </a>
        </div>
      </div>

      <div className="p-console-home-right">
        <div className="p-console-plate">
          <span>render(&lt;Portfolio /&gt;)</span>
        </div>
        <div className="p-console-chips">
          {['React', 'Typescript', 'Nodedotjs'].map((k) => (
            <div className="p-console-chip" key={k}>
              <TechMark name={k} size={20} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function WorkView() {
  return (
    <div className="p-console-view p-console-work">
      <CodeTag text="<ul>" className="p-console-tag-a" />
      <CodeTag text="</ul>" className="p-console-tag-e" />
      <p className="p-console-dir-path">~/work $ ls -la projects/</p>
      <div className="p-console-listing">
        {projects.map((p) => (
          <a className="p-console-entry" href={p.href} key={p.id}>
            <div className="p-console-entry-main">
              <span className="p-console-entry-index">{p.index}</span>
              <span className="p-console-entry-name">{p.title}/</span>
              <span className="p-console-entry-dots" aria-hidden="true" />
              <span className="p-console-entry-year">{p.year}</span>
              <span className="p-console-entry-stack">{p.stack.join(' · ')}</span>
            </div>
            <p className="p-console-entry-blurb">{p.blurb}</p>
          </a>
        ))}
      </div>
    </div>
  )
}

function AboutView() {
  return (
    <div className="p-console-view p-console-about">
      <CodeTag text="<p>" className="p-console-tag-a" />
      <CodeTag text="</p>" className="p-console-tag-e" />
      <div className="p-console-about-top">
        <p className="p-console-prose">{profile.blurb}</p>
        <table className="p-console-table">
          <thead>
            <tr>
              <th>company</th>
              <th>role</th>
              <th>period</th>
            </tr>
          </thead>
          <tbody>
            {experience.map((job) => (
              <tr key={job.company}>
                <td>{job.company}</td>
                <td>{job.role}</td>
                <td>{job.period}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-console-marks-row">
        <p className="p-console-marks-label">// stack</p>
        <div className="p-console-marks">
          {techMarks.map((t) => (
            <div className="p-console-mark" key={t.key}>
              <div className="p-console-mark-chip">
                <TechMark name={t.key} size={18} />
              </div>
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactView() {
  return (
    <div className="p-console-view p-console-contact">
      <CodeTag text="<footer>" className="p-console-tag-a" />
      <CodeTag text="</footer>" className="p-console-tag-e" />
      <div className="p-console-kv">
        <div className="p-console-kv-row">
          <span className="p-console-kv-key">email:</span>
          <a className="p-console-kv-val is-link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        {profile.links.slice(0, 2).map((l) => (
          <div className="p-console-kv-row" key={l.label}>
            <span className="p-console-kv-key">{l.label.toLowerCase()}:</span>
            <a className="p-console-kv-val is-link" href={l.href}>
              {l.handle}
            </a>
          </div>
        ))}
        <div className="p-console-kv-row">
          <span className="p-console-kv-key">location:</span>
          <span className="p-console-kv-val">{profile.location}</span>
        </div>
        <div className="p-console-kv-row">
          <span className="p-console-kv-key">status:</span>
          <span className="p-console-kv-val is-mint">
            {profile.available}
            <span className="p-console-caret" aria-hidden="true">
              ▋
            </span>
          </span>
        </div>
      </div>
      <p className="p-console-email-big">{profile.email}</p>
    </div>
  )
}

export default function Prototype() {
  const [active, setActive] = useState<NavItem>('Home')

  return (
    <div className="p-console">
      <nav className="p-console-nav" aria-label="Primary">
        <span className="p-console-wordmark">
          <span className="p-console-mint">&lt;RC/&gt;</span> {profile.name}
        </span>
        <ul className="p-console-nav-items">
          {navItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                className={`p-console-nav-btn${active === item ? ' is-active' : ''}`}
                aria-current={active === item ? 'page' : undefined}
                onClick={() => setActive(item)}
              >
                &lt;{item}&gt;
              </button>
            </li>
          ))}
        </ul>
        <div className="p-console-nav-right">
          <a className="p-console-nav-text" href="#">
            LinkedIn
          </a>
          <a className="p-console-nav-text" href="#">
            GitHub
          </a>
          <a className="p-console-mail-btn" href={`mailto:${profile.email}`} aria-label="Email">
            @
          </a>
        </div>
      </nav>
      <main className="p-console-main" key={active}>
        {active === 'Home' && <HomeView />}
        {active === 'Work' && <WorkView />}
        {active === 'About' && <AboutView />}
        {active === 'Contact' && <ContactView />}
      </main>
    </div>
  )
}

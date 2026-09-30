import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  siNextdotjs,
  siReact,
  siTypescript,
  siTailwindcss,
  siPython,
  siFastapi,
  siSupabase,
  siAnthropic,
  siVercel,
  siVite,
  siReactrouter,
  siGithub,
  type SimpleIcon,
} from "simple-icons";
import LightRays from "./components/LightRays/LightRays";
import FloatIn from "./components/FloatIn";
import Reveal from "./components/Reveal";
import DevPanel, {
  type RaysConfig,
  type DelayConfig,
} from "./components/DevPanel";
import ScrollSpyNav from "./components/ScrollSpyNav";

function LocationIcon() {
  return (
    <svg
      className="meta-icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-7-7.58-7-12a7 7 0 1 1 14 0c0 4.42-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function EducationIcon() {
  return (
    <svg
      className="meta-icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12.5V17c0 1 2.5 2.5 6 2.5s6-1.5 6-2.5v-4.5" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      className="scroll-cue-arrow"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/** Renders a simple-icons brand mark in neutral, currentColor-inherited
 * ink rather than its real brand hex — 8 cards' worth of multicolored
 * logos would fight the site's monochrome-plus-one-accent palette. */
function TechMark({
  icon,
  className = "tech-pill-icon",
}: {
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      className="contact-card-icon-svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

/** simple-icons dropped its LinkedIn mark at LinkedIn's request, so this
 * is the brand glyph drawn by hand instead. */
function LinkedInIcon() {
  return (
    <svg
      className="contact-card-icon-svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zM6.782 20.452H3.555V9h3.227v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

interface TechTag {
  label: string;
  icon?: SimpleIcon;
}

/** A few real simple-icons brand hexes don't work as a hover color on
 * this dark background — Vercel/Next.js are pure black, Anthropic is
 * near-black, and Python's primary hex is blue even though people
 * associate it with its yellow half. Override just those by label
 * rather than the brand hex, everything else uses the real mark color. */
const TECH_COLOR_OVERRIDES: Record<string, string> = {
  Python: "#FFD43B",
  Vercel: "#FFFFFF",
  "Next.js": "#FFFFFF",
  "Claude API": "#D97757",
};

function pillColor(tag: TechTag): string | undefined {
  return TECH_COLOR_OVERRIDES[tag.label] ?? (tag.icon ? `#${tag.icon.hex}` : undefined);
}

interface WorkProject {
  title: string;
  description: string;
  /** Extra detail, only used on the double-wide featured cards. */
  bullets?: string[];
  featured?: boolean;
  url?: string;
  tech: TechTag[];
}

const WORK_PROJECTS: WorkProject[] = [
  {
    title: "Physics Tutoring — Homework & Grading Portal",
    featured: true,
    description:
      "The homework site for an AP Physics tutoring business, used by ~50 students. The tutor builds assignments, students turn in photos of their handwritten work, and the tutor grades it all in one place.",
    bullets: [
      "Assignments get built from a question bank I write as Markdown packs, with LaTeX for the math (KaTeX on the frontend)",
      "MCQs grade themselves the moment a student submits; FRQs go into a grading queue for the tutor",
      "Students upload phone photos of their work, which get compressed in the browser first, with a server-side fallback for iPhone HEIC files that won't convert client-side",
      "Built-in teacher/student messaging over Supabase Realtime, so feedback on an FRQ shows up right next to the submission",
    ],
    tech: [
      { label: "Next.js", icon: siNextdotjs },
      { label: "React", icon: siReact },
      { label: "TypeScript", icon: siTypescript },
      { label: "Tailwind CSS", icon: siTailwindcss },
      { label: "Supabase", icon: siSupabase },
      { label: "Vercel", icon: siVercel },
    ],
  },
  {
    title: "Physics Tutoring — Internal Ops Platform",
    featured: true,
    description:
      "The back-office side of the same business. It replaced the spreadsheet the tutor was using for scheduling, attendance, and billing, and it's teacher-only.",
    bullets: [
      "A cron job checks Gmail every 15 minutes for Venmo, PayPal, and Zelle payment emails and fuzzy-matches the sender to a parent. It only suggests matches, so nothing hits the ledger until the tutor confirms it",
      "Attendance comes in from Teams CSV exports. Students who show up to a group they're not in get flagged, so a makeup class doesn't get billed twice",
      "Monthly invoices get drafted automatically, with late fees the tutor can waive before anything goes out",
      "Has a Claude-powered console that can look up any data the tutor asks about, but it has to show the tutor any change it wants to make and wait for a yes",
    ],
    tech: [
      { label: "Next.js", icon: siNextdotjs },
      { label: "React", icon: siReact },
      { label: "TypeScript", icon: siTypescript },
      { label: "Tailwind CSS", icon: siTailwindcss },
      { label: "Python", icon: siPython },
      { label: "FastAPI", icon: siFastapi },
      { label: "Supabase", icon: siSupabase },
      { label: "Claude API", icon: siAnthropic },
      { label: "Vercel", icon: siVercel },
    ],
  },
  {
    title: "Physics Tutoring — Promotional Site",
    description:
      "Public-facing marketing site for the same tutoring business — static content linking out to the student/teacher portal.",
    tech: [
      { label: "Next.js", icon: siNextdotjs },
      { label: "TypeScript", icon: siTypescript },
    ],
  },
  {
    title: "Finance Dashboard",
    description:
      "A private dashboard replacing a spreadsheet for tracking a monthly allowance — categorized expenses, spendable balance, a 6-month spending trend, and an automatic month-end rollover of over/underspend.",
    tech: [
      { label: "Next.js", icon: siNextdotjs },
      { label: "React", icon: siReact },
      { label: "TypeScript", icon: siTypescript },
      { label: "Supabase", icon: siSupabase },
      { label: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    title: "Alpha Math",
    description:
      "Marketing site for Alpha Math, a free competitive-math enrichment program I founded in Redmond, WA — program info by grade band, a tutor directory, and a donation page routed through our fiscal sponsor, Junior Asha.",
    url: "https://alphamathredmond.github.io/",
    tech: [
      { label: "React", icon: siReact },
      { label: "TypeScript", icon: siTypescript },
      { label: "Vite", icon: siVite },
      { label: "Tailwind CSS", icon: siTailwindcss },
      { label: "React Router", icon: siReactrouter },
    ],
  },
  {
    title: "FTC 11138 — Robo Eclipse",
    description:
      "Team site for Robo Eclipse, my FIRST Tech Challenge robotics team — season competitions, a robot gallery, team roster, and an outreach section covering workshops across three countries and seminars with Microsoft and Boeing.",
    url: "https://ftc11138.github.io",
    tech: [
      { label: "React", icon: siReact },
      { label: "TypeScript", icon: siTypescript },
      { label: "Vite", icon: siVite },
      { label: "Tailwind CSS", icon: siTailwindcss },
      { label: "React Router", icon: siReactrouter },
    ],
  },
];

const INITIAL_RAYS: RaysConfig = {
  color: "#c7cbd1",
  speed: 0.4,
  lightSpread: 1.6,
  rayLength: 4,
  fadeDistance: 2,
  saturation: 0.9,
  noiseAmount: 0.08,
  distortion: 0,
};

const INITIAL_DELAYS: DelayConfig = {
  wordmark: 0,
  name: 200,
  role: 400,
  location: 500,
  education: 600,
  scrollCue: 700,
};

interface ExperienceEntry {
  title: string;
  org: string;
  period: string;
  location: string;
  category: string;
  description: string;
}

const EXPERIENCE_ITEMS: ExperienceEntry[] = [
  {
    title: "Intern",
    org: "AutoNest — Smart Home Automation",
    period: "2026 — Present",
    location: "Australia",
    category: "Internship",
    description:
      "Assist with design, installation, programming, and commissioning of smart home automation systems — lighting, climate, security, and entertainment — plus calibrating high-end home cinema AV processing.",
  },
  {
    title: "Software Lead",
    org: "FIRST Robotics FTC 11138",
    period: "2022 — 2026",
    location: "Redmond, WA",
    category: "Leadership",
    description:
      "Led software for an 11-student team, developing 50,000+ lines of Java across 4 robots (RoadRunner, FTCLib, PedroPathing, PurePursuit); won the Control Award at the WA State FTC Championship (2026).",
  },
  {
    title: "Software Engineering Intern",
    org: "Uniblox — E-commerce Insurance Startup",
    period: "2025",
    location: "Seattle, WA",
    category: "Internship",
    description:
      "Built web features and migrated the site architecture from a legacy framework to React + Vite, improving performance and UX.",
  },
  {
    title: "Club President",
    org: "Competitive Programming Club",
    period: "2022 — 2026",
    location: "Tesla STEM HS",
    category: "Leadership",
    description:
      "Organized weekly practice sessions on algorithms and problem-solving, and coached members for the USA Computing Olympiad.",
  },
  {
    title: "Freelance Drone Videographer",
    org: "Self-employed",
    period: "2024 — Present",
    location: "Seattle, WA",
    category: "Freelance",
    description:
      "Produce aerial footage for real estate and construction firms, marketing services via social media and referrals.",
  },
];

function App() {
  const [rays, setRays] = useState<RaysConfig>(INITIAL_RAYS);
  const [delays, setDelays] = useState<DelayConfig>(INITIAL_DELAYS);
  const [floatDuration, setFloatDuration] = useState(500);

  // The scroll cue disappears almost the instant scrolling starts — a tiny,
  // separate threshold, deliberately much quicker than a full section fade.
  const [hasScrolled, setHasScrolled] = useState(false);
  const frameRef = useRef(0);

  // Custom scroll progress bar (replaces the native scrollbar, see .scroll-
  // progress-track/.scroll-progress-fill in app.css): written straight to
  // the fill element's own style rather than through React state, so a
  // fast scroll doesn't trigger a re-render on every animation frame.
  const scrollFillRef = useRef<HTMLDivElement>(null);
  const scrollProgressFrameRef = useRef(0);
  const exitFadeFrameRef = useRef(0);

  // Which experience row (if any) is expanded. Driving grid-template-rows
  // from this directly (rather than CSS :hover + flexbox) guarantees the
  // total height is always exactly the container's height, since CSS Grid
  // fr units always sum to 100% of it by definition — there's no content
  // size or automatic-minimum-size fight to lose. That's only airtight if
  // .exp-list's own height is unambiguously definite, though — a height
  // arrived at via a flex-stretch chain left just enough wiggle room for
  // the browser to grow it by a few px anyway, so it's measured directly
  // off the education list and set as an explicit pixel height instead.
  const [openExpIndex, setOpenExpIndex] = useState<number | null>(null);
  const eduListRef = useRef<HTMLDivElement>(null);
  const [expListHeight, setExpListHeight] = useState<number>();

  useEffect(() => {
    const el = eduListRef.current;
    if (!el) return;
    const measure = () => setExpListHeight(el.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const onScroll = () => {
      if (frameRef.current) return;
      frameRef.current = requestAnimationFrame(() => {
        setHasScrolled(window.scrollY > 8);
        frameRef.current = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    const updateFill = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (scrollFillRef.current) {
        scrollFillRef.current.style.height = `${Math.min(1, Math.max(0, progress)) * 100}%`;
      }
    };

    const onScroll = () => {
      if (scrollProgressFrameRef.current) return;
      scrollProgressFrameRef.current = requestAnimationFrame(() => {
        updateFill();
        scrollProgressFrameRef.current = 0;
      });
    };

    updateFill();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (scrollProgressFrameRef.current) {
        cancelAnimationFrame(scrollProgressFrameRef.current);
      }
    };
  }, []);

  // Only the sliver of a section that's actually crossing the top of the
  // viewport fades — not the whole section's opacity — via a mask-image
  // gradient recomputed every frame from each element's own
  // getBoundingClientRect().top. The gradient's stops are expressed in
  // the element's own local coordinates, but re-solved every frame so the
  // fade band they produce always lines up with the same fixed viewport
  // band (0 to FADE_ZONE px from the top, where the wordmark sits) —
  // this fakes `mask-attachment: fixed`, which Chrome doesn't actually
  // support (confirmed earlier in this project). Applied directly to
  // .hero/.section elements only, so the fixed rays background and the
  // fixed wordmark are never touched — an earlier attempt used a fixed
  // gradient overlay in front of everything instead, which necessarily
  // painted over the rays too since it had to be opaque to hide text,
  // and a follow-up attempt faded each whole section's opacity, which
  // dimmed content that was still safely on-screen, not just the part
  // actually about to disappear.
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const FADE_ZONE = 150; // px from the top of the viewport where content fades

    const update = () => {
      document.querySelectorAll<HTMLElement>(".hero, .section").forEach((el) => {
        const top = el.getBoundingClientRect().top;
        const fadeInAt = -top;
        const opaqueAt = FADE_ZONE - top;
        const mask = `linear-gradient(to bottom, transparent ${fadeInAt}px, black ${opaqueAt}px)`;
        el.style.maskImage = mask;
        el.style.webkitMaskImage = mask;
      });
    };

    const onScroll = () => {
      if (exitFadeFrameRef.current) return;
      exitFadeFrameRef.current = requestAnimationFrame(() => {
        update();
        exitFadeFrameRef.current = 0;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (exitFadeFrameRef.current) {
        cancelAnimationFrame(exitFadeFrameRef.current);
      }
    };
  }, []);

  return (
    <main className="page">
      {/* Custom scroll progress bar, replacing the native scrollbar — see
          the scroll-progress effect above for how the fill height updates. */}
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-fill" ref={scrollFillRef} />
      </div>

      {/* fixed backdrop: covers the viewport at all times, unaffected by scroll */}
      <div className="rays" aria-hidden="true">
        <LightRays
          raysOrigin="top-left"
          raysColor={rays.color}
          raysSpeed={rays.speed}
          lightSpread={rays.lightSpread}
          rayLength={rays.rayLength}
          pulsating={false}
          fadeDistance={rays.fadeDistance}
          saturation={rays.saturation}
          followMouse={false}
          noiseAmount={rays.noiseAmount}
          distortion={rays.distortion}
        />
      </div>

      <FloatIn
        delay={delays.wordmark}
        durationMs={floatDuration}
        className="wordmark"
      >
        ryanchhab<span className="wordmark-dot">.</span>dev
      </FloatIn>

      <section className="hero" id="home">
        <div className="content">
          <FloatIn
            delay={delays.name}
            durationMs={floatDuration}
            className="name"
          >
            <h1 className="name-heading">
              Ryan <span className="accent-text">Chhabra</span>
            </h1>
          </FloatIn>

          <FloatIn
            delay={delays.role}
            durationMs={floatDuration}
            className="role"
          >
            <span className="role-bar" aria-hidden="true" />
            Full-stack Developer
          </FloatIn>

          <div className="meta-list">
            <FloatIn
              delay={delays.location}
              durationMs={floatDuration}
              className="meta-row"
            >
              <LocationIcon />
              Seattle, WA
            </FloatIn>
            <FloatIn
              delay={delays.education}
              durationMs={floatDuration}
              className="meta-row"
            >
              <EducationIcon />
              University of Washington — Computer Engineering &apos;30
            </FloatIn>
          </div>
        </div>

        <FloatIn
          delay={delays.scrollCue}
          durationMs={floatDuration}
          className="scroll-cue"
        >
          <span
            className="scroll-cue-inner"
            style={{ opacity: hasScrolled ? 0 : 1 }}
          >
            <span className="scroll-cue-label">Scroll</span>
            <ChevronDownIcon />
          </span>
        </FloatIn>
      </section>

      <section className="section" id="about">
        <Reveal>
          <p className="section-label">About Me</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-heading">Who am I?</h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="section-body">
            I'm a Computer Engineering student at the University of Washington.
            I've led software for a competitive FTC robotics team, shipped
            full-stack and AI-powered projects with Next.js, FastAPI, and the
            Claude API, and built a state science fair winning embedded systems
            project.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <p className="section-body">
            Right now I'm exploring further into AI/ML, workflow automation
            systems, and the software behind self-driving vehicles.
          </p>
        </Reveal>
      </section>

      <section className="section section--timelines" id="background">
        <Reveal>
          <p className="section-label">Background</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-heading">Education &amp; Experience</h2>
        </Reveal>

        <div className="timelines-grid">
          <div className="timeline-col">
            <Reveal delay={160}>
              <h3 className="timeline-col-heading">Education</h3>
            </Reveal>
            <div className="education-list" ref={eduListRef}>
              <Reveal delay={220}>
                <div className="education-item">
                  <div className="edu-header">
                    <h4>University of Washington</h4>
                    <p className="edu-years">2026 &ndash; 2030</p>
                    <p className="edu-degree">B.S. Computer Engineering</p>
                    <p className="edu-location">Seattle, WA</p>
                  </div>
                  <hr className="edu-divider" />
                  <p className="edu-courses">
                    Relevant Coursework: Calculus &amp; Linear Algebra, Data
                    Structures, Computer Systems &amp; Software Design,
                    Discrete Mathematics
                  </p>
                </div>
              </Reveal>
              <Reveal delay={280}>
                <div className="education-item">
                  <div className="edu-header">
                    <h4>Tesla STEM High School</h4>
                    <p className="edu-years">2022 &ndash; 2026</p>
                    <p className="edu-degree">High School Diploma</p>
                    <p className="edu-location">Redmond, WA</p>
                  </div>
                  <hr className="edu-divider" />
                  <p className="edu-courses">
                    Relevant Coursework: Data Structures, Computing in Java,
                    Calculus, Physics
                  </p>
                  <ul className="edu-awards">
                    <li>
                      1st Place &ndash; WA State Science &amp; Engineering
                      Fair, Embedded Systems (2024)
                    </li>
                    <li>
                      4th Place &ndash; Central Sound Regional Science &amp;
                      Engineering Fair, Embedded Systems (2024)
                    </li>
                    <li>
                      USA Computing Olympiad &ndash; Gold Division (2024)
                    </li>
                    <li>
                      WA State National Merit Scholarship Semifinalist (2025)
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="timeline-col timeline-col--exp">
            <Reveal delay={160}>
              <h3 className="timeline-col-heading">Experience</h3>
            </Reveal>
            <div
              className="exp-list"
              style={{
                height: expListHeight ? `${expListHeight}px` : undefined,
                gridTemplateRows: EXPERIENCE_ITEMS.map((_, i) =>
                  i === openExpIndex ? "minmax(0, 3fr)" : "minmax(0, 1fr)",
                ).join(" "),
              }}
            >
              {EXPERIENCE_ITEMS.map((item, i) => (
                <Reveal key={item.title} delay={220 + i * 40}>
                  <div
                    className={
                      i === openExpIndex ? "exp-row exp-row--open" : "exp-row"
                    }
                    data-category={item.category}
                    onMouseEnter={() => setOpenExpIndex(i)}
                    onMouseLeave={() => setOpenExpIndex(null)}
                  >
                    <div className="exp-row-header">
                      <div className="exp-row-title">
                        <h4>{item.title}</h4>
                        <span className="exp-org">{item.org}</span>
                      </div>
                      <span className="exp-period">{item.period}</span>
                    </div>
                    <div className="exp-row-details">
                      <div className="exp-row-details-inner">
                        <div className="exp-row-meta">
                          <div>
                            <span>Location</span>
                            <span>{item.location}</span>
                          </div>
                          <div>
                            <span>Type</span>
                            <span>{item.category}</span>
                          </div>
                        </div>
                        <p className="exp-row-desc">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--work" id="work">
        <Reveal>
          <p className="section-label">Work</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-heading">Projects</h2>
        </Reveal>
        <div className="work-grid">
          {WORK_PROJECTS.map((project, i) => {
            const CardTag = project.url ? "a" : "div";
            const cardLinkProps = project.url
              ? { href: project.url, target: "_blank", rel: "noreferrer" }
              : {};
            return (
              <Reveal
                key={project.title}
                delay={160 + i * 40}
                className={project.featured ? "work-grid-wide" : undefined}
              >
                <CardTag className="work-card" {...cardLinkProps}>
                  <div className="work-card-head">
                    <h3>{project.title}</h3>
                    {project.url && (
                      <span className="work-card-link" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </div>
                  <p className="work-card-desc">{project.description}</p>
                  {project.bullets && (
                    <ul className="work-card-bullets">
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  <div className="work-card-tech">
                    {project.tech.map((tag) => (
                      <span
                        className="tech-pill"
                        key={tag.label}
                        style={
                          {
                            "--pill-color": pillColor(tag),
                          } as CSSProperties
                        }
                      >
                        {tag.icon && <TechMark icon={tag.icon} />}
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </CardTag>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section section--contact" id="contact">
        <Reveal>
          <p className="section-label">Contact</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-heading">Get in touch</h2>
        </Reveal>
        <div className="contact-grid">
          <Reveal delay={160}>
            <a className="contact-card" href="mailto:ryan.chhabra@gmail.com">
              <span className="contact-card-icon">
                <MailIcon />
              </span>
              <span className="contact-card-label">Email</span>
              <span className="contact-card-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </Reveal>
          <Reveal delay={220}>
            <a
              className="contact-card"
              href="https://www.linkedin.com/in/ryan-chhabra-286502309/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-card-icon">
                <LinkedInIcon />
              </span>
              <span className="contact-card-label">LinkedIn</span>
              <span className="contact-card-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </Reveal>
          <Reveal delay={280}>
            <a
              className="contact-card"
              href="https://github.com/ryanchhabra"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-card-icon">
                <TechMark icon={siGithub} className="contact-card-icon-svg" />
              </span>
              <span className="contact-card-label">GitHub</span>
              <span className="contact-card-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <ScrollSpyNav variant="labels" />

      {import.meta.env.DEV && (
        <DevPanel
          rays={rays}
          onRaysChange={setRays}
          delays={delays}
          onDelaysChange={setDelays}
          floatDuration={floatDuration}
          onFloatDurationChange={setFloatDuration}
        />
      )}
    </main>
  );
}

export default App;

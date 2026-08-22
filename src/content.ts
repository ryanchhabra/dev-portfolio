// Shared placeholder content. Every prototype reads from here so the ten
// designs can be compared on form alone. Swap these values for real ones later.

export const profile = {
  name: 'Ryan Chhabra',
  initials: 'RC',
  role: 'Full-stack engineer',
  roleLong: 'Full-stack engineer building tools for the web',
  location: 'Toronto, ON',
  available: 'Open to new work',
  years: '2019 — present',
  blurb:
    'I build software end to end — interfaces people actually enjoy using, and the systems underneath that keep them fast. Currently focused on developer tooling and interface design.',
  blurbShort: 'I design and build software end to end, from interface to infrastructure.',
  email: 'hello@placeholder.dev',
  links: [
    { label: 'GitHub', href: '#', handle: '@placeholder', icon: 'Github' },
    { label: 'X', href: '#', handle: '@placeholder', icon: 'X' },
    // simple-icons no longer ships a LinkedIn mark; styles fall back to the label.
    { label: 'LinkedIn', href: '#', handle: '/in/placeholder', icon: '' },
    { label: 'Read.cv', href: '#', handle: '/placeholder', icon: 'Readdotcv' },
  ],
}

export type Project = {
  id: string
  index: string
  title: string
  year: string
  role: string
  blurb: string
  stack: string[]
  metric: string
  href: string
  ratio: string // aspect ratio hint for the image placeholder
}

export const projects: Project[] = [
  {
    id: 'meridian',
    index: '01',
    title: 'Meridian',
    year: '2025',
    role: 'Design & engineering',
    blurb:
      'A scheduling primitive for distributed teams. Collapses timezone math into a single draggable band so a meeting time is chosen by feel rather than arithmetic.',
    stack: ['TypeScript', 'React', 'Postgres'],
    metric: '14k monthly users',
    href: '#',
    ratio: '16 / 10',
  },
  {
    id: 'quarry',
    index: '02',
    title: 'Quarry',
    year: '2025',
    role: 'Lead engineer',
    blurb:
      'Full-text search over a decade of internal documents. Incremental indexer, sub-80ms median query, and a ranking model tuned on real click data.',
    stack: ['Rust', 'Tantivy', 'gRPC'],
    metric: '80ms median query',
    href: '#',
    ratio: '4 / 3',
  },
  {
    id: 'foundry',
    index: '03',
    title: 'Foundry',
    year: '2024',
    role: 'Solo project',
    blurb:
      'An opinionated build pipeline for small teams. One config file, reproducible outputs, and deploy previews that finish before you finish reading the diff.',
    stack: ['Go', 'Docker', 'Terraform'],
    metric: '40% faster builds',
    href: '#',
    ratio: '16 / 10',
  },
  {
    id: 'ledgerline',
    index: '04',
    title: 'Ledgerline',
    year: '2024',
    role: 'Engineering',
    blurb:
      'Double-entry accounting engine with an audit trail you can actually read. Every balance is reconstructable from the event log at any point in time.',
    stack: ['Elixir', 'Postgres', 'Phoenix'],
    metric: '$40M reconciled',
    href: '#',
    ratio: '4 / 3',
  },
  {
    id: 'atlas',
    index: '05',
    title: 'Atlas',
    year: '2023',
    role: 'Frontend lead',
    blurb:
      'A map interface for field crews working offline. Vector tiles cached to disk, conflict-free sync, and a control scheme designed for one gloved thumb.',
    stack: ['React Native', 'MapLibre', 'SQLite'],
    metric: 'Offline-first',
    href: '#',
    ratio: '3 / 4',
  },
  {
    id: 'signalbox',
    index: '06',
    title: 'Signalbox',
    year: '2023',
    role: 'Design & engineering',
    blurb:
      'Observability for people who are not on call. Turns a wall of metrics into three sentences about whether anything actually needs attention right now.',
    stack: ['Python', 'ClickHouse', 'D3'],
    metric: '2.1M events/day',
    href: '#',
    ratio: '16 / 10',
  },
]

export type Job = {
  company: string
  role: string
  period: string
  note: string
}

export const experience: Job[] = [
  { company: 'Northbound Labs', role: 'Senior engineer', period: '2024 — Now', note: 'Developer tooling and platform' },
  { company: 'Fieldwork', role: 'Full-stack engineer', period: '2022 — 2024', note: 'Maps, sync, and offline systems' },
  { company: 'Grayscale', role: 'Frontend engineer', period: '2020 — 2022', note: 'Design systems and web performance' },
  { company: 'Freelance', role: 'Engineer & designer', period: '2019 — 2020', note: 'Small teams, shipped products' },
]

export type Note = {
  title: string
  date: string
  kind: string
  excerpt: string
}

export const writing: Note[] = [
  {
    title: 'The cost of a fast interface',
    date: 'Mar 2026',
    kind: 'Essay',
    excerpt: 'Latency is a design material. What you spend it on says more than any style guide.',
  },
  {
    title: 'Notes on building a search index',
    date: 'Nov 2025',
    kind: 'Technical',
    excerpt: 'Six months of mistakes, compressed into the version I wish I had read first.',
  },
  {
    title: 'Against the dashboard',
    date: 'Jul 2025',
    kind: 'Essay',
    excerpt: 'Most dashboards answer a question nobody asked. A short argument for prose.',
  },
]

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'Rust', 'Go', 'Python', 'SQL'] },
  { group: 'Frontend', items: ['React', 'Vite', 'CSS', 'WebGL', 'Accessibility'] },
  { group: 'Backend', items: ['Postgres', 'Redis', 'gRPC', 'Event sourcing'] },
  { group: 'Infra', items: ['Docker', 'Terraform', 'CI/CD', 'Observability'] },
]

export const stats = [
  { label: 'Shipped projects', value: '24' },
  { label: 'Years building', value: '07' },
  { label: 'Open source', value: '11' },
  { label: 'Coffee / day', value: '03' },
]

// Tech marks rendered from `simple-icons` (real brand SVG paths, not approximations).
// `key` is the simple-icons export suffix: siReact -> 'React'.
export const techMarks = [
  { key: 'React', label: 'React' },
  { key: 'Typescript', label: 'TypeScript' },
  { key: 'Nodedotjs', label: 'Node.js' },
  { key: 'Postgresql', label: 'Postgres' },
  { key: 'Rust', label: 'Rust' },
  { key: 'Go', label: 'Go' },
  { key: 'Python', label: 'Python' },
  { key: 'Docker', label: 'Docker' },
  { key: 'Redis', label: 'Redis' },
  { key: 'Terraform', label: 'Terraform' },
  { key: 'Vite', label: 'Vite' },
  { key: 'Git', label: 'Git' },
]

export const navItems = ['Home', 'Work', 'About', 'Contact'] as const
export type NavItem = (typeof navItems)[number]

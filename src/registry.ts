import { lazy, type LazyExoticComponent, type ComponentType } from 'react'

export type StyleEntry = {
  slug: string
  num: string
  name: string
  tagline: string
  lineage: string
  tone: 'light' | 'dark'
  swatch: string[] // [bg, card, accent]
  Component: LazyExoticComponent<ComponentType>
}

export const styles: StyleEntry[] = [
  {
    slug: 'bento',
    num: '01',
    name: 'Bento',
    tagline: 'Asymmetric tiles, one amber statement. The whole site on one screen.',
    lineage: 'Reference 1 — the favourite',
    tone: 'dark',
    swatch: ['#0D0D0E', '#1A1A1C', '#E8A33D'],
    Component: lazy(() => import('./styles/01-bento')),
  },
  {
    slug: 'panel',
    num: '02',
    name: 'Panel',
    tagline: 'Hairline-divided panels, mono labels, big tabular stats. Architectural.',
    lineage: 'Reference 2 — DevMastery',
    tone: 'dark',
    swatch: ['#0A0A0B', '#101012', '#F4581F'],
    Component: lazy(() => import('./styles/02-panel')),
  },
  {
    slug: 'console',
    num: '03',
    name: 'Console',
    tagline: 'Monospace throughout, code tags as quiet decoration, mint accent.',
    lineage: 'Reference 5 — Clark Kent',
    tone: 'dark',
    swatch: ['#0B0C0B', '#141614', '#3DDC97'],
    Component: lazy(() => import('./styles/03-console')),
  },
  {
    slug: 'cobalt',
    num: '04',
    name: 'Cobalt',
    tagline: 'Deep navy, nested rounded cards, floating stat pills. Product-polished.',
    lineage: 'Reference 4 — Leo Carter',
    tone: 'dark',
    swatch: ['#0A0F1C', '#111827', '#3B82F6'],
    Component: lazy(() => import('./styles/04-cobalt')),
  },
]

export const bySlug = (slug?: string) => styles.find((s) => s.slug === slug)

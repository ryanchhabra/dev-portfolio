# Build brief v3 — dark, nav-driven, single-screen portfolios

Four prototypes. All share ONE register, taken from reference images the user collected:
**modern dark developer portfolio, card/tile based, one bright accent colour, a real nav
bar, and NO page scrolling** — the nav swaps the view in place.

Two earlier attempts were rejected: v1 (quiet print/editorial) and v2 (loud poster/brutalist).
This is the register the user actually wants. Do not drift back toward either. Read
`docs/REFERENCE.md` for what the reference images do.

## The shared shape — every prototype

1. **Single screen, no page scroll.** The root fills exactly `100vh` (use `height: 100vh`
   and `overflow: hidden` on the root) and the layout fits inside it at 1440×900 and
   1280×800. If a panel's content is too tall, THAT PANEL scrolls internally
   (`overflow-y: auto`), never the page. On narrow/short viewports (< 900px wide or
   < 700px tall) it is fine to relax to a normal scrolling column — do that gracefully.
2. **A nav bar is required.** Top of the screen: a wordmark on the left, nav items
   (`Home` `Work` `About` `Contact`) and one call-to-action on the right. Clicking a nav
   item swaps the content region — implement it with `useState<NavItem>` inside the
   component. The active item must be visibly marked. This replaces scrolling entirely.
   Import `navItems` / `NavItem` from `../../content`.
3. **All four views must be built** — Home, Work, About, Contact. Not just Home.
   Every view must fill the screen properly and feel like it belongs to the same design.
4. **Dark.** Near-black or deep-navy grounds. Slightly raised card surfaces. Warm or cool
   is your choice per style, but it must be genuinely dark, not mid-grey.
5. **Exactly one accent colour** per style, used sparingly and deliberately — one
   statement, the active nav item, one CTA. Not sprinkled over everything.
6. **Real brand marks only.** For tech logos use the provided component:
   `import TechMark from '../../shell/TechMark'` then `<TechMark name="React" size={22} />`
   (`color="brand"` for official colours, default inherits `currentColor`). Names come from
   `techMarks` in content.ts. NEVER hand-draw an approximation of a known logo, never use
   emoji, never use a generic icon set. Plain inline SVG is fine for arrows, dots, and rules.

## Hard NOs (these got earlier versions rejected)

- **No gradient washes.** No purple→blue hero, no glow, no neon shadow, no mesh gradient,
  no `filter: blur()` blobs. Flat fills only. A hairline 1px border at low alpha to suggest
  a card edge is fine. One reference image uses a purple glow — deliberately excluded.
- No emoji. No stock icon libraries. No fake 3D. No glassmorphism.
- **No portrait photograph of the user** — they will not have one. Do not leave a
  person-shaped hole. Tiles carry content, not a face.
- No scroll-triggered animation (there is no scrolling), no parallax, no springy easing.

## Motion

At most two ideas, both quiet and fast:
- the view swap (a 180–260ms cross-fade and/or 6–10px rise of the incoming panel), and
- a hover state on cards/rows (border brightening, a `↗` nudging, an accent shift).

Wrap everything in `@media (prefers-reduced-motion: reduce) { animation: none; transition: none; }`.

## Content

Import from `../../content`: `profile`, `projects`, `experience`, `writing`, `skills`,
`stats`, `techMarks`, `navItems`. Use all six projects in the Work view. Placeholders for
project imagery are flat tinted panels with a hairline border and a small label — they must
read as intentional, not as grey boxes.

## Files (exact)

For style `NN-slug`:
- `src/styles/NN-slug/index.tsx` — default-exports a React component, no props
- `src/styles/NN-slug/style.css` — imported at the top of index.tsx

## Hard technical rules

1. **CSS scoping.** Every selector MUST be nested under the root class `.p-<slug>`. All
   stylesheets load into one document; an unscoped `h1`, `a`, `body`, or `:root` rule
   corrupts the other prototypes. Declare custom properties on `.p-<slug>`, never `:root`.
2. Root element: a single `<div className="p-<slug>">` owning its own background and height.
3. TypeScript strict, React 19. Do not add dependencies (`simple-icons` is already there).
4. Semantic HTML: `nav`, `main`, `section`, `h1`–`h3`, `ul/ol`, `button` for view switching
   (real `<button>`, not a div), `a` for links. Every interactive element needs a visible
   `:focus-visible` state in the style's palette. Nav must be keyboard operable.
5. Body copy ≥14px with line-height ≥1.5 and genuinely readable contrast.
6. Zero horizontal overflow at any width. Test `document.documentElement.scrollWidth <= clientWidth`.

## Verify before finishing

- `npx tsc -b --noEmit` clean for your files
- every CSS selector starts with `.p-<slug>`
- all four views render and fit 1440×900 without page scroll

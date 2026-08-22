# Main site brief

This is no longer a prototype. Build the **real portfolio site**, derived from the Bento
prototype (`src/styles/01-bento/`), with the changes below.

The four existing prototypes stay exactly as they are and stay reachable — do not modify
`src/styles/**` or `src/shell/**` beyond the routing change described under "Routing".

## What carries over from Bento

- Dark ground with raised bento tiles: rounded (~20px), hairline borders, generous padding
- The small-label-above-big-label pattern (`Showcase` / **Projects**)
- The circular `↗` affordance on interactive tiles
- Real brand marks via `TechMark` (`import TechMark from '../shell/TechMark'`)
- `Instrument Sans` for UI text, `JetBrains Mono` for micro-labels

## What changes

1. **Accent is green, not amber.** Take Console's mint `#3DDC97` and use it as a *subtle
   gradient* rather than a flat fill — e.g. `linear-gradient(135deg, #3DDC97, #1FA97B)`.
   Define it once as a custom property and reuse it. It should appear on: the statement
   tile, the availability dot, hover accents, and the primary link. Nowhere else.
2. **One scrolling page.** No view-swapping, no `useState` for navigation. Sections stack
   vertically and the page scrolls normally. Remove `height: 100vh; overflow: hidden`.
3. **No nav bar.** No nav links anywhere. A small wordmark and an availability line at the
   very top is fine (it is not a nav). A minimal footer with the email and social links is fine.
4. **Whitespace on the outside.** Tiles must NOT run to the viewport edges. Use a centred
   container: `max-width: 1200px; margin-inline: auto;` with
   `padding-inline: clamp(1.25rem, 5vw, 3rem)`. There should be visible ground colour to the
   left and right of every tile at desktop widths.
5. **Subtle gradients and shadows throughout.** This is the delicate part — the user has
   repeatedly rejected "AI slop" gradients, so *subtle* is a hard requirement:
   - Card surfaces: a barely-there vertical gradient, e.g.
     `linear-gradient(180deg, #191919 0%, #141416 100%)` — under ~5% lightness difference.
   - Shadows: soft and low-contrast, e.g.
     `0 1px 2px rgba(0,0,0,0.4), 0 10px 30px -12px rgba(0,0,0,0.5)`. No coloured glow.
   - The green gradient is the only saturated one, and only on small surfaces (a statement
     tile, a rule, a dot, text via `background-clip: text`).
   - **Banned:** purple→blue washes, neon glow, mesh gradients, blurred colour blobs,
     `filter: blur()` decoration, gradient text on long passages, glassmorphism.
   If in doubt, make it more subtle.

## Page shape (top to bottom)

1. **Header strip** — wordmark left, availability line right. Not a nav.
2. **Hero bento cluster** — the intro tile (name, role, blurb), the social tiles, and the
   green statement tile. Keep the asymmetric bento arrangement; this is the part the user
   liked. It does not need to fit one screen any more, but it should fill roughly one.
3. **Selected work** — the six projects as bento tiles of *varying* sizes (not a uniform
   3×2 grid — vary spans so it reads as a bento wall). Each: plate placeholder, index,
   title, year, blurb, stack chips, metric, `↗`.
4. **Skills + stats** — the `techMarks` grid and the four `stats` as big tabular numbers.
5. **About / experience** — prose plus the `experience` rows.
6. **Contact** — the email large with the green gradient, `profile.links`, availability.
7. **Footer** — minimal.

## Routing

- `/` renders the new site (`src/site/Site.tsx`)
- `/prototypes` renders the existing picker page (currently at `/`)
- `/s/:slug` keeps rendering the prototypes, unchanged

Update `src/App.tsx` and the "back" link in `src/shell/Viewer.tsx` (which points at `/`)
so it returns to `/prototypes`. Also update the `esc` key handler in `Viewer.tsx`. Do not
otherwise change shell behaviour.

## Files

- `src/site/Site.tsx` — default-exported component, no props
- `src/site/site.css` — imported at the top of Site.tsx

Every selector in `site.css` must be scoped under the root class `.site`. Declare custom
properties on `.site`, never `:root`. Do not reuse any class name the shell owns (run
`npm run check:collisions`).

## Technical

- TypeScript strict, React 19, no new dependencies
- Content from `../content`: `profile`, `projects`, `experience`, `writing`, `skills`,
  `stats`, `techMarks`
- Semantic HTML: `header`, `main`, `section`, `h1`–`h3`, `footer`, real `a` elements.
  Visible `:focus-visible` on every interactive element.
- Body copy ≥15px, line-height ≥1.55, readable contrast
- Responsive: no horizontal overflow at any width from 320px up; bento collapses to fewer
  columns and finally one column on narrow screens
- Motion: at most two quiet ideas — a hover state on tiles, and optionally a gentle
  fade/rise as sections enter view (IntersectionObserver, opacity + ≤10px translate,
  ~500ms). Wrap all of it in `@media (prefers-reduced-motion: reduce)`.
- Leave ~5rem of bottom padding so the floating prototype switcher never covers the footer.

## Verify

- `npx tsc -b --noEmit` clean
- `npm run build` clean
- `npm run check:collisions` passes
- No horizontal overflow at 390px, 768px, 1440px

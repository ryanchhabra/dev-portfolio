# Portfolio prototypes — dark, nav-driven

Four single-screen dev-portfolio prototypes. No page scrolling: a nav bar swaps the view
(Home / Work / About / Contact) in place. All four render the same placeholder content
(`src/content.ts`) so they can be compared on form alone.

```bash
npm install
npm run dev        # http://localhost:5173
```

The index at `/` lists all four. Inside a prototype: `←` / `→` switch styles, `esc` returns.
The small floating pill in the bottom-right corner is the prototype switcher, not part of
any design.

## The four

| # | Name | Idea | Accent |
|---|------|------|--------|
| 01 | **Bento** | Asymmetric tiles; whole site on one screen | amber `#E8A33D` |
| 02 | **Panel** | Hairline-divided panels, big tabular stats | orange `#F4581F` |
| 03 | **Console** | Monospace, code tags as quiet decoration | mint `#3DDC97` |
| 04 | **Cobalt** | Nested rounded cards, floating stat pills | cobalt `#3B82F6` |

Derived from reference images collected in Notion — see `docs/REFERENCE.md`. Bento is
closest to the reference the user picked out.

## Rules these follow

See `docs/BRIEF.md`. In short: dark ground, exactly one accent colour per style, a real nav
bar, no page scroll, no gradient washes or glow, no emoji, no portrait photograph, and at
most two quiet motion ideas (the view swap and a hover state).

**Brand logos** come from `simple-icons` via `src/shell/TechMark.tsx`, which renders the
official SVG path data — no hand-drawn approximations. Two gotchas worth knowing:
the export is `siTypescript` (lowercase `s`), and **simple-icons no longer ships a LinkedIn
mark**, so `profile.links[].icon` is empty for LinkedIn and styles fall back to a text label.

## Structure

```
src/
  content.ts          shared placeholder data + techMarks + navItems
  registry.ts         the four styles, metadata and lazy imports
  shell/
    Index.tsx         the picker page (owns `main.idx`)
    Viewer.tsx        prototype switcher chrome
    TechMark.tsx      real brand marks from simple-icons
  styles/NN-slug/     index.tsx + style.css per prototype
```

### Adding or editing a prototype

Every selector in a prototype's `style.css` must be scoped under its root class
(`.p-bento`, `.p-panel`, …) — all stylesheets load into one document, so an unscoped rule
corrupts the others. For the same reason, avoid reusing class names the shell owns; the
shell's page-level selectors are qualified (`main.idx …`) to reduce the risk, and
`npm run check:collisions` scans for it.

To keep one and drop the rest: copy that folder out, un-scope the root class, and point it
at real content.

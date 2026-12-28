# CLAUDE.md — Agent instructions for glass-design-system

## Project overview

Glass 1.3: a frosted-glass design system for React 19+. Ships an ES module, a stylesheet and a Tailwind v4 bridge. Every surface is one material, drawn by one class (`.glass`), tuned by eleven CSS custom properties: `--glass-blur`, `--glass-opacity`, `--glass-saturation`, `--glass-glint`, `--glass-sheen`, `--glass-hue`, `--light-hue`, `--glass-roundness`, `--glass-padding`, `--glass-edge`, `--glass-shadow`. The house look (1.1) is petrol glass (hue 218) under apricot light (hue 52), set in Funnel Display and Funnel Sans, on the `tide` backdrop.

Dependents: the portfolio (theted/sundbergsolutions) and Snippets (theted/snippets). Both install from GitHub and pin a commit in their lockfile.

## Commands

```sh
npm install
npm run showcase        # docs site dev server (vite.showcase.config.ts)
npm run typecheck       # tsc --noEmit over src/, showcase included
npm test                # builds, then node --test over dist/ (test/dist.test.mjs; no dependencies)
npm run build           # dist/index.js + dist/glass.css, then copies tailwind.css and the fonts' licence
npm run build:types     # dist/*.d.ts (drops the stylesheet import from index.d.ts)
npm run build:showcase  # showcase-dist/, then scripts/check-showcase-css.mjs
```

Run `npm run build && npm run build:types` before committing; `dist/` is committed because consumers install from GitHub.

## Architecture

```
src/
├── index.ts                  ← Public API. Imports styles/index.css so the lib build emits dist/glass.css
├── utils.ts                  ← cx, PolymorphicProps, mergeRefs/useMergedRef, SpaceStep
├── match.ts                  ← How GlassCommand finds and ranks what you type
├── styles/
│   ├── index.css             ← Entry: @imports the files below (order matters)
│   ├── tokens.css            ← @layer theme: knobs, type steps, space, layout, radius, control heights, motion;
│   │                            colours on `:root, .glass-scope` so a nested hue recomputes them
│   ├── fonts.css             ← @layer theme: @font-face for the self-hosted woff2 in fonts/ (latin + latin-ext,
│   │                            from @fontsource-variable; `?no-inline` keeps the lib build from base64-ing them)
│   ├── base.css              ← @layer base: box-sizing, body, element resets, ::selection
│   ├── material.css          ← .glass (+ --subtle/--strong/--pad-*/--radius-*/--glow/--prism/--refract/--tilt/--reveal),
│   │                            @property --glass-x/-y/-hover/-angle
│   ├── type.css              ← .glass-display, -h1…-h4, -lede, -body, -small, -caption, -label, -code, -link, -prose
│   ├── layout.css            ← .glass-scope, -container, -section, -stack, -cluster, -grid, -split, -measure, -scroll, -sr-only
│   ├── controls.css          ← button, spinner, field, input/textarea/select, checkbox/radio, switch, slider,
│   │                            segmented, .glass-indicator
│   ├── display.css           ← badge, avatar, kbd, divider, nav, toast, progress, disclosure, table
│   ├── overlay.css           ← dialog, drawer (a dialog with glass-drawer too), command, popover, menu
│   ├── backdrop.css          ← .glass-backdrop: palettes in three families (fields, mesh, lit) × motion kinds ×
│   │                            shapes (.glass-backdrop__shape: orbs, halos, beams, shards) × grain/pattern,
│   │                            .glass-stage
│   ├── forced.css            ← What contrast themes (forced-colors) need: states said in system colours
│   └── tailwind.css          ← @theme inline reference bridge (copied to dist/, not bundled)
├── components/               ← One file per component (layout.tsx holds the five layout primitives)
├── hooks/                    ← useGlassPointer, useGlassReveal, useGlassIndicator; useGlassModal (internal: what dialog,
│                               drawer and command dialog share)
└── showcase/                 ← The docs site (not shipped)
    ├── App.tsx               ← Routes; applies the theme knobs to :root via glassVars()
    ├── site/                 ← Header, Footer, ThemeControls, Knobs, presets, theme state and its code (themeCode.ts),
    │                           Page/Section/PropsTable, Code, Demo, registry
    ├── docs/                 ← Component page data (surfaces, forms, overlays, system), DOCS/GROUPS in index.ts
    ├── demos/<component>/    ← One file per demo; icons.tsx is shared
    ├── examples/             ← Whole screens (SignIn, Settings, …)
    ├── pages/                ← Home, GetStarted, Foundations, ComponentsIndex, ComponentPage, Examples, Backdrops,
    │                           Playground (the look as a link: /playground?hue=160&palette=forest)
    └── studio/               ← /studio: a whole app, outside the site's own header. studio.webp is its picture on Examples
```

## Key conventions

- **CSS first.** Every component is a class in `src/styles/`; React components only compose class names, wire ARIA and add behaviour. If something can be CSS (focus, hover, states via `aria-*`/`data-*`), it is CSS.
- **Layers.** Tokens in `@layer theme`, resets in `@layer base`, components in `@layer components`. tokens.css declares `@layer theme, base, components, utilities;` first. Never write unlayered rules in the library.
- **Colour:** OKLCH, derived from `--glass-hue` (cool) and `--light-hue` (warm). Use tokens; when a component needs a one-off alpha, write `oklch(… var(--glass-hue) / a)`. Colour tokens live on `:root, .glass-scope`; a token that depends on a hue must go there too.
- **Cool glass, warm light:** only things that catch the light are warm: rim glints, focus rings, the primary button, switched-on controls, the slider and progress fill. Never the light's colour as decoration.
- **Light is optional:** nothing may need a light source. Backdrops are deep, smooth colour; only the three lit palettes (dusk, dawn, lagoon) have a sun. Fields palettes screen their colour onto the dark; mesh palettes (`--_blend: normal`) paint it over each other with no dark between. The rim glint scales to nothing with `--glass-glint`; `--glass-sheen` sets the whole hover response (the sheen and the rim's lift), so at 0 hovering changes nothing. Backdrop fields are huge and soft (one bell-curve falloff), and their motion is large and slow.
- **The material:** `.glass` draws the rim (`::before`, on the 1px edge, z-index 1) and the sheen (`::after`, z-index −1 in the isolated pane). Consumers can't use `::before`/`::after` on a `.glass` element. Pointer state is written by `useGlassPointer` straight to the element; `--glass-hover` comes from CSS `:hover`. Never React state on pointer move.
- **Intensity tiers:** `subtle` (regions, rows), `medium` (cards; default), `strong` (dialogs, popovers, focused forms). Never a thinner pane on a thicker one.
- **Fixed inside glass:** `backdrop-filter` makes a containing block, so `position: fixed` inside a pane is pinned to the pane. Toasts portal to `document.body`; dialogs and popovers use the top layer.
- **Polymorphic components** (`GlassPanel`, `GlassButton`, `GlassMenuItem`, layout) take `as` and use `PolymorphicProps<E, Own>` so the rendered element's props stay typed. `ref` is a plain prop (React 19).
- **Events:** native controls (input, textarea, select, checkbox, radio) keep native `onChange`; custom controls (switch, slider, segmented) call `onChange(value)`.
- **Spacing:** only `--space-1 2 3 4 6 8 12 16 24 32`, plus fluid `--space-gutter/section/panel/grid`. Layout components accept only `SpaceStep`. Big gaps hold small ones.
- **Radius:** `--radius-chip/field/card/panel/sheet/round`, plus `--radius-control` for buttons, tabs and segmented controls (rounded rectangles, not pills); nested corners concentric (inner = outer − padding).
- **Padding inside a component is times `--glass-padding`**, written where it's used: `padding: calc(var(--space-6) * var(--glass-padding))`. Never in a variable on `:root`: a custom property is worked out where it's declared, so setting the knob further down would change nothing. (That is why the hues, `--glass-roundness` and `--glass-shadow`, which do feed `:root` variables, need a `.glass-scope`.) Gaps between things, `--space-*` and page structure don't follow.
- **Controls share heights:** `--control-xs/sm/md/lg` for buttons, inputs, selects, segmented. A new control sets `--_h`, joins the two lists at the top of controls.css and uses `var(--_height)`: that adds the knob, the 24px floor and the 44px for fingers.
- **Knobs are neutral at their default.** 1 (or the default value) must give exactly the look there was before the knob. A new knob goes in tokens.css, `GlassConfig` (with its default and variable), `LIMITS` and `KNOBS` in the showcase, the theming docs and the README.
- **Motion:** `--ease-glass`, `--ease-spring`, `--ease-in-glass`; durations `--dur-1…4`. Motion answers a user action; `reveal` and backdrop motion are opt-in/ambient. Respect `prefers-reduced-motion`.
- **Contrast themes:** a state shown only by a tint or a gradient disappears under `forced-colors`. Say it in system colours in `forced.css`.
- **Backdrop motion is stepped:** `GlassBackdrop` rewrites the timing of its fields' CSS animations to ten steps a second (`STEPS_PER_BEAT`), because every frame they move makes every pane above blur again. Keep new motions slow enough for that, and leave shapes smooth.
- **Modals:** build them on `useGlassModal`; it has the traps handled (Escape twice, selecting text out of the pane, `cancel` from a file input, focus when one makes way for another).
- **Gradient sizes:** Chrome drops a `radial-gradient` whose size mixes lengths and percentages. Use one unit.
- **Type:** the fluid `--step--2 … --step-7` scale, nothing under 12px, sentence case, no tracked all-caps.
- **Writing:** comments and docs say what something does for the person using it, in plain sentences.

## Showcase conventions

- Every demo and example is a real file whose source is shown with `?raw` (see `site/registry.ts`). Demos import only from `'glass-design-system'` and `../icons` (or `../demos/icons`), use only library classes plus inline styles, and export a default component. Keep them copy-pasteable.
- Add a component page by adding an entry to a file in `docs/` (slug, intro, demos, props, css, guidelines). Pages and the index are generated from `DOCS`.
- Site CSS lives in `showcase.css` and uses only tokens. `showcase.css` imports `../styles/index.css` like a consumer would; `build:showcase` checks the bundle for library selectors.
- Browser checks: headless Chromium via Playwright renders the site (the repo has no Playwright of its own; borrow one from a sibling project and point it at a Chromium in `~/.cache/ms-playwright`); full-page screenshots break the fixed backdrop, so scroll and stitch instead.

## Guidelines for changes

- New component: CSS in the matching `styles/*.css` file, component in `components/`, export (and its types) from `src/index.ts`, a docs entry and at least one demo.
- Nothing goes away: `npm test` checks that every export, class and variable of 1.1 (`test/api-1.1.json`) is still in `dist/`.
- Keep `README.md` in step with the API.
- Keep `dist/` committed and rebuilt.

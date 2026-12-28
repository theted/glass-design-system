# Glass

**Cool glass, warm light.** A frosted-glass design system for React 19 where every surface is one material over deep, slowly moving colour, and eleven CSS variables tune all of it.

![The docs site's front page: the headline "Cool glass, warm light." beside glass panels holding a list, a music player, a segmented control, a switch and a toast, over a petrol and blue backdrop](docs/screenshot.webp)

Live docs, with every component, example and its source: **[glass.sundbergsolutions.se](https://glass.sundbergsolutions.se)**. Tune the knobs and copy the result in the [playground](https://glass.sundbergsolutions.se/playground), or see it all at work in [the studio](https://glass.sundbergsolutions.se/studio), a whole app.

![The Components page of the docs: glass tiles previewing the panel, backdrop, button, input, checkbox, switch, slider and segmented control](docs/screenshot-components.webp)

![The studio, a whole app built from the system: a sidebar with three annealing ovens, a big temperature reading over its cooling curve, a furnace gauge, a checklist, a radio and a table of glass pieces](docs/screenshot-studio.webp)

- **One material, one class.** `class="glass"` draws the tint, the rim that glints where it catches the light and the sheen that follows the pointer. The React components are thin, typed wrappers around classes like it, so the whole system also works in plain HTML.
- **Eleven knobs.** The glass (`--glass-blur`, `--glass-opacity`, `--glass-saturation`), the light on it (`--glass-glint`, `--glass-sheen`), the colours (`--glass-hue`, `--light-hue`) and the shape of things (`--glass-roundness`, `--glass-padding`, `--glass-edge`, `--glass-shadow`) are CSS custom properties. Set them on `:root`, on a sidebar, or with `<GlassProvider>`; every pane follows.
- **Light is optional.** Colour comes from the backdrop: twenty-one deep, smooth palettes (fields of colour, mesh gradients, and three with a low sun) with five kinds of slow motion, eleven patterns and four kinds of floating shape (orbs, halos, beams, shards). With `--glass-glint` and `--glass-sheen` at 0 nothing is lit at all.
- **Cool glass, warm light.** The glass, the ground and every neutral share one hue. Whatever catches the light is the only warm colour: glints, focus, the primary action, anything switched on.
- **No re-renders on mousemove.** The pointer light lives in registered CSS properties written straight onto the element. The browser interpolates them; React stays idle.
- **Built on the platform.** Dialogs are `<dialog>`, popovers use the `popover` attribute, form controls are the native elements. Focus, Escape, the top layer and form libraries just work.
- **Tokens all the way down.** OKLCH colour, a fluid type scale, a ten-step spacing scale, radius, elevation and motion tokens, plus a Tailwind v4 bridge that turns them into utilities.

## Install

```sh
npm install github:theted/glass-design-system
```

The build is committed to `dist/`, so there's nothing to configure.

## Set up

```tsx
// main.tsx: the stylesheet once, before your own CSS
import 'glass-design-system/styles';

// App.tsx
import { GlassBackdrop, GlassButton, GlassPanel } from 'glass-design-system';

export const App = () => (
  <>
    <GlassBackdrop fixed texture="grain" />
    <GlassPanel intensity="strong" glow>
      <h1 className="glass-h2">Hello, glass</h1>
      <GlassButton variant="primary">Get started</GlassButton>
    </GlassPanel>
  </>
);
```

Glass needs colour behind it: backdrop blur on a flat colour is just grey. `GlassBackdrop fixed` covers the viewport once and sits behind everything.

```tsx
<GlassBackdrop fixed palette="nebula" motion="swirl" texture={['grain', 'dots']} />

// Colour everywhere, slowly turning:
<GlassBackdrop fixed palette="opal" motion="swirl" texture="grain" />
```

| | |
|---|---|
| `palette` | Fields of colour in the dark: `tide` (default), `kiln`, `glacier`, `noir`, `abyss`, `graphite`, `nebula`, `orchid`, `ember`, `forest`, `aurora`, `fjord`. Mesh gradients, colour everywhere: `ink`, `velvet`, `jade`, `opal`, `bloom`, `reef`. With a low sun in `--light-hue`: `dusk`, `dawn`, `lagoon`. `tide`, `kiln`, `abyss`, `graphite` and `ink` follow `--glass-hue`. |
| `motion` | `true` (drift), `false`, or `'drift'`, `'swirl'`, `'breathe'`, `'flow'`, `'sway'`. All very large and slow; reduced motion holds still. |
| `texture` | `'grain'`, a pattern (`'dots'`, `'grid'`, `'lines'`, `'cross'`, `'waves'`, `'hex'`, `'rings'`, `'topo'`), or both as an array. |
| `speed`, `strength`, `fixed` | Seconds per beat (8), colour strength (1), cover the viewport. |

The stylesheet brings the fonts (Funnel Display, Funnel Sans, JetBrains Mono), the tokens in `@layer theme`, a few element defaults in `@layer base`, and every component in `@layer components`. Anything you write, Tailwind utilities included, overrides them without a specificity fight.

The fonts ship inside the package as woff2 files in `dist/fonts/`. Your bundler copies them next to your own assets, so they load from your origin and nothing waits on a font service before the first paint. A page downloads only the files it uses, usually the latin cuts of the display and body faces (about 125 kB together). To use other fonts, set `--font-display`, `--font-body` or `--font-code`; a family you replace is never downloaded.

## Components

| | |
|---|---|
| **Surfaces** | `GlassPanel` (the material, any element via `as`), `GlassBackdrop` (twenty-one palettes, five motions, four shapes, grain and eleven patterns) |
| **Actions** | `GlassButton` (primary, secondary, ghost, danger; four sizes; toggle, loading, icon) |
| **Forms** | `GlassField` (label, hint, error, wired up), `GlassInput` (with leading/trailing), `GlassTextarea`, `GlassSelect`, `GlassCheckbox`, `GlassRadio`, `GlassSwitch`, `GlassSlider`, `GlassSegmented` |
| **Navigation** | `GlassNav` (a pane glides to the link with `aria-current`) |
| **Overlays** | `GlassDialog`, `GlassDrawer` (from the right, the left or the bottom), `GlassCommand` and `GlassCommandDialog` (a command palette), `GlassPopover`, `GlassMenu`, `GlassMenuItem`, `GlassToast` |
| **Display** | `GlassTable` (sorts, scrolls or stacks), `GlassBadge`, `GlassKbd`, `GlassAvatar`, `GlassDivider`, `GlassProgress` (determinate or indeterminate), `GlassDisclosure` (native `<details>`; an accordion when they share a `name`) |
| **Layout** | `GlassContainer`, `GlassStack`, `GlassCluster`, `GlassGrid`, `GlassSplit` (gaps take only steps on the scale) |
| **Hooks** | `useGlassPointer`, `useGlassIndicator`, `useGlassReveal`, `useGlass` |

Polymorphic components keep the props of whatever they render as, typed:

```tsx
<GlassPanel as="form" onSubmit={save} intensity="strong">…</GlassPanel>
<GlassButton as={Link} to="/docs" variant="ghost">Docs</GlassButton>
<GlassPanel as={GlassCluster} gap={3} intensity="subtle">…</GlassPanel>
```

Every component has a page with live demos, props and its plain-CSS form at [glass.sundbergsolutions.se/components](https://glass.sundbergsolutions.se/components).

## A form, start to finish

```tsx
import { useState } from 'react';
import {
  GlassButton, GlassCluster, GlassField, GlassInput,
  GlassPanel, GlassStack, GlassTextarea, GlassToast,
} from 'glass-design-system';

export const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <>
      <GlassPanel as="form" intensity="strong" padding="lg"
        onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <GlassStack gap={6}>
          <GlassField label="Email" hint="Only used to reply.">
            <GlassInput type="email" autoComplete="email" required />
          </GlassField>
          <GlassField label="Message">
            <GlassTextarea rows={5} required />
          </GlassField>
          <GlassCluster justify="end">
            <GlassButton type="submit" variant="primary">Send message</GlassButton>
          </GlassCluster>
        </GlassStack>
      </GlassPanel>
      <GlassToast open={sent} onClose={() => setSent(false)}>Message sent.</GlassToast>
    </>
  );
};
```

`GlassField` gives the control its id, `aria-describedby` and `aria-invalid`. Native controls keep native events (`onChange={(e) => …}`), so form libraries work unchanged; custom controls (`GlassSwitch`, `GlassSlider`, `GlassSegmented`) hand you the value.

## A table and a palette

```tsx
<GlassPanel padding="none" radius="card">
  <GlassTable
    caption="Services"
    rowKey="port"
    rows={services}
    defaultSort={{ key: 'memory', direction: 'desc' }}
    narrow="stack"
    columns={[
      { key: 'name', header: 'Service', sortable: true },
      { key: 'memory', header: 'Memory', align: 'end', sortable: 'desc', cell: (s) => `${s.memory} MB` },
    ]}
  />
</GlassPanel>

<GlassCommandDialog
  open={open}
  onOpen={() => setOpen(true)}   // Ctrl+K and ⌘K; leave it out for no shortcut
  onClose={() => setOpen(false)}
  label="Search services"
  items={services.map((s) => ({ id: s.name, label: s.name, hint: `:${s.port}` }))}
  onSelect={(item) => show(item.id)}
/>
```

## Theming

```css
:root {
  --glass-blur: 40px;      /* how frosted */
  --glass-opacity: 0.66;   /* tint density, 0 clear → 1 smoked */
  --glass-saturation: 1;   /* how much colour comes through, 0 grey → 2 vivid */
  --glass-glint: 0.6;      /* how much rims catch the light, 0 unlit → 1 */
  --glass-sheen: 0.12;     /* how much a pane lights up on hover, 0 → 0.5 */
  --glass-hue: 218;        /* the glass, the ground, every neutral (petrol) */
  --light-hue: 52;         /* the light: glints, focus, the primary action (apricot) */
  --glass-roundness: 1;    /* scales every corner but the pill's: 0 square → 2 twice as round */
  --glass-padding: 1;      /* scales the space inside things: 0.5 tight → 2 airy */
  --glass-edge: 1px;       /* how thick the rim is: 0 none → 4px a slab */
  --glass-shadow: 1;       /* how far panes float: 0 flat → 2 high up */
}

.sidebar { --glass-opacity: 0.9; --glass-padding: 0.7; }
```

These are the defaults, so set only what you want to change. The two hues, the roundness and the shadow feed other variables, so for part of a page they need a provider or a wrapper with `class="glass-scope"`. The rest work on any element.

From React, a provider retunes its subtree (it renders a `display: contents` wrapper carrying the variables):

```tsx
<GlassProvider hue={160} lightHue={92} blur={24}>
  <Sidebar />
</GlassProvider>
```

`glassVars({ hue: 200 })` returns the same variables as an object, for `style` or `setProperty`.

### Padding

`--glass-padding` multiplies the space inside every component: panes, buttons, fields, table cells, menus, dialogs, drawers and toasts.

- **Heights follow at half the rate.** About half of a button's height is its text, and text doesn't shrink. So at 0.5 a 40px button is 30px, and at 1.5 it's 50px. A row of controls still lines up.
- **Nothing gets too small to press.** Controls stop at 24px. On a touch screen, anything under 1 makes them 44px tall instead of smaller.
- **The space between things stays.** Stacks, grids, sections and the `--space-*` steps belong to your layout; their `gap` is yours to set.

For one pane, `GlassPanel` takes a number as well as a step: `<GlassPanel padding={0.75}>` is three quarters of the medium step, and what's inside it keeps its own. For your own padding, multiply it the same way: `padding: calc(1rem * var(--glass-padding))`.

## Tailwind v4

```css
@import 'glass-design-system/styles';
@import 'tailwindcss';
@import 'glass-design-system/tailwind';
```

The bridge registers the tokens with `@theme inline reference`, so utilities read the live variables and follow the knobs: `text-muted`, `text-subtle`, `bg-well`, `border-line`, `text-light`, `font-display`, `text-step-2`, `p-panel`, `px-gutter`, `max-w-measure`, `rounded-card`, `shadow-2`, `ease-spring`, and the rest.

## Without React

Every component is a class first:

```html
<link rel="stylesheet" href="node_modules/glass-design-system/dist/glass.css" />

<article class="glass glass--strong glass--pad-lg glass--glow">
  <h1 class="glass-h2">Plain HTML</h1>
  <p class="glass-body">The material, the type and the controls are all classes.</p>
  <button class="glass-button glass-button--primary">It works</button>
</article>
```

Hover lights the rim in pure CSS; `useGlassPointer` (built into `GlassPanel`) makes the light follow the pointer.

## What it costs

Blur is redrawn whenever what's behind it changes, and a moving backdrop changes all the time. So `GlassBackdrop` moves its colour ten times a second instead of sixty: the steps are far too small to see, and the page does about a quarter of the work. The shapes (`orbs`, `halos`, `beams`, `shards`) have edges you can follow, so they still move smoothly. For less still, pass `motion={false}`: a backdrop that holds still costs nothing. In plain HTML the colour moves on every frame; add `glass-backdrop--still` if that’s too much.

## Foundations

- **Colour:** OKLCH throughout. Ground, three text steps (`--color-text`, `-muted`, `-subtle`), hairlines and fills, recessed wells, the light (`--color-light`, `-bright`, `-soft`, `--color-on-light`) and four status colours. All derived from the two hues.
- **Type:** a fluid scale `--step--2` (12px) to `--step-7` (57 → 107px); one class per role: `.glass-display`, `.glass-h1` … `.glass-h4`, `.glass-lede`, `.glass-body`, `.glass-small`, `.glass-caption`, `.glass-label`, `.glass-code`, `.glass-link`, `.glass-prose`.
- **Space:** `--space-1 2 3 4 6 8 12 16 24 32` on a 4px grid, named like Tailwind's steps, plus fluid `--space-gutter`, `--space-section`, `--space-panel`, `--space-grid`.
- **Shape:** `--radius-chip` 6, `-field` 10, `-card` 14, `-panel` 20, `-sheet` 26, `-round`, all but `-round` times `--glass-roundness`. Control heights `--control-xs/sm/md/lg` (28/34/40/48px) shared by buttons, fields and selects, before `--glass-padding`.
- **Depth:** three intensities of glass with `--elevation-1` … `-3`, all times `--glass-shadow`.
- **Motion:** `--ease-glass`, `--ease-spring`, `--ease-in-glass` and `--dur-1` … `-4` (140 → 1120ms). Reduced motion collapses them; reduced transparency makes glass solid; more contrast makes it denser; Windows' contrast themes get edges and states in the system's own colours.

## Develop

```sh
npm install
npm run showcase        # the docs site, with hot reload
npm run typecheck
npm test                # builds, then checks dist/: markup, sorting, search, the knobs, nothing gone since 1.1
npm run build           # dist/index.js, dist/glass.css, dist/tailwind.css
npm run build:types     # dist/*.d.ts
npm run build:showcase  # showcase-dist/, checked for missing library CSS
```

Commit `dist/` with your changes: consumers install straight from GitHub.

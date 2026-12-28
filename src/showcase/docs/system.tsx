import { GlassPanel, GlassProvider } from 'glass-design-system';
import { InlineCode } from '../site/Page';
import type { ComponentDoc } from './types';

export const SYSTEM: ComponentDoc[] = [
  {
    slug: 'theming',
    name: 'Theming',
    group: 'System',
    summary: 'Eleven knobs retune every pane: in CSS, or with a provider.',
    intro: (
      <>
        Eleven CSS custom properties: what the glass is like, how the light falls on it, the two colours, and the shape
        of things. Each does one job, so they combine freely, and at their defaults they change nothing. Set them on{' '}
        <InlineCode>:root</InlineCode> for the app, on an element for a region, or with{' '}
        <InlineCode>GlassProvider</InlineCode> from React. You don’t need a provider at all.
      </>
    ),
    imports: "import { GlassProvider, glassVars, useGlass } from 'glass-design-system';",
    thumb: (
      <span style={{ display: 'flex', gap: 6 }}>
        {[218, 160, 320].map((hue) => (
          <GlassProvider key={hue} hue={hue}>
            <GlassPanel glow radius="chip" padding="none" pointerLight={false} style={{ width: '2.5rem', height: '2.5rem' }} />
          </GlassProvider>
        ))}
      </span>
    ),
    demos: [
      { id: 'theming/Provider', title: 'Nested providers', description: 'Each provider retunes only its subtree.', layout: 'fill' },
      { id: 'theming/Padding', title: 'Tight, normal, airy', description: 'Padding scales the space inside things: panes, buttons, fields, cells, menus, dialogs. Heights follow at half the rate, since half of a button is its text. The space between things stays yours to set.', layout: 'fill' },
      { id: 'theming/Effects', title: 'Shape and depth', description: 'One knob moved in each. All of them start from the same pane.', layout: 'fill' },
      { id: 'theming/Light', title: 'Lit or unlit', description: 'Glint and sheen are the light. At 0, a pane is an even sheet of frosted glass with nothing catching it. Hover each pane.', layout: 'fill' },
      { id: 'theming/Css', title: 'Plain CSS', description: 'The hues, the roundness and the shadow feed other variables, so they need :root or .glass-scope. The rest work on any element.' },
    ],
    props: [
      {
        caption: 'GlassProvider (and glassVars, which returns the same as CSS variables)',
        rows: [
          { name: 'blur', type: 'number', default: '40', description: 'Backdrop blur in px. → --glass-blur' },
          { name: 'opacity', type: 'number', default: '0.66', description: 'Tint density, 0 clear → 1 smoked. → --glass-opacity' },
          { name: 'saturation', type: 'number', default: '1', description: 'How much of the colour behind comes through, 0 grey → 2 vivid. → --glass-saturation' },
          { name: 'glint', type: 'number', default: '0.6', description: 'How much the rim catches the light, 0 (an even, unlit edge) → 1. → --glass-glint' },
          { name: 'sheen', type: 'number', default: '0.12', description: 'How much a pane lights up under the pointer: the pool of light, and how far the rim brightens. 0 (hovering changes nothing) → 0.5. → --glass-sheen' },
          { name: 'hue', type: 'number', default: '218', description: 'Glass, ground and every neutral (OKLCH degrees). → --glass-hue' },
          { name: 'lightHue', type: 'number', default: '52', description: 'Glints, focus and the primary action. → --light-hue' },
          { name: 'roundness', type: 'number', default: '1', description: 'Scales every corner radius but the pill’s, 0 square → 2 twice as round. → --glass-roundness' },
          { name: 'padding', type: 'number', default: '1', description: 'Scales the space inside things, 0.5 tight → 2 airy. Controls never go under 24px; on a touch screen a tighter look makes them 44px instead. → --glass-padding' },
          { name: 'edge', type: 'number', default: '1', description: 'How thick the rim of a pane is, in px. 0 (no rim) → 4 (a slab). → --glass-edge' },
          { name: 'shadow', type: 'number', default: '1', description: 'How far panes float off what’s behind them, 0 flat → 2 high up. → --glass-shadow' },
        ],
      },
    ],
    css: `:root {
  --glass-blur: 32px;
  --glass-opacity: 0.75;
  --glass-glint: 0;   /* no light source: even rims */
  --glass-hue: 250;   /* bluer glass */
  --light-hue: 60;    /* oranger focus and actions */
}

.sidebar { --glass-opacity: 0.9; --glass-padding: 0.7; }`,
  },
  {
    slug: 'hooks',
    name: 'Hooks',
    group: 'System',
    summary: 'The pointer light, the gliding pane and the reveal, for your own elements.',
    intro: (
      <>
        The components are built from three hooks you can use directly. Each writes CSS variables or a data
        attribute straight onto your element; none of them re-render it.
      </>
    ),
    imports: "import { useGlassPointer, useGlassIndicator, useGlassReveal } from 'glass-design-system';",
    thumb: <GlassPanel prism radius="round" padding="none" style={{ width: '8rem', height: '2.5rem' }} />,
    demos: [
      { id: 'hooks/Pointer', title: 'useGlassPointer', description: 'The light follows the pointer across any .glass element.' },
      { id: 'hooks/Indicator', title: 'useGlassIndicator', description: 'The gliding pane, for tabs of your own.' },
      { id: 'hooks/Reveal', title: 'useGlassReveal', description: 'What GlassPanel’s reveal uses.', layout: 'fill' },
    ],
    props: [
      {
        rows: [
          { name: 'useGlassPointer(ref, enabled?)', type: 'void', description: 'Writes --glass-x, --glass-y and --glass-angle on pointer move, one write per frame.' },
          { name: 'useGlassIndicator(ref, selector)', type: 'void', description: 'Moves a .glass-indicator to the child matching selector; follows attribute changes, resizes and font loads.' },
          { name: 'useGlassReveal(ref, enabled?)', type: 'void', description: 'Sets data-reveal="pending", then "in" once the element scrolls into view.' },
          { name: 'useGlass()', type: 'GlassConfig', description: 'The nearest provider’s knobs, or the defaults.' },
        ],
      },
    ],
  },
];

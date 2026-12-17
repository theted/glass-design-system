import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  GLASS_PALETTES,
  GlassBackdrop,
  GlassBadge,
  GlassButton,
  GlassCluster,
  GlassGrid,
  GlassPanel,
  GlassSegmented,
  GlassStack,
} from 'glass-design-system';
import type { GlassMotion, GlassPalette, GlassShape, GlassTexture } from 'glass-design-system';
import { CodeBlock } from '../site/Code';
import { InlineCode, Page, PageHeader, Section } from '../site/Page';
import { useTheme } from '../site/theme';

const capitalise = (s: string) => s[0].toUpperCase() + s.slice(1);

const ABOUT: Record<GlassPalette, string> = {
  tide: 'Petrol and deep-sea blue, a sea-green undertone. The house look; follows --glass-hue.',
  kiln: 'Deep cobalt into violet. The first house look; follows --glass-hue, best around 262.',
  glacier: 'Pale, cold meltwater blues: the brightest of the fields.',
  noir: 'No colour at all: black, and a little smoke.',
  abyss: 'Almost nothing, for apps where content leads. Follows --glass-hue.',
  graphite: 'Charcoal with a trace of --glass-hue. For monochrome apps and photographs.',
  nebula: 'Magenta and cyan clouds adrift in indigo.',
  orchid: 'Violet and magenta, velvet dark.',
  ember: 'Dark above, deep reds glowing up from below.',
  forest: 'Pine and moss, deep in the woods.',
  aurora: 'Green, cyan and magenta curtains over a dark sky.',
  fjord: 'Quiet blues in long horizontal bands.',
  ink: 'Blue-black ink: indigo, petrol and plum. Follows --glass-hue.',
  velvet: 'Wine, plum and aubergine.',
  jade: 'Jade, petrol and pine.',
  opal: 'The inside of a shell: teal, blue, violet and rose, all of them dark.',
  bloom: 'Petals at night: rose, peach and mauve.',
  reef: 'Warm coral growing out of cold water.',
  dusk: 'A violet sky over a rose horizon, the sun going down.',
  dawn: 'Lilac and rose under a pale gold sun, peach low on the left.',
  lagoon: 'Shallow turquoise over deep blue under a high, pale sun.',
};

const FAMILIES: { id: string; title: string; lede: string; palettes: GlassPalette[] }[] = [
  {
    id: 'palettes',
    title: 'Fields of colour',
    lede: 'Colour glowing out of the dark. Each palette has its own layout: curtains for aurora, embers rising for ember, long bands for fjord.',
    palettes: ['tide', 'kiln', 'glacier', 'noir', 'abyss', 'graphite', 'nebula', 'orchid', 'ember', 'forest', 'aurora', 'fjord'],
  },
  {
    id: 'mesh',
    title: 'Mesh',
    lede: 'Colour everywhere: a field in each corner, painted over each other instead of glowing, so every colour blends into the next with no dark between. Nothing here reads as a light.',
    palettes: ['ink', 'velvet', 'jade', 'opal', 'bloom', 'reef'],
  },
  {
    id: 'lit',
    title: 'With a sun',
    lede: 'The only three palettes with a light source: a low, very soft sun in the top right, the corner a rim’s glint rests in. Its hue follows --light-hue, and its halo turns through rose into violet so it meets cool colour without greying. Raise --glass-glint with them, so the rims agree.',
    palettes: ['dusk', 'dawn', 'lagoon'],
  },
];

const MOTIONS: { motion: GlassMotion; palette: GlassPalette; about: string }[] = [
  { motion: 'drift', palette: 'tide', about: 'Each field wanders and settles back. The default.' },
  { motion: 'swirl', palette: 'opal', about: 'The whole field turns about the middle, a few minutes a turn.' },
  { motion: 'breathe', palette: 'orchid', about: 'Fields swell and fade in place, out of step with each other.' },
  { motion: 'flow', palette: 'fjord', about: 'Colour streams sideways like a slow current.' },
  { motion: 'sway', palette: 'aurora', about: 'Fields swing from the top like curtains of light.' },
];

const PATTERNS: { texture: GlassTexture; about: string }[] = [
  { texture: 'dots', about: 'A dot every 18px.' },
  { texture: 'grid', about: 'Graph paper, fading out from the middle.' },
  { texture: 'lines', about: 'Fine diagonal hatching.' },
  { texture: 'cross', about: 'A blueprint’s registration marks.' },
  { texture: 'waves', about: 'A long, low swell.' },
  { texture: 'hex', about: 'Honeycomb.' },
  { texture: 'rings', about: 'Ripples spreading from the top right.' },
  { texture: 'topo', about: 'Contour lines, like a relief map.' },
  { texture: 'stars', about: 'A clear night, thinning out towards the ground.' },
  { texture: 'iso', about: 'Isometric paper: a lattice of triangles.' },
  { texture: 'scan', about: 'Scan lines, like an old tube.' },
];

const SHAPES: { shape: GlassShape; palette: GlassPalette; about: string }[] = [
  { shape: 'orbs', palette: 'reef', about: 'Softly shaded glass balls, each the colour of a field.' },
  { shape: 'halos', palette: 'tide', about: 'Thin arcs of light, slowly turning.' },
  { shape: 'beams', palette: 'glacier', about: 'Shafts falling from above, brightest at the top.' },
  { shape: 'shards', palette: 'opal', about: 'Three-cornered facets, like splinters of a prism.' },
];

const USAGE = `// Once, at the top of the app: covers the viewport, sits behind everything.
<GlassBackdrop fixed palette="nebula" motion="swirl" texture="grain" />

// In a box: any element with class="glass-stage".
<section className="glass-stage">
  <GlassBackdrop palette="aurora" motion="sway" texture={['grain', 'dots']} />
  <GlassPanel>…</GlassPanel>
</section>

// Colour everywhere, slowly turning.
<GlassBackdrop fixed palette="opal" motion="swirl" texture="grain" />

// Glass balls floating on it, for the panes in front to blur.
<GlassBackdrop fixed palette="reef" shape="orbs" texture="grain" />`;

/** One backdrop in a box, with a strong pane on it. */
const Tile = ({ backdrop, title, inUse, onUse }: { backdrop: ReactNode; title: string; inUse: boolean; onUse: () => void }) => (
  <div className="glass-stage backdrop-tile">
    {backdrop}
    <GlassPanel intensity="strong" radius="card" padding="sm" className="backdrop-tile__pane">
      <GlassStack gap={3}>
        <GlassCluster justify="between">
          <h3 className="glass-h4">{title}</h3>
          {inUse && <GlassBadge tone="light">In use</GlassBadge>}
        </GlassCluster>
        <GlassButton size="sm" variant={inUse ? 'secondary' : 'primary'} disabled={inUse} onClick={onUse}>
          {inUse ? 'Using it' : 'Use for this site'}
        </GlassButton>
      </GlassStack>
    </GlassPanel>
  </div>
);

const Backdrops = () => {
  const { theme, setTheme } = useTheme();
  const [preview, setPreview] = useState<'Fast' | 'Real'>('Fast');

  return (
    <Page width="wide">
      <PageHeader
        title="Backdrops"
        lede={`The colour the glass refracts: ${GLASS_PALETTES.length} palettes of deep, smooth colour, far larger than the screen, moving slowly or not at all. Only three have a light source. Anything here can be this site’s backdrop.`}
      />

      {FAMILIES.map(({ id, title, lede, palettes }) => (
        <Section key={id} id={id} title={title} lede={lede}>
          <GlassGrid min="22rem" gap={8}>
            {palettes.map((palette) => (
              <GlassStack key={palette} gap={4}>
                <Tile
                  backdrop={<GlassBackdrop palette={palette} motion={false} texture="grain" />}
                  title={capitalise(palette)}
                  inUse={theme.palette === palette}
                  onUse={() => setTheme({ palette })}
                />
                <p className="glass-small">{ABOUT[palette]}</p>
              </GlassStack>
            ))}
          </GlassGrid>
        </Section>
      ))}

      <Section
        id="motion"
        title="Large, slow motion"
        lede="Five ways for the colour to move, all of them slow: a beat is eight seconds and each field takes 7 to 40 beats. Reduced motion always holds still."
        aside={
          <GlassSegmented
            size="sm"
            aria-label="Preview speed"
            options={[
              { value: 'Fast', label: 'Preview 6× faster' },
              { value: 'Real', label: 'Real speed' },
            ]}
            value={preview}
            onChange={setPreview}
          />
        }
      >
        <GlassGrid min="22rem" gap={8}>
          {MOTIONS.map(({ motion, palette, about }) => (
            <GlassStack key={motion} gap={4}>
              <Tile
                backdrop={<GlassBackdrop palette={palette} motion={motion} speed={preview === 'Fast' ? 8 / 6 : undefined} texture="grain" />}
                title={capitalise(motion)}
                inUse={theme.motion === motion}
                onUse={() => setTheme({ motion })}
              />
              <p className="glass-small">
                {about} Shown on {palette}.
              </p>
            </GlassStack>
          ))}
        </GlassGrid>
      </Section>

      <Section
        id="patterns"
        title="Patterns"
        lede="A fine pattern over the colour, on your palette. Each line is overlaid, so it takes on the colour beneath: bright where the backdrop is lit, gone in the dark. Grain combines with any of them."
      >
        <GlassGrid min="22rem" gap={8}>
          {PATTERNS.map(({ texture, about }) => (
            <GlassStack key={texture} gap={4}>
              <Tile
                backdrop={<GlassBackdrop palette={theme.palette} motion={false} texture={['grain', texture]} />}
                title={capitalise(texture)}
                inUse={theme.texture === texture}
                onUse={() => setTheme({ texture })}
              />
              <p className="glass-small">{about}</p>
            </GlassStack>
          ))}
        </GlassGrid>
      </Section>

      <Section
        id="shapes"
        title="Shapes"
        lede="Fields have no edges, so glass over them has little to bend. A shape layer adds five things that do: they float slowly over the colour and take theirs from the palette, so any shape goes with any backdrop."
      >
        <GlassGrid min="22rem" gap={8}>
          {SHAPES.map(({ shape, palette, about }) => (
            <GlassStack key={shape} gap={4}>
              <Tile
                backdrop={<GlassBackdrop palette={palette} shape={shape} texture="grain" />}
                title={capitalise(shape)}
                inUse={theme.shape === shape}
                onUse={() => setTheme({ shape })}
              />
              <p className="glass-small">
                {about} Shown on {palette}.
              </p>
            </GlassStack>
          ))}
        </GlassGrid>
      </Section>

      <Section
        id="usage"
        title="Using one"
        lede="Fixed for a page, or in any box. Palette, motion, shape and texture are separate props, and combine freely."
      >
        <CodeBlock title="App.tsx" collapsible={false}>
          {USAGE}
        </CodeBlock>
        <p className="glass-body glass-measure">
          Fields are sized in container units, so a backdrop fills whatever box it’s in. They move only with transform and
          opacity, on the GPU, and hold still under <InlineCode>prefers-reduced-motion</InlineCode>. For dense apps, lower{' '}
          <InlineCode>strength</InlineCode> or use <InlineCode>abyss</InlineCode>. Behind long reading, hold it still.
        </p>
      </Section>
    </Page>
  );
};

export default Backdrops;

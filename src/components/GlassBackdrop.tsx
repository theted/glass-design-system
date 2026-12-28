import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { cx } from '../utils';

/**
 * The palettes, in the order a picker should show them: fields of colour
 * in the dark (tide, the house look, first), then the mesh palettes, then
 * the three with a sun.
 */
export const GLASS_PALETTES = [
  'tide',
  'kiln',
  'glacier',
  'noir',
  'abyss',
  'graphite',
  'nebula',
  'orchid',
  'ember',
  'forest',
  'aurora',
  'fjord',
  'ink',
  'velvet',
  'jade',
  'opal',
  'bloom',
  'reef',
  'dusk',
  'dawn',
  'lagoon',
] as const;
export type GlassPalette = (typeof GLASS_PALETTES)[number];

/** The ways a backdrop can move. drift is the default. */
export const GLASS_MOTIONS = ['drift', 'swirl', 'breathe', 'flow', 'sway'] as const;
export type GlassMotion = (typeof GLASS_MOTIONS)[number];

/** grain, the patterns, and none (for pickers). Grain combines with one pattern. */
export const GLASS_TEXTURES = ['none', 'grain', 'dots', 'grid', 'lines', 'cross', 'waves', 'hex', 'rings', 'topo', 'stars', 'iso', 'scan'] as const;
export type GlassTexture = (typeof GLASS_TEXTURES)[number];

/** Things with edges that float over the colour, and none (for pickers). */
export const GLASS_SHAPES = ['none', 'orbs', 'halos', 'beams', 'shards'] as const;
export type GlassShape = (typeof GLASS_SHAPES)[number];

export interface GlassBackdropProps {
  /**
   * Fields of colour in the dark:
   * - `tide`     petrol and deep-sea blue: the house look. Follows --glass-hue.
   * - `kiln`     deep cobalt into violet, the first house look. Follows --glass-hue.
   * - `glacier`  pale, cold meltwater blues
   * - `noir`     no colour at all: black and a little smoke
   * - `abyss`    almost nothing: for apps where content leads. Follows --glass-hue.
   * - `graphite` charcoal with a trace of --glass-hue
   * - `nebula`   magenta and cyan clouds in indigo
   * - `orchid`   violet and magenta, velvet dark
   * - `ember`    deep reds glowing up from below
   * - `forest`   pine and moss, deep in the woods
   * - `aurora`   green, cyan and magenta curtains
   * - `fjord`    quiet blues in long horizontal bands
   *
   * Mesh: colour everywhere, each field blending into the next:
   * - `ink`      indigo, petrol and plum. Follows --glass-hue.
   * - `velvet`   wine, plum and aubergine
   * - `jade`     jade, petrol and pine
   * - `opal`     teal, blue, violet and rose, all dark
   * - `bloom`    rose, peach and mauve
   * - `reef`     warm coral in cold water
   *
   * Lit, the only ones with a light source (a low sun in the top right,
   * in --light-hue):
   * - `dusk`     violet sky over a rose horizon
   * - `dawn`     lilac and rose under a pale gold sun
   * - `lagoon`   turquoise over deep blue under a high, pale sun
   */
  palette?: GlassPalette;
  /**
   * How the colour moves. `true` is `drift`; `false` holds still (as does
   * reduced motion, always).
   * - `drift`   each field wanders and settles back
   * - `swirl`   the whole field turns slowly about the middle
   * - `breathe` fields swell and fade in place
   * - `flow`    colour streams sideways like a slow current
   * - `sway`    fields swing from the top like curtains (made for aurora)
   * Default true.
   */
  motion?: boolean | GlassMotion;
  /** Seconds per beat; each field takes 7 to 40 beats. Lower is faster. Default 8. */
  speed?: number;
  /** Strength of the colour fields, 0 → 1. Lower it behind dense content. Default 1. */
  strength?: number;
  /**
   * A fine overlay: `grain`, one pattern, or both as an array
   * (`['grain', 'hex']`). Grain hides gradient banding on large screens.
   * Default 'none'.
   */
  texture?: GlassTexture | readonly GlassTexture[];
  /**
   * Five things with edges, floating over the colour and taking theirs
   * from the palette: something for the glass in front to blur.
   * - `orbs`   softly shaded glass balls
   * - `halos`  thin arcs of light, slowly turning
   * - `beams`  shafts falling from above
   * - `shards` three-cornered facets, like splinters of a prism
   * Default 'none'.
   */
  shape?: GlassShape;
  /** Cover the viewport and stay put while the page scrolls. Without it, it fills the nearest .glass-stage. */
  fixed?: boolean;
  className?: string;
  style?: CSSProperties;
}

const motionClass = (motion: boolean | GlassMotion) => {
  if (motion === false) return 'glass-backdrop--still';
  if (motion === true || motion === 'drift') return undefined;
  return `glass-backdrop--${motion}`;
};

// How many times per beat a field moves: ten times a second at the default
// speed. A field crosses the screen in minutes and is as soft as a gradient
// gets, so a tenth of a second moves no pixel by more than a shade, while
// every frame drawn costs a blur of the whole backdrop behind each pane.
const STEPS_PER_BEAT = 80;

/**
 * Lets a field rest between steps. The path and its easing stay the
 * stylesheet's: this only sets how often it's sampled. All six fields take
 * their steps on the same frame, so the frames between have nothing to draw.
 */
const takeSteps = (field: Element) => {
  if (!field.classList.contains('glass-backdrop__orb')) return;
  const speed = getComputedStyle(field).getPropertyValue('--_speed').trim();
  const beat = parseFloat(speed) * (speed.endsWith('ms') ? 1 : 1000);
  for (const animation of field.getAnimations?.() ?? []) {
    const duration = Number(animation.effect?.getTiming().duration);
    const steps = Math.round((duration / beat) * STEPS_PER_BEAT);
    if (steps > 0 && Number.isFinite(steps)) animation.effect?.updateTiming({ easing: `steps(${steps})` });
  }
};

/**
 * The colour the glass refracts. Backdrop blur needs something to blur: on
 * a flat colour glass is just grey. Put one fixed backdrop at the top of
 * the app; it sits behind everything (z-index −1) and needs no wrapper.
 *
 * ```tsx
 * <GlassBackdrop fixed texture="grain" />
 *
 * // Inside a box instead of the viewport:
 * <div className="glass-stage">
 *   <GlassBackdrop palette="aurora" motion="sway" texture={['grain', 'dots']} />
 *   <GlassBackdrop palette="reef" shape="orbs" />
 *   <GlassPanel>…</GlassPanel>
 * </div>
 * ```
 */
export const GlassBackdrop = ({
  palette = 'tide',
  motion = true,
  speed,
  strength,
  texture = 'none',
  shape = 'none',
  fixed = false,
  className,
  style,
}: GlassBackdropProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const textures = (typeof texture === 'string' ? [texture] : texture).filter((t) => t !== 'none');

  useEffect(() => {
    for (const child of ref.current?.children ?? []) takeSteps(child);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      // A new motion, or reduced motion switched off, starts new animations.
      onAnimationStart={(e) => takeSteps(e.target as Element)}
      className={cx(
        'glass-backdrop',
        palette !== 'tide' && `glass-backdrop--${palette}`,
        motionClass(motion),
        ...textures.map((t) => `glass-backdrop--${t}`),
        shape !== 'none' && `glass-backdrop--shape-${shape}`,
        fixed && 'glass-backdrop--fixed',
        className,
      )}
      style={
        {
          ...(speed !== undefined && { '--backdrop-speed': `${speed}s` }),
          ...(strength !== undefined && { '--backdrop-strength': strength }),
          ...style,
        } as CSSProperties
      }
    >
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="glass-backdrop__orb" />
      ))}
      {shape !== 'none' && Array.from({ length: 5 }, (_, i) => <i key={i} className="glass-backdrop__shape" />)}
    </div>
  );
};

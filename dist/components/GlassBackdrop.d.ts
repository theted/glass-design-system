import type { CSSProperties } from 'react';
/**
 * The palettes, in the order a picker should show them: fields of colour
 * in the dark (tide, the house look, first), then the mesh palettes, then
 * the three with a sun.
 */
export declare const GLASS_PALETTES: readonly ["tide", "kiln", "glacier", "noir", "abyss", "graphite", "nebula", "orchid", "ember", "forest", "aurora", "fjord", "ink", "velvet", "jade", "opal", "bloom", "reef", "dusk", "dawn", "lagoon"];
export type GlassPalette = (typeof GLASS_PALETTES)[number];
/** The ways a backdrop can move. drift is the default. */
export declare const GLASS_MOTIONS: readonly ["drift", "swirl", "breathe", "flow", "sway"];
export type GlassMotion = (typeof GLASS_MOTIONS)[number];
/** grain, the patterns, and none (for pickers). Grain combines with one pattern. */
export declare const GLASS_TEXTURES: readonly ["none", "grain", "dots", "grid", "lines", "cross", "waves", "hex", "rings", "topo", "stars", "iso", "scan"];
export type GlassTexture = (typeof GLASS_TEXTURES)[number];
/** Things with edges that float over the colour, and none (for pickers). */
export declare const GLASS_SHAPES: readonly ["none", "orbs", "halos", "beams", "shards"];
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
export declare const GlassBackdrop: ({ palette, motion, speed, strength, texture, shape, fixed, className, style, }: GlassBackdropProps) => import("react/jsx-runtime").JSX.Element;

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import { GLASS_DEFAULTS, GLASS_MOTIONS, GLASS_PALETTES, GLASS_SHAPES, GLASS_TEXTURES } from 'glass-design-system';
import type { GlassBackdropProps, GlassConfig, GlassMotion, GlassPalette, GlassShape, GlassTexture } from 'glass-design-system';

/** Everything the site's Theme panel controls. Remembered per browser. */
export interface SiteTheme extends GlassConfig {
  palette: GlassPalette;
  /** A pattern over the backdrop (grain is its own switch). */
  texture: GlassTexture;
  grain: boolean;
  /** Shapes floating over the colour. */
  shape: GlassShape;
  motion: GlassMotion | 'still';
}

export const THEME_DEFAULTS: SiteTheme = {
  ...GLASS_DEFAULTS,
  palette: 'tide',
  texture: 'none',
  grain: true,
  shape: 'none',
  motion: 'drift',
};

const KEY = 'glass-showcase-theme';

// Only what differs from the defaults is saved, so a new default reaches
// everyone who hasn't changed that knob. Older versions saved every knob,
// stored motion as a boolean and grain as the texture, and had a sun switch.
// A boolean motion marks such a save: in it, a value equal to a default of
// its day was never a choice, so it gives way to today's default.
const OLD_DEFAULTS: Record<string, unknown[]> = {
  sheen: [0.22, 0.16],
  hue: [262],
  lightHue: [76],
  palette: ['kiln'],
};

/** From where to where each slider goes. */
export const LIMITS: Record<keyof GlassConfig, readonly [min: number, max: number]> = {
  blur: [0, 80],
  opacity: [0, 1],
  saturation: [0, 2],
  glint: [0, 1],
  sheen: [0, 0.5],
  hue: [0, 359],
  lightHue: [0, 359],
  roundness: [0, 2],
  padding: [0.5, 2],
  edge: [0, 4],
  shadow: [0, 2],
};

/** A theme from outside, a link or an old save: only what the site knows, inside the sliders' limits. */
const clean = (raw: Record<string, unknown>): Partial<SiteTheme> => {
  const out: Partial<SiteTheme> = {};
  for (const [knob, [min, max]] of Object.entries(LIMITS) as [keyof GlassConfig, readonly [number, number]][]) {
    const value = Number(raw[knob]);
    if (raw[knob] !== undefined && raw[knob] !== null && raw[knob] !== '' && Number.isFinite(value)) out[knob] = Math.min(max, Math.max(min, value));
  }
  const oneOf = <T extends string>(known: readonly T[], value: unknown) => known.find((k) => k === value);
  const palette = oneOf(GLASS_PALETTES, raw.palette);
  const texture = oneOf(GLASS_TEXTURES, raw.texture);
  const shape = oneOf(GLASS_SHAPES, raw.shape);
  const motion = oneOf(['still', ...GLASS_MOTIONS] as const, raw.motion);
  if (palette) out.palette = palette;
  if (texture && texture !== 'grain') out.texture = texture;
  if (shape) out.shape = shape;
  if (motion) out.motion = motion;
  if (raw.grain !== undefined) out.grain = raw.grain === true || raw.grain === 'true';
  return out;
};

/** The look a playground link carries: /playground?hue=160&palette=forest. */
const fromLink = (): Partial<SiteTheme> | null => {
  if (window.location.pathname !== '/playground') return null;
  const look = clean(Object.fromEntries(new URLSearchParams(window.location.search)));
  return Object.keys(look).length ? look : null;
};

const load = (): SiteTheme => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    const old = typeof saved.motion === 'boolean';
    const known = Object.fromEntries(
      Object.entries(saved).filter(([k, v]) => k in THEME_DEFAULTS && !(old && OLD_DEFAULTS[k]?.includes(v))),
    );
    if (typeof saved.motion === 'boolean') known.motion = saved.motion ? 'drift' : 'still';
    return { ...THEME_DEFAULTS, ...(saved.texture === 'grain' && { grain: true }), ...clean(known) };
  } catch {
    return THEME_DEFAULTS;
  }
};

/** The backdrop half of the theme, as GlassBackdrop props. */
export const backdropProps = (theme: SiteTheme): GlassBackdropProps => ({
  palette: theme.palette,
  motion: theme.motion === 'still' ? false : theme.motion,
  texture: theme.grain ? ['grain', theme.texture] : theme.texture,
  shape: theme.shape,
});

/** Only what differs from the house look. */
export const changes = (theme: SiteTheme): Partial<SiteTheme> =>
  Object.fromEntries((Object.keys(THEME_DEFAULTS) as (keyof SiteTheme)[]).filter((k) => theme[k] !== THEME_DEFAULTS[k]).map((k) => [k, theme[k]]));

interface ThemeValue {
  theme: SiteTheme;
  setTheme: (patch: Partial<SiteTheme>) => void;
  resetTheme: () => void;
  isDefault: boolean;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  // Someone else's look, from a link, is only borrowed: it isn't saved over
  // your own until you change something in it.
  const [{ theme, borrowed }, setState] = useState<{ theme: SiteTheme; borrowed: boolean }>(() => {
    const look = fromLink();
    return look ? { theme: { ...THEME_DEFAULTS, ...look }, borrowed: true } : { theme: load(), borrowed: false };
  });
  const setTheme = useCallback(
    (patch: Partial<SiteTheme>) => setState((s) => ({ theme: { ...s.theme, ...patch }, borrowed: false })),
    [],
  );
  const resetTheme = useCallback(() => setState({ theme: THEME_DEFAULTS, borrowed: false }), []);

  useEffect(() => {
    if (borrowed) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(changes(theme)));
    } catch {
      // Private mode or blocked storage: the theme just won't be remembered.
    }
  }, [theme, borrowed]);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      resetTheme,
      isDefault: (Object.keys(THEME_DEFAULTS) as (keyof SiteTheme)[]).every((k) => theme[k] === THEME_DEFAULTS[k]),
    }),
    [theme, setTheme, resetTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme needs a ThemeProvider');
  return ctx;
};

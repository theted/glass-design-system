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
// everyone who hasn't changed that knob. Older versions saved every knob (a
// sheen of 0.22 or 0.16 is an old default, not a choice), stored motion as a
// boolean and grain as the texture, and had a sun switch.
const load = (): SiteTheme => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    const known = Object.fromEntries(Object.entries(saved).filter(([k]) => k in THEME_DEFAULTS));
    const theme: SiteTheme = { ...THEME_DEFAULTS, ...known };
    if (saved.sheen === 0.22 || saved.sheen === 0.16) theme.sheen = THEME_DEFAULTS.sheen;
    if (saved.motion === true) theme.motion = 'drift';
    if (saved.motion === false) theme.motion = 'still';
    if (saved.texture === 'grain') Object.assign(theme, { texture: 'none', grain: true });
    if (!GLASS_PALETTES.includes(theme.palette)) theme.palette = THEME_DEFAULTS.palette;
    if (!GLASS_TEXTURES.includes(theme.texture)) theme.texture = THEME_DEFAULTS.texture;
    if (!GLASS_SHAPES.includes(theme.shape)) theme.shape = THEME_DEFAULTS.shape;
    if (theme.motion !== 'still' && !GLASS_MOTIONS.includes(theme.motion)) theme.motion = THEME_DEFAULTS.motion;
    return theme;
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

const changes = (theme: SiteTheme) =>
  Object.fromEntries((Object.keys(THEME_DEFAULTS) as (keyof SiteTheme)[]).filter((k) => theme[k] !== THEME_DEFAULTS[k]).map((k) => [k, theme[k]]));

interface ThemeValue {
  theme: SiteTheme;
  setTheme: (patch: Partial<SiteTheme>) => void;
  resetTheme: () => void;
  isDefault: boolean;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [theme, setState] = useState<SiteTheme>(load);
  const setTheme = useCallback((patch: Partial<SiteTheme>) => setState((t) => ({ ...t, ...patch })), []);
  const resetTheme = useCallback(() => setState(THEME_DEFAULTS), []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(changes(theme)));
    } catch {
      // Private mode or blocked storage: the theme just won't be remembered.
    }
  }, [theme]);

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

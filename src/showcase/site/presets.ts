import { LIMITS, THEME_DEFAULTS } from './theme';
import type { SiteTheme } from './theme';
import { GLASS_PALETTES, GLASS_SHAPES } from 'glass-design-system';

interface Preset {
  name: string;
  theme: SiteTheme;
}

const look = (name: string, theme: Partial<SiteTheme>): Preset => ({ name, theme: { ...THEME_DEFAULTS, ...theme } });

/** Looks to start from. Each is the house look with a few things moved. */
export const PRESETS: Preset[] = [
  look('House', {}),
  look('Sea glass', { palette: 'jade', hue: 178, lightHue: 96, blur: 56, glint: 0.35, opacity: 0.56, roundness: 1.7, padding: 1.2, edge: 1.5 }),
  look('Cut crystal', { palette: 'fjord', hue: 242, lightHue: 215, blur: 14, opacity: 0.6, glint: 1, sheen: 0.24, saturation: 1.5, roundness: 0.3, edge: 2.5, shadow: 1.6 }),
  look('Last light', { palette: 'velvet', hue: 318, lightHue: 38, glint: 0.95, opacity: 0.7, roundness: 1.2 }),
  look('Smoked', { palette: 'graphite', hue: 60, lightHue: 74, opacity: 0.86, glint: 0.4, blur: 28, roundness: 0.6, saturation: 0.35, padding: 0.8, shadow: 0.4, motion: 'still' }),
  look('Kiln', { palette: 'ember', hue: 18, lightHue: 62, opacity: 0.62, glint: 0.8, motion: 'breathe' }),
  look('North', { palette: 'aurora', hue: 205, lightHue: 158, opacity: 0.6, glint: 0.7, motion: 'sway' }),
  look('Night orchid', { palette: 'ink', hue: 308, lightHue: 340, opacity: 0.66, glint: 0.75, roundness: 1.45, shape: 'halos' }),
];

const pick = <T,>(from: readonly T[]) => from[Math.floor(Math.random() * from.length)]!;
const between = (min: number, max: number, step: number) => Number((min + Math.round((Math.random() * (max - min)) / step) * step).toFixed(2));

/** Any look at all, as long as you can still read on it. */
export const surprise = (theme: SiteTheme): SiteTheme => {
  const hue = between(...LIMITS.hue, 1);
  return {
    ...theme,
    palette: pick(GLASS_PALETTES.filter((p) => p !== theme.palette)),
    shape: Math.random() < 0.25 ? pick(GLASS_SHAPES) : 'none',
    hue,
    // Light from the other side of the wheel, give or take, so it stands out.
    lightHue: (hue + between(120, 240, 1)) % 360,
    blur: between(14, 64, 1),
    opacity: between(0.7, 0.95, 0.01),
    glint: between(0.3, 1, 0.01),
    sheen: between(0.08, 0.3, 0.01),
    saturation: between(0.6, 1.6, 0.05),
    roundness: between(...LIMITS.roundness, 0.05),
    padding: between(0.7, 1.35, 0.05),
    edge: pick([0.5, 1, 1, 1.5, 2, 3]),
    shadow: between(...LIMITS.shadow, 0.05),
  };
};

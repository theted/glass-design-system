import { createContext, useContext, useMemo } from 'react';
import type { CSSProperties, PropsWithChildren } from 'react';
import { cx } from '../utils';

export interface GlassConfig {
  /** Backdrop blur in px. Default 40. */
  blur: number;
  /** Tint density, 0 (clear) → 1 (smoked). Default 0.66. */
  opacity: number;
  /** How much the rim catches the light, 0 (an even, unlit edge) → 1. Default 0.6. */
  glint: number;
  /** How much a pane lights up under the pointer: the sheen, and how far the rim brightens. 0 (hovering changes nothing) → 0.5. Default 0.12. */
  sheen: number;
  /** Hue of the glass, the ground and every neutral (OKLCH degrees). Default 218, petrol. */
  hue: number;
  /** Hue of the light: glints, focus, the primary action. Default 52, apricot. */
  lightHue: number;
  /** Scales every corner radius except the pill's: 0 square → 2 twice as round. Default 1. */
  roundness: number;
}

export const GLASS_DEFAULTS: GlassConfig = {
  blur: 40,
  opacity: 0.66,
  glint: 0.6,
  sheen: 0.12,
  hue: 218,
  lightHue: 52,
  roundness: 1,
};

const GlassContext = createContext<GlassConfig>(GLASS_DEFAULTS);

const VARS: Record<keyof GlassConfig, (v: number) => [string, string]> = {
  blur: (v) => ['--glass-blur', `${v}px`],
  opacity: (v) => ['--glass-opacity', String(v)],
  glint: (v) => ['--glass-glint', String(v)],
  sheen: (v) => ['--glass-sheen', String(v)],
  hue: (v) => ['--glass-hue', String(v)],
  lightHue: (v) => ['--light-hue', String(v)],
  roundness: (v) => ['--glass-roundness', String(v)],
};

/**
 * The knobs as CSS custom properties, for setting them somewhere other than
 * a provider: `<html style={glassVars({ hue: 200 })}>`, or one by one with
 * `style.setProperty`. Only the knobs you pass are included.
 */
export const glassVars = (knobs: Partial<GlassConfig>): Record<string, string> =>
  Object.fromEntries(
    (Object.keys(VARS) as (keyof GlassConfig)[])
      .filter((key) => knobs[key] !== undefined)
      .map((key) => VARS[key](knobs[key]!)),
  );

export type GlassProviderProps = PropsWithChildren<
  Partial<GlassConfig> & {
    className?: string;
    style?: CSSProperties;
  }
>;

/**
 * Retunes the glass for everything inside it. Each prop becomes a CSS
 * custom property on a `display: contents` wrapper, so only what you set
 * changes and the rest inherits from further up. Nest providers to retune
 * a subtree.
 *
 * You don't need one: the stylesheet's defaults apply without it, and the
 * same knobs work as plain CSS (`:root { --glass-blur: 24px }`).
 *
 * ```tsx
 * <GlassProvider blur={24} hue={200}>
 *   <Sidebar />
 * </GlassProvider>
 * ```
 */
export const GlassProvider = ({ children, className, style, ...knobs }: GlassProviderProps) => {
  const parent = useContext(GlassContext);
  const { blur, opacity, glint, sheen, hue, lightHue, roundness } = knobs;

  const value = useMemo<GlassConfig>(
    () => ({
      blur: blur ?? parent.blur,
      opacity: opacity ?? parent.opacity,
      glint: glint ?? parent.glint,
      sheen: sheen ?? parent.sheen,
      hue: hue ?? parent.hue,
      lightHue: lightHue ?? parent.lightHue,
      roundness: roundness ?? parent.roundness,
    }),
    [blur, opacity, glint, sheen, hue, lightHue, roundness, parent],
  );

  return (
    <GlassContext.Provider value={value}>
      <div className={cx('glass-scope', className)} style={{ ...glassVars(knobs), ...style }}>
        {children}
      </div>
    </GlassContext.Provider>
  );
};

/** The knobs in effect here: the nearest GlassProvider's, or the defaults. */
export const useGlass = (): GlassConfig => useContext(GlassContext);

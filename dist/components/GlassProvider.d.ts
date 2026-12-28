import type { CSSProperties, PropsWithChildren } from 'react';
export interface GlassConfig {
    /** Backdrop blur in px. Default 40. */
    blur: number;
    /** Tint density, 0 (clear) → 1 (smoked). Default 0.66. */
    opacity: number;
    /** How much the rim catches the light, 0 (an even, unlit edge) → 1. Default 0.6. */
    glint: number;
    /** How much a pane lights up under the pointer: the sheen, and how far the rim brightens. 0 (hovering changes nothing) → 0.5. Default 0.12. */
    sheen: number;
    /** How much of the colour behind comes through, 0 (grey) → 2 (vivid). Default 1. */
    saturation: number;
    /** Hue of the glass, the ground and every neutral (OKLCH degrees). Default 218, petrol. */
    hue: number;
    /** Hue of the light: glints, focus, the primary action. Default 52, apricot. */
    lightHue: number;
    /** Scales every corner radius except the pill's: 0 square → 2 twice as round. Default 1. */
    roundness: number;
    /** Scales the space inside things: panes, buttons, fields, cells, menus, dialogs. 0.5 tight → 2 airy. Default 1. */
    padding: number;
    /** How thick the rim is in px, 0 (no rim) → 4 (a slab). Default 1. */
    edge: number;
    /** How far panes float off what's behind them: scales their shadows, 0 flat → 2 high up. Default 1. */
    shadow: number;
}
export declare const GLASS_DEFAULTS: GlassConfig;
/**
 * The knobs as CSS custom properties, for setting them somewhere other than
 * a provider: `<html style={glassVars({ hue: 200 })}>`, or one by one with
 * `style.setProperty`. Only the knobs you pass are included. On a single
 * component, `style={glassVars({ padding: 0.7 })}` retunes it and what's in it.
 */
export declare const glassVars: (knobs: Partial<GlassConfig>) => Record<string, string>;
export type GlassProviderProps = PropsWithChildren<Partial<GlassConfig> & {
    className?: string;
    style?: CSSProperties;
}>;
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
export declare const GlassProvider: ({ children, className, style, ...knobs }: GlassProviderProps) => import("react/jsx-runtime").JSX.Element;
/** The knobs in effect here: the nearest GlassProvider's, or the defaults. */
export declare const useGlass: () => GlassConfig;

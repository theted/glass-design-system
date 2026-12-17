import type { ComponentPropsWithRef, ReactNode } from 'react';
export type GlassProgressProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
    /** How far along, from 0 to max. Leave it out while you can't tell: the bar becomes indeterminate. */
    value?: number;
    /** Default 100. Anything that isn't a positive number (0 for an empty list, say) counts as 100. */
    max?: number;
    /** Visible label above the track. Without it, pass `aria-label`. */
    label?: ReactNode;
    /** Show the value opposite the label. Default true when there's a label and a value. */
    showValue?: boolean;
    /** Format the shown value. Default: a whole percentage. */
    format?: (value: number, max: number) => string;
    /** Track thickness: 4, 6 or 10px. Default 'md'. */
    size?: 'sm' | 'md' | 'lg';
    /** Extra class on the outer element (when there's a label). */
    wrapperClassName?: string;
};
/**
 * How far along something is: a recessed track that the light fills.
 * Without a value it's indeterminate, and a soft band of light sweeps
 * across.
 *
 * ```tsx
 * <GlassProgress label="Uploading" value={42} />
 * <GlassProgress aria-label="Processing" />
 * ```
 */
export declare const GlassProgress: ({ value, max: maxProp, label, showValue, format, size, className, wrapperClassName, style, ...rest }: GlassProgressProps) => import("react/jsx-runtime").JSX.Element;

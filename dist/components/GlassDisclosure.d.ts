import type { ComponentPropsWithRef, ReactNode } from 'react';
export type GlassDisclosureProps = Omit<ComponentPropsWithRef<'details'>, 'title'> & {
    /** The row that's always visible; pressing it opens the rest. */
    summary: ReactNode;
};
/**
 * A row that opens to show more: a native `<details>`, so it works with the
 * keyboard, find-in-page and without JavaScript. Give several the same
 * `name` and only one stays open, an accordion. Takes every `<details>`
 * prop: `open`, `name`, `onToggle`.
 *
 * ```tsx
 * <GlassDisclosure name="faq" summary="Can I use it without React?">
 *   Yes: every component is a class first.
 * </GlassDisclosure>
 * ```
 */
export declare const GlassDisclosure: ({ summary, className, children, ...rest }: GlassDisclosureProps) => import("react/jsx-runtime").JSX.Element;

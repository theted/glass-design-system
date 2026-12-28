import type { ReactNode } from 'react';
export interface GlassDrawerProps {
    open: boolean;
    /** Called when the drawer asks to close: Escape, the close button, a press outside, a swipe down on a bottom sheet. */
    onClose: () => void;
    /** Which edge it slides in from. `bottom` is a sheet, for phones. Default 'right'. */
    side?: 'right' | 'left' | 'bottom';
    /** The heading. Names the drawer for screen readers. Without one, pass `aria-label`. */
    title?: ReactNode;
    /** A sentence under the heading. */
    description?: ReactNode;
    /** Buttons along the bottom, always in view. Put the primary action last. */
    footer?: ReactNode;
    /** Width: sm 320px, md 416px (default), lg 576px. A bottom sheet is as wide, up to the screen. */
    size?: 'sm' | 'md' | 'lg';
    /** Escape, the close button, a press outside and a swipe close it. Default true. */
    dismissible?: boolean;
    'aria-label'?: string;
    className?: string;
    children?: ReactNode;
}
/**
 * A pane that slides in from an edge and floats beside the page: the detail
 * of a row, filters, a phone's menu. Modal, like GlassDialog, and it closes
 * the same ways; it slides back out where the browser can animate that. Use
 * a dialog for a question, a drawer for something to read or work in.
 *
 * ```tsx
 * <GlassDrawer open={!!order} onClose={() => setOrder(null)} title={order?.name}
 *   footer={<GlassButton variant="primary" onClick={ship}>Mark as shipped</GlassButton>}>
 *   <OrderDetails order={order} />
 * </GlassDrawer>
 * ```
 */
export declare const GlassDrawer: ({ open, onClose, side, title, description, footer, size, dismissible, "aria-label": ariaLabel, className, children, }: GlassDrawerProps) => import("react/jsx-runtime").JSX.Element;

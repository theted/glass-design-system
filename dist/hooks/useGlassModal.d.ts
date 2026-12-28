import type { MouseEvent, PointerEvent, RefObject } from 'react';
interface ModalOptions {
    open: boolean;
    onClose: () => void;
    /** Escape and a press outside close it. */
    dismissible: boolean;
    /** Where focus starts when nothing has `data-autofocus`. */
    initialFocus: string;
}
/**
 * What every modal in the system shares: it keeps a `<dialog>` in step with
 * `open`, and turns Escape, a press outside and the browser closing it by
 * itself into `onClose`. Spread the returned props on the `<dialog>`.
 *
 * Internal: GlassDialog, GlassDrawer and GlassCommandDialog are built on it.
 */
export declare const useGlassModal: (ref: RefObject<HTMLDialogElement | null>, { open, onClose, dismissible, initialFocus }: ModalOptions) => {
    onPointerDown: (e: PointerEvent<HTMLDialogElement>) => void;
    onClick: (e: MouseEvent<HTMLDialogElement>) => void;
    closedby?: "none" | undefined;
};
export {};

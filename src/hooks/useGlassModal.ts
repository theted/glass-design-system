import { useEffect, useLayoutEffect, useRef } from 'react';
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
export const useGlassModal = (ref: RefObject<HTMLDialogElement | null>, { open, onClose, dismissible, initialFocus }: ModalOptions) => {
  const latest = useRef({ open, onClose, dismissible });
  useEffect(() => {
    latest.current = { open, onClose, dismissible };
  });

  // Set by a <form method="dialog"> inside: an answer, not a way round one.
  const answered = useRef(false);
  const pressedInside = useRef(false);

  // Removed while still open ({open && <GlassDialog open …/>}): close it
  // while it's still in the page, so the browser hands focus back to
  // whatever opened it.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [ref]);

  // Closing comes before any opening of the same render: when one modal makes
  // way for another, focus goes back to the page first and then into the new
  // one, whichever of them comes first in the tree.
  useLayoutEffect(() => {
    if (!open && ref.current?.open) ref.current.close();
  }, [ref, open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      answered.current = false;
      dialog.showModal();
      // showModal focuses the first focusable thing, usually the close
      // button. React's autoFocus can't help: it fires before the dialog
      // opens.
      const start = dialog.querySelector<HTMLElement>('[data-autofocus]') ?? dialog.querySelector<HTMLElement>(initialFocus);
      start?.focus();
    }
  }, [ref, open, initialFocus]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    // Escape fires `cancel`; the browser would close the dialog behind our
    // back, so stop it and let `open` decide. A file input fires a `cancel`
    // of its own, which bubbles up here and isn't about the dialog.
    const onCancel = (e: Event) => {
      if (e.target !== dialog) return;
      e.preventDefault();
      if (latest.current.dismissible) latest.current.onClose();
    };

    const onSubmit = (e: Event) => {
      answered.current = (e.target as HTMLFormElement).method === 'dialog';
    };

    // The browser closed it without asking: a <form method="dialog">, or a
    // second Escape, which Chrome doesn't let a page refuse.
    const onNativeClose = () => {
      if (dialog.open || !latest.current.open || !dialog.isConnected) return;
      if (latest.current.dismissible || answered.current) latest.current.onClose();
      else dialog.showModal();
    };

    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('submit', onSubmit);
    dialog.addEventListener('close', onNativeClose);
    return () => {
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('submit', onSubmit);
      dialog.removeEventListener('close', onNativeClose);
    };
  }, [ref]);

  return {
    // Escape does nothing at all where the browser knows closedby.
    ...(!dismissible && { closedby: 'none' as const }),
    // The dialog's box is exactly the pane, so a press that lands on the
    // dialog itself landed on the backdrop. Selecting text and letting go
    // outside also ends in a click on the dialog; where the press started
    // tells them apart.
    onPointerDown: (e: PointerEvent<HTMLDialogElement>) => {
      pressedInside.current = e.target !== e.currentTarget;
    },
    onClick: (e: MouseEvent<HTMLDialogElement>) => {
      const inside = pressedInside.current;
      pressedInside.current = false;
      if (dismissible && !inside && e.target === e.currentTarget) onClose();
    },
  };
};

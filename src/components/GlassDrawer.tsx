import { memo, useEffect, useId, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import { useGlassModal } from '../hooks/useGlassModal';
import { cx } from '../utils';
import { GlassButton } from './GlassButton';
import { GlassPanel } from './GlassPanel';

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

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/** Past this many px, or faster than this many px per ms, letting go closes the sheet. */
const FAR = 110;
const FAST = 0.55;

/** Lets a bottom sheet be pulled down by its handle, and springs it back when it wasn't pulled far enough. */
const useSwipeDown = (ref: RefObject<HTMLDialogElement | null>, enabled: boolean, onClose: () => void) => {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const dialog = ref.current;
    const handle = dialog?.querySelector<HTMLElement>('.glass-drawer__handle');
    if (!dialog || !handle || !enabled) return;

    let from: { y: number; t: number } | null = null;
    let pulled = 0;

    const down = (e: PointerEvent) => {
      from = { y: e.clientY, t: e.timeStamp };
      pulled = 0;
      handle.setPointerCapture(e.pointerId);
      dialog.dataset.pulled = '';
    };
    const move = (e: PointerEvent) => {
      if (!from) return;
      pulled = Math.max(0, e.clientY - from.y);
      dialog.style.setProperty('--_pull', `${pulled}px`);
    };
    const up = (e: PointerEvent) => {
      if (!from) return;
      const speed = pulled / Math.max(1, e.timeStamp - from.t);
      from = null;
      delete dialog.dataset.pulled;
      dialog.style.removeProperty('--_pull');
      if (e.type === 'pointerup' && (pulled > FAR || (pulled > 24 && speed > FAST))) close.current();
    };

    handle.addEventListener('pointerdown', down);
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up);
    handle.addEventListener('pointercancel', up);
    return () => {
      handle.removeEventListener('pointerdown', down);
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', up);
      handle.removeEventListener('pointercancel', up);
    };
  }, [ref, enabled]);
};

type ContentProps = Pick<GlassDrawerProps, 'open' | 'onClose' | 'title' | 'description' | 'footer' | 'dismissible' | 'children'> & {
  titleId?: string;
  descriptionId?: string;
  handle: boolean;
};

/**
 * What's on the pane. While the drawer is closed it keeps what it last
 * showed, so `open={!!order}` with children read from `order` doesn't slide
 * out empty.
 */
const Content = memo(
  ({ onClose, title, description, footer, dismissible, children, titleId, descriptionId, handle }: ContentProps) => (
    <>
      {handle && <div className="glass-drawer__handle" aria-hidden="true" />}
      {(title != null || dismissible) && (
        <header className="glass-dialog__header">
          <div className="glass-dialog__heading">
            {title != null && (
              <h2 id={titleId} className="glass-dialog__title">
                {title}
              </h2>
            )}
            {description != null && (
              <p id={descriptionId} className="glass-dialog__description">
                {description}
              </p>
            )}
          </div>
          {dismissible && (
            <GlassButton variant="ghost" size="sm" icon aria-label="Close" onClick={onClose}>
              <CloseIcon />
            </GlassButton>
          )}
        </header>
      )}
      <div className="glass-dialog__body">{children}</div>
      {footer != null && <footer className="glass-dialog__footer">{footer}</footer>}
    </>
  ),
  (_, next) => !next.open,
);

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
export const GlassDrawer = ({
  open,
  onClose,
  side = 'right',
  title,
  description,
  footer,
  size = 'md',
  dismissible = true,
  'aria-label': ariaLabel,
  className,
  children,
}: GlassDrawerProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const titleId = title != null ? `${id}-title` : undefined;
  const descriptionId = description != null ? `${id}-description` : undefined;
  const handle = side === 'bottom' && dismissible;

  // Only data-autofocus moves focus on: a drawer is as often read as filled in.
  const modal = useGlassModal(ref, { open, onClose, dismissible, initialFocus: '[data-autofocus]' });
  useSwipeDown(ref, handle, onClose);

  return (
    <dialog
      ref={ref}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : titleId}
      aria-describedby={descriptionId}
      className={cx(
        'glass-dialog glass-drawer',
        side !== 'right' && `glass-drawer--${side}`,
        size !== 'md' && `glass-drawer--${size}`,
        className,
      )}
      {...modal}
    >
      <GlassPanel intensity="strong" padding="none" className="glass-dialog__panel">
        <Content
          {...{ open, onClose, title, description, footer, dismissible, titleId, descriptionId, handle }}
        >
          {children}
        </Content>
      </GlassPanel>
    </dialog>
  );
};

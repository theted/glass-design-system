import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';
import { cx } from '../utils';

export type GlassToastTone = 'success' | 'error' | 'info';

export interface GlassToastProps {
  /** Whether the toast is showing. */
  open: boolean;
  /** Called when the toast should close: after `duration`, or from your action. */
  onClose?: () => void;
  /** Close after this many ms, counted from when the pointer or focus last left it. 0 keeps it open. Default 4500. */
  duration?: number;
  /** Icon and tint. Default 'success'. */
  tone?: GlassToastTone;
  /** A button at the end, like Undo. Give it size="sm". */
  action?: ReactNode;
  className?: string;
  /** What happened, in a short sentence: "Message sent." */
  children: ReactNode;
}

const subscribe = () => () => {};

/** False on the server and during hydration, true once mounted in the browser. */
const useMounted = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

const ICON: Record<GlassToastTone, string> = {
  success: 'M5 10.5l3.2 3.2L15 7',
  error: 'M6.5 6.5l7 7M13.5 6.5l-7 7',
  info: 'M10 6v.5M10 9.5V14',
};

/**
 * A pill of glass that springs up from the bottom edge to say something
 * happened; its icon draws itself in once it lands. Announced politely to
 * screen readers, errors assertively. Rendered into document.body after mount (nothing on the server, so prerendered pages hydrate cleanly), so it
 * can sit anywhere in your tree: a fixed element inside glass would
 * otherwise be pinned to the pane (backdrop-filter makes a containing block).
 *
 * ```tsx
 * <GlassToast open={sent} onClose={() => setSent(false)}>Message sent.</GlassToast>
 * ```
 */
export const GlassToast = ({
  open,
  onClose,
  duration = 4500,
  tone = 'success',
  action,
  className,
  children,
}: GlassToastProps) => {
  const mounted = useMounted();

  // Latest onClose in a ref, so an inline callback doesn't restart the timer on every parent render.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  const hasOnClose = !!onClose;

  // While someone is reading it or reaching for its action, it stays.
  const [held, setHeld] = useState({ pointer: false, focus: false });
  if (!open && (held.pointer || held.focus)) setHeld({ pointer: false, focus: false });
  const waiting = held.pointer || held.focus;

  useEffect(() => {
    if (!open || !duration || !hasOnClose || waiting) return;
    const timer = setTimeout(() => onCloseRef.current?.(), duration);
    return () => clearTimeout(timer);
  }, [open, duration, hasOnClose, waiting]);

  const toast = (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live={tone === 'error' ? 'assertive' : 'polite'}
      data-open={open}
      onPointerEnter={() => open && setHeld((h) => ({ ...h, pointer: true }))}
      onPointerLeave={() => open && setHeld((h) => ({ ...h, pointer: false }))}
      onFocus={() => open && setHeld((h) => ({ ...h, focus: true }))}
      onBlur={() => open && setHeld((h) => ({ ...h, focus: false }))}
      className={cx('glass-toast', tone !== 'success' && `glass-toast--${tone}`, className)}
    >
      <span className="glass-toast__icon" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d={ICON[tone]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="glass-toast__message">{open ? children : null}</span>
      {open && action && <span className="glass-toast__action">{action}</span>}
    </div>
  );

  // Server and the hydrating client both render nothing; the portal appears after mount.
  return mounted ? createPortal(toast, document.body) : null;
};

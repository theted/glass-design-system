import { useRef } from 'react';
import type { ElementType, MouseEvent } from 'react';
import { useGlassPointer } from '../hooks/useGlassPointer';
import { cx, useMergedRef } from '../utils';
import type { PolymorphicProps } from '../utils';

export type GlassButtonVariant = 'secondary' | 'primary' | 'ghost' | 'danger';
export type GlassButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface GlassButtonOwnProps {
  /**
   * - `secondary` clear glass that frosts over on hover (default)
   * - `primary`   the warm light as a surface; one per screen
   * - `ghost`     no glass until hovered: toolbars, nav, "Cancel"
   * - `danger`    the confirm step of something you can't undo
   */
  variant?: GlassButtonVariant;
  /** Height from the shared control scale: 28 / 34 / 40 / 48px. Default 'md'. */
  size?: GlassButtonSize;
  /** A toggle's state. Sets aria-pressed; pressed buttons are denser glass. */
  pressed?: boolean;
  /** Shows a spinner over the label, sets aria-busy, and ignores presses until it's done. */
  loading?: boolean;
  /** Square, for a lone icon. Give it an aria-label. */
  icon?: boolean;
  /** Fill the container's width. */
  block?: boolean;
  className?: string;
}

export type GlassButtonProps<E extends ElementType = 'button'> = PolymorphicProps<E, GlassButtonOwnProps>;

/**
 * The button, and the link that looks like one. Pass `as="a"` or a router
 * `Link` for navigation; links that get `aria-current` (NavLink does) show
 * as selected on their own.
 *
 * ```tsx
 * <GlassButton variant="primary" onClick={save}>Save changes</GlassButton>
 * <GlassButton as={Link} to="/docs" variant="ghost">Docs</GlassButton>
 * <GlassButton icon aria-label="Close"><XIcon /></GlassButton>
 * ```
 */
export const GlassButton = <E extends ElementType = 'button'>({
  as,
  variant = 'secondary',
  size = 'md',
  pressed,
  loading = false,
  icon = false,
  block = false,
  className,
  children,
  ref,
  ...rest
}: GlassButtonProps<E>) => {
  const Tag: ElementType = as ?? 'button';
  const isButton = Tag === 'button';
  const own = useRef<HTMLElement | null>(null);
  const setRef = useMergedRef(own, ref);

  // A hovered button gets a small pool of light under the pointer.
  useGlassPointer(own);

  return (
    <Tag
      ref={setRef}
      type={isButton ? 'button' : undefined}
      aria-pressed={pressed}
      aria-busy={loading || undefined}
      className={cx(
        'glass-button',
        variant !== 'secondary' && `glass-button--${variant}`,
        size !== 'md' && `glass-button--${size}`,
        icon && 'glass-button--icon',
        block && 'glass-button--block',
        className,
      )}
      {...rest}
      // The mouse can't reach a busy button (pointer-events), but the
      // keyboard can, and so does Enter in a form's field.
      {...(loading && { onClick: (e: MouseEvent) => e.preventDefault() })}
    >
      {loading ? (
        <>
          <span className="glass-button__label">{children}</span>
          <span className="glass-spinner" aria-hidden="true" />
        </>
      ) : (
        children
      )}
    </Tag>
  );
};

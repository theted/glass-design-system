import { useId } from 'react';
import type { ComponentPropsWithRef, CSSProperties, ReactNode } from 'react';
import { cx } from '../utils';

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

const percent = (value: number, max: number) => `${Math.round((value / max) * 100)}%`;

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
export const GlassProgress = ({
  value,
  max: maxProp = 100,
  label,
  showValue = true,
  format = percent,
  size = 'md',
  className,
  wrapperClassName,
  style,
  ...rest
}: GlassProgressProps) => {
  const labelId = useId();
  const known = value !== undefined;
  // Dividing by a max of 0 would show NaN%, and a negative one would put
  // the value below aria-valuemin.
  const max = Number.isFinite(maxProp) && maxProp > 0 ? maxProp : 100;
  const clamped = known ? Math.min(max, Math.max(0, value)) : 0;

  const track = (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={known ? clamped : undefined}
      aria-valuetext={known ? format(clamped, max) : undefined}
      aria-labelledby={label != null ? labelId : undefined}
      className={cx(
        'glass-progress',
        size !== 'md' && `glass-progress--${size}`,
        !known && 'glass-progress--indeterminate',
        className,
      )}
      style={{ '--value': clamped / max, ...style } as CSSProperties}
      {...rest}
    >
      <div className="glass-progress__bar" />
    </div>
  );

  if (label == null) return track;

  return (
    <div className={cx('glass-progress-field', wrapperClassName)}>
      <div className="glass-progress-field__head">
        <span id={labelId}>{label}</span>
        {showValue && known && <span className="glass-progress-field__value">{format(clamped, max)}</span>}
      </div>
      {track}
    </div>
  );
};

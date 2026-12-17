import type { ComponentType } from 'react';
import { GlassCluster, GlassDivider, GlassPanel, GlassStack } from 'glass-design-system';
import { CloudIcon, RainIcon, SunIcon, WindIcon } from '../demos/icons';

type Icon = ComponentType<{ width?: string; height?: string }>;

const HOURS: { at: string; icon: Icon; temp: number }[] = [
  { at: 'Now', icon: CloudIcon, temp: 11 },
  { at: '14', icon: CloudIcon, temp: 12 },
  { at: '15', icon: SunIcon, temp: 13 },
  { at: '16', icon: SunIcon, temp: 13 },
  { at: '17', icon: CloudIcon, temp: 11 },
  { at: '18', icon: RainIcon, temp: 9 },
];

const DAYS: { day: string; icon: Icon; low: number; high: number }[] = [
  { day: 'Today', icon: CloudIcon, low: 6, high: 13 },
  { day: 'Fri', icon: RainIcon, low: 5, high: 9 },
  { day: 'Sat', icon: WindIcon, low: 3, high: 8 },
  { day: 'Sun', icon: SunIcon, low: 2, high: 11 },
  { day: 'Mon', icon: SunIcon, low: 4, high: 14 },
];

// The week's range, so every day's bar sits on the same scale.
const MIN = Math.min(...DAYS.map((d) => d.low));
const MAX = Math.max(...DAYS.map((d) => d.high));
const at = (t: number) => `${((t - MIN) / (MAX - MIN)) * 100}%`;

// A weather card: strong glass for the card, subtle panes for each hour,
// and each day's range as a bar cut into a well.
export default function Weather() {
  return (
    <GlassPanel intensity="strong" radius="sheet" padding="sm" style={{ width: 'min(100%, 25rem)' }}>
      <GlassStack gap={6}>
        <GlassCluster justify="between" style={{ alignItems: 'flex-start' }}>
          <GlassStack gap={1}>
            <h2 className="glass-h4">Stockholm</h2>
            <p className="glass-small">Mostly cloudy, clearing later</p>
          </GlassStack>
          <CloudIcon width="2.5rem" height="2.5rem" />
        </GlassCluster>

        <GlassCluster gap={3} style={{ alignItems: 'baseline' }}>
          <span className="glass-display" style={{ lineHeight: 0.9 }}>11°</span>
          <span className="glass-small">H 13° · L 6°</span>
        </GlassCluster>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 'var(--space-2)' }}>
          {HOURS.map(({ at: hour, icon: Icon, temp }) => (
            <GlassPanel
              key={hour}
              intensity="subtle"
              radius="field"
              padding="none"
              pointerLight={false}
              style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-2)', padding: 'var(--space-3) 0' }}
            >
              <span className="glass-caption">{hour}</span>
              <Icon />
              <span className="glass-label" style={{ color: 'var(--color-text)' }}>{temp}°</span>
            </GlassPanel>
          ))}
        </div>

        <GlassDivider />

        <GlassStack as="ul" gap={3} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {DAYS.map(({ day, icon: Icon, low, high }) => (
            <li key={day} style={{ display: 'grid', gridTemplateColumns: '3.5rem 1.5rem 2rem 1fr 2rem', alignItems: 'center', gap: 'var(--space-3)' }}>
              <span className="glass-label" style={{ color: 'var(--color-text)' }}>{day}</span>
              <Icon />
              <span className="glass-small" style={{ textAlign: 'right' }}>{low}°</span>
              <span
                aria-label={`${low}° to ${high}°`}
                style={{ position: 'relative', height: '0.375rem', borderRadius: 'var(--radius-round)', background: 'var(--color-well)' }}
              >
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    left: at(low),
                    right: `calc(100% - ${at(high)})`,
                    borderRadius: 'inherit',
                    background: 'linear-gradient(90deg, var(--color-info), oklch(0.86 0.09 180))',
                  }}
                />
              </span>
              <span className="glass-small" style={{ color: 'var(--color-text)' }}>{high}°</span>
            </li>
          ))}
        </GlassStack>
      </GlassStack>
    </GlassPanel>
  );
}

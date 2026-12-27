import type { ComponentType } from 'react';
import { GlassCluster, GlassDivider, GlassPanel, GlassStack } from 'glass-design-system';
import { CloudIcon, RainIcon, SunIcon, WindIcon } from '../demos/icons';

type Icon = ComponentType<{ width?: string; height?: string }>;

const HOURS: { at: string; icon: Icon; sky: string; temp: number }[] = [
  { at: 'Now', icon: CloudIcon, sky: 'Cloudy', temp: 11 },
  { at: '14', icon: CloudIcon, sky: 'Cloudy', temp: 12 },
  { at: '15', icon: SunIcon, sky: 'Sunny', temp: 13 },
  { at: '16', icon: SunIcon, sky: 'Sunny', temp: 13 },
  { at: '17', icon: CloudIcon, sky: 'Cloudy', temp: 11 },
  { at: '18', icon: RainIcon, sky: 'Rain', temp: 9 },
];

const DAYS: { day: string; icon: Icon; sky: string; low: number; high: number }[] = [
  { day: 'Today', icon: CloudIcon, sky: 'Cloudy', low: 6, high: 13 },
  { day: 'Fri', icon: RainIcon, sky: 'Rain', low: 5, high: 9 },
  { day: 'Sat', icon: WindIcon, sky: 'Windy', low: 3, high: 8 },
  { day: 'Sun', icon: SunIcon, sky: 'Sunny', low: 2, high: 11 },
  { day: 'Mon', icon: SunIcon, sky: 'Sunny', low: 4, high: 14 },
];

// The week's range, so every day's bar sits on the same scale.
const MIN = Math.min(...DAYS.map((d) => d.low));
const MAX = Math.max(...DAYS.map((d) => d.high));
const at = (t: number) => `${((t - MIN) / (MAX - MIN)) * 100}%`;

// A weather card: strong glass for the card, subtle panes for each hour,
// and each day's range as a bar cut into a well. The icons are hidden from
// screen readers, so each one has its word beside it.
const Weather = () => {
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
          {HOURS.map(({ at: hour, icon: Icon, sky, temp }) => (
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
              <span className="glass-sr-only">{sky}</span>
              <span className="glass-label" style={{ color: 'var(--color-text)' }}>{temp}°</span>
            </GlassPanel>
          ))}
        </div>

        <GlassDivider />

        <GlassStack as="ul" gap={3} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {DAYS.map(({ day, icon: Icon, sky, low, high }) => (
            <li key={day} style={{ display: 'grid', gridTemplateColumns: '3.5rem 1.5rem 2rem 1fr 2rem', alignItems: 'center', gap: 'var(--space-3)' }}>
              <span className="glass-label" style={{ color: 'var(--color-text)' }}>
                {day}
                <span className="glass-sr-only">: {sky}</span>
              </span>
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
};

export default Weather;

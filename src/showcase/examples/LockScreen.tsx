import { useEffect, useState } from 'react';
import { GlassAvatar, GlassBackdrop, GlassButton, GlassCluster, GlassPanel, GlassProgress, GlassStack } from 'glass-design-system';
import { CameraIcon, FlashlightIcon, PauseIcon, PlayIcon } from '../demos/icons';

const NOTES = [
  { who: 'Grace Hopper', text: 'Found the bug. It was a moth. Pushing the fix now.', when: 'now' },
  { who: 'Alan Turing', text: 'Lunch at the usual place? I’ll bring the Enigma notes.', when: '12m' },
];

const clock = (d: Date) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const day = (d: Date) => d.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });

// A phone's lock screen on its own swaying aurora: the backdrop is the
// wallpaper, and every pane on it is subtle so the colour shows through.
const LockScreen = () => {
  const [now, setNow] = useState(() => new Date());
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="glass-stage"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 'min(100%, 22rem)',
        minHeight: '42rem',
        padding: 'var(--space-12) var(--space-4) var(--space-6)',
        borderRadius: 'var(--radius-sheet)',
        boxShadow: 'inset 0 0 0 1px var(--color-line-strong), var(--elevation-3)',
      }}
    >
      <GlassBackdrop palette="aurora" motion="sway" texture="grain" />

      <GlassStack gap={1} style={{ alignItems: 'center', textAlign: 'center' }}>
        <p className="glass-label" style={{ color: 'var(--color-text-muted)' }}>{day(now)}</p>
        <p className="glass-display" style={{ fontVariantNumeric: 'tabular-nums' }}>{clock(now)}</p>
      </GlassStack>

      <GlassStack gap={2} style={{ marginTop: 'auto' }}>
        {NOTES.map((n) => (
          <GlassPanel key={n.who} intensity="subtle" radius="card" padding="none" style={{ padding: 'var(--space-3) var(--space-4)' }}>
            <GlassCluster gap={3} style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
              <GlassAvatar name={n.who} aria-hidden="true" />
              <GlassStack gap={1} style={{ minWidth: 0, flex: 1 }}>
                <GlassCluster justify="between">
                  <span className="glass-label" style={{ color: 'var(--color-text)' }}>{n.who}</span>
                  <span className="glass-caption">{n.when}</span>
                </GlassCluster>
                <span className="glass-small">{n.text}</span>
              </GlassStack>
            </GlassCluster>
          </GlassPanel>
        ))}

        <GlassPanel intensity="subtle" radius="card" padding="none" style={{ padding: 'var(--space-4)' }}>
          <GlassStack gap={3}>
            <GlassCluster gap={3} style={{ flexWrap: 'nowrap' }}>
              <span
                aria-hidden="true"
                style={{
                  width: '2.5rem',
                  height: '2.5rem',
                  flex: 'none',
                  borderRadius: 'var(--radius-chip)',
                  background: 'radial-gradient(circle at 30% 30%, oklch(0.75 0.14 165), oklch(0.42 0.16 300) 70%)',
                }}
              />
              <GlassStack gap={1} style={{ flex: 1, minWidth: 0 }}>
                <span className="glass-label" style={{ color: 'var(--color-text)' }}>Northern lights</span>
                <span className="glass-caption">Kosta Ensemble</span>
              </GlassStack>
              <GlassButton icon size="sm" variant="ghost" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}>
                {playing ? <PauseIcon /> : <PlayIcon />}
              </GlassButton>
            </GlassCluster>
            <GlassProgress aria-label="Position" value={38} size="sm" />
          </GlassStack>
        </GlassPanel>
      </GlassStack>

      <GlassCluster justify="between" style={{ marginTop: 'var(--space-8)', paddingInline: 'var(--space-4)' }}>
        <GlassButton icon size="lg" aria-label="Torch">
          <FlashlightIcon />
        </GlassButton>
        <GlassButton icon size="lg" aria-label="Camera">
          <CameraIcon />
        </GlassButton>
      </GlassCluster>
    </div>
  );
};

export default LockScreen;

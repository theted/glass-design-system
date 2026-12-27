import type { CSSProperties } from 'react';
import { GlassGrid, GlassPanel, GlassProvider } from 'glass-design-system';

const LEVELS = [
  { name: 'Unlit', glint: 0, sheen: 0, about: 'glint 0, sheen 0. An even rim, and hovering changes nothing.' },
  { name: 'Default', glint: 0.6, sheen: 0.12, about: 'glint 0.6, sheen 0.12. A soft glint that turns toward you and brightens a little.' },
  { name: 'Bright', glint: 1, sheen: 0.32, about: 'glint 1, sheen 0.32. For a single hero pane under a sun.' },
];

// The light is two knobs. Set them on :root for the app, or retune a
// region with a provider (or plain CSS: .unlit { --glass-glint: 0 }).
const ThemingLight = () => {
  return (
    <GlassGrid min="13rem" style={{ width: '100%' }}>
      {LEVELS.map(({ name, glint, sheen, about }) => (
        <GlassProvider key={name} glint={glint} sheen={sheen}>
          <GlassPanel radius="card" className="glass-stack" style={{ '--glass-gap': 'var(--space-2)' } as CSSProperties}>
            <h3 className="glass-h4">{name}</h3>
            <p className="glass-small">{about}</p>
          </GlassPanel>
        </GlassProvider>
      ))}
    </GlassGrid>
  );
};

export default ThemingLight;

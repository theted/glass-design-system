import { GlassButton, GlassGrid, GlassPanel, GlassProvider, GlassStack } from 'glass-design-system';
import type { GlassConfig } from 'glass-design-system';

const KNOBS: { name: string; about: string; set: Partial<GlassConfig> }[] = [
  { name: 'roundness 0', about: 'Every corner square.', set: { roundness: 0 } },
  { name: 'roundness 2', about: 'Twice as round, buttons too.', set: { roundness: 2 } },
  { name: 'edge 3', about: 'A thick rim, and more of it to catch the light.', set: { edge: 3 } },
  { name: 'shadow 0', about: 'Flat on the page.', set: { shadow: 0 } },
  { name: 'shadow 2', about: 'Floating high above it.', set: { shadow: 2 } },
  { name: 'saturation 0', about: 'Grey glass, whatever is behind it.', set: { saturation: 0 } },
];

const ThemingEffects = () => {
  return (
    <GlassGrid min="16rem" gap={8} style={{ width: '100%' }}>
      {KNOBS.map(({ name, about, set }) => (
        <GlassProvider key={name} {...set}>
          <GlassPanel>
            <GlassStack gap={3}>
              <h3 className="glass-h4">{name}</h3>
              <p className="glass-small">{about}</p>
              <div>
                <GlassButton size="sm">A button</GlassButton>
              </div>
            </GlassStack>
          </GlassPanel>
        </GlassProvider>
      ))}
    </GlassGrid>
  );
};

export default ThemingEffects;

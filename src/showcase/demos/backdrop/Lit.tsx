import { GlassBackdrop, GlassPanel, GlassProvider, GlassStack } from 'glass-design-system';

// dusk, dawn and lagoon are the only palettes with a light source. Raise the
// glint with them, so the rims catch the light from the corner the sun is in.
const BackdropLit = () => {
  return (
    <GlassProvider glint={0.9} sheen={0.2}>
      <div className="glass-stage" style={{ display: 'grid', placeItems: 'center', width: '100%', minHeight: '20rem', borderRadius: 'var(--radius-sheet)', padding: 'var(--space-8)' }}>
        <GlassBackdrop palette="dusk" texture="grain" />
        <GlassPanel intensity="strong" glow style={{ maxWidth: '20rem' }}>
          <GlassStack gap={3}>
            <h3 className="glass-h3">Low sun</h3>
            <p className="glass-small">A wide, soft bloom in the top right. Hover the pane: its rim catches the light there.</p>
          </GlassStack>
        </GlassPanel>
      </div>
    </GlassProvider>
  );
};

export default BackdropLit;

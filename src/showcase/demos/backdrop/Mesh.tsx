import { GlassBackdrop, GlassButton, GlassPanel, GlassStack } from 'glass-design-system';

// A mesh palette paints its fields over each other instead of glowing out
// of the dark, so colour fills the whole box and nothing reads as a light.
const BackdropMesh = () => {
  return (
    <div className="glass-stage" style={{ display: 'grid', placeItems: 'center', width: '100%', minHeight: '20rem', borderRadius: 'var(--radius-sheet)', padding: 'var(--space-8)' }}>
      <GlassBackdrop palette="opal" motion="swirl" texture="grain" />
      <GlassPanel intensity="strong" style={{ maxWidth: '20rem' }}>
        <GlassStack gap={4}>
          <h3 className="glass-h3">Colour everywhere</h3>
          <p className="glass-small">Opal turns slowly behind this pane: teal, blue, violet and rose, each blending into the next.</p>
          <div>
            <GlassButton variant="primary">Looks good</GlassButton>
          </div>
        </GlassStack>
      </GlassPanel>
    </div>
  );
};

export default BackdropMesh;

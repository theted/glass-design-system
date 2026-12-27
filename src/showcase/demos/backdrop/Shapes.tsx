import { GLASS_SHAPES, GlassBackdrop, GlassGrid, GlassPanel } from 'glass-design-system';

// Five shapes floating over the colour, each tinted by the palette it's on.
// A pane in front shows what they're for: something with an edge to blur.
const SHAPES = GLASS_SHAPES.filter((s) => s !== 'none');
const ON = { orbs: 'reef', halos: 'tide', beams: 'glacier', shards: 'opal' } as const;

const BackdropShapes = () => {
  return (
    <GlassGrid min="14rem" gap={3} style={{ width: '100%' }}>
      {SHAPES.map((shape) => (
        <figure key={shape} style={{ margin: 0 }}>
          <div
            className="glass-stage"
            style={{ display: 'grid', placeItems: 'center', aspectRatio: '4 / 3', borderRadius: 'var(--radius-card)' }}
          >
            <GlassBackdrop palette={ON[shape]} shape={shape} texture="grain" />
            <GlassPanel radius="field" padding="sm" pointerLight={false} style={{ width: '46%', height: '38%' }} />
          </div>
          <figcaption className="glass-caption" style={{ marginTop: 'var(--space-2)' }}>
            {shape} on {ON[shape]}
          </figcaption>
        </figure>
      ))}
    </GlassGrid>
  );
};

export default BackdropShapes;

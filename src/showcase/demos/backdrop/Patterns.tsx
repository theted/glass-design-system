import { GLASS_TEXTURES, GlassBackdrop, GlassGrid } from 'glass-design-system';

// Grain plus one pattern. Patterns are overlaid, so each line picks up the
// colour beneath it.
const PATTERNS = GLASS_TEXTURES.filter((t) => t !== 'none' && t !== 'grain');

const BackdropPatterns = () => {
  return (
    <GlassGrid min="11rem" gap={3} style={{ width: '100%' }}>
      {PATTERNS.map((pattern) => (
        <figure key={pattern} style={{ margin: 0 }}>
          <div className="glass-stage" style={{ aspectRatio: '4 / 3', borderRadius: 'var(--radius-card)' }}>
            <GlassBackdrop palette="lagoon" motion={false} texture={['grain', pattern]} />
          </div>
          <figcaption className="glass-caption" style={{ marginTop: 'var(--space-2)' }}>{pattern}</figcaption>
        </figure>
      ))}
    </GlassGrid>
  );
};

export default BackdropPatterns;

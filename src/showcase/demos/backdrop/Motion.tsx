import { useState } from 'react';
import { GLASS_MOTIONS, GlassBackdrop, GlassPanel, GlassSegmented, GlassSlider, GlassStack } from 'glass-design-system';
import type { GlassMotion } from 'glass-design-system';

// Five kinds of motion, all large and slow. speed is seconds per beat (each
// field takes 7 to 40 beats); it's turned down here so you can see it move.
const BackdropMotion = () => {
  const [motion, setMotion] = useState<GlassMotion>('swirl');
  const [speed, setSpeed] = useState(1.5);

  return (
    <div className="glass-stage" style={{ display: 'grid', placeItems: 'center', width: '100%', minHeight: '22rem', borderRadius: 'var(--radius-sheet)', padding: 'var(--space-6)' }}>
      <GlassBackdrop palette="aurora" motion={motion} speed={speed} texture="grain" />
      <GlassPanel intensity="strong" radius="card" padding="sm" style={{ width: 'min(100%, 26rem)' }}>
        <GlassStack gap={6}>
          <GlassSegmented size="sm" block aria-label="Motion" options={GLASS_MOTIONS} value={motion} onChange={setMotion} />
          <GlassSlider label="Seconds per beat" min={0.5} max={8} step={0.5} value={speed} onChange={setSpeed} format={(v) => `${v}s`} />
        </GlassStack>
      </GlassPanel>
    </div>
  );
};

export default BackdropMotion;

import { useState } from 'react';
import {
  GlassButton,
  GlassCluster,
  GlassField,
  GlassGrid,
  GlassInput,
  GlassPanel,
  GlassProvider,
  GlassSegmented,
  GlassStack,
} from 'glass-design-system';

const PADDINGS = [
  { name: 'Tight', padding: 0.6 },
  { name: 'Normal', padding: 1 },
  { name: 'Airy', padding: 1.5 },
];

const SIZES = ['S', 'M', 'L'] as const;

// The same card three times. In CSS: .sidebar { --glass-padding: 0.6 }
const ThemingPadding = () => {
  const [size, setSize] = useState<(typeof SIZES)[number]>('M');
  return (
    <GlassGrid min="15rem" gap={6} style={{ width: '100%', alignItems: 'start' }}>
      {PADDINGS.map(({ name, padding }) => (
        <GlassProvider key={name} padding={padding}>
          <GlassPanel radius="card" padding="sm">
            <GlassStack gap={4}>
              <GlassStack gap={1}>
                <h3 className="glass-h4">{name}</h3>
                <p className="glass-caption">padding {padding}</p>
              </GlassStack>
              <GlassField label="Name">
                <GlassInput defaultValue="Low tide" />
              </GlassField>
              <GlassSegmented block aria-label="Size" options={SIZES} value={size} onChange={setSize} />
              <GlassCluster>
                <GlassButton variant="primary">Save</GlassButton>
                <GlassButton variant="ghost">Cancel</GlassButton>
              </GlassCluster>
            </GlassStack>
          </GlassPanel>
        </GlassProvider>
      ))}
    </GlassGrid>
  );
};

export default ThemingPadding;

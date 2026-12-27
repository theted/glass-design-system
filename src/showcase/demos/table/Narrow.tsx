import { useState } from 'react';
import { GlassPanel, GlassSegmented, GlassStack, GlassTable } from 'glass-design-system';

const FERRIES = [
  { to: 'Bornholm', leaves: '08:30', arrives: '09:50', gate: 'A2', price: 249 },
  { to: 'Świnoujście', leaves: '11:15', arrives: '18:00', gate: 'B1', price: 595 },
  { to: 'Visby', leaves: '16:05', arrives: '19:20', gate: 'A1', price: 410 },
];

const Narrow = () => {
  const [narrow, setNarrow] = useState<'scroll' | 'stack'>('stack');

  return (
    <GlassStack gap={4} style={{ width: 'min(100%, 22rem)', marginInline: 'auto' }}>
      <GlassSegmented block aria-label="When it’s narrow" options={['stack', 'scroll'] as const} value={narrow} onChange={setNarrow} />
      <GlassPanel padding="none" radius="card">
        <GlassTable
          caption="Ferries from Ystad"
          rowKey="to"
          rows={FERRIES}
          narrow={narrow}
          columns={[
            { key: 'to', header: 'To', sortable: true },
            { key: 'leaves', header: 'Leaves', align: 'end', sortable: true },
            { key: 'arrives', header: 'Arrives', align: 'end' },
            { key: 'gate', header: 'Gate' },
            { key: 'price', header: 'Price', align: 'end', sortable: true, cell: (f) => `${f.price} kr` },
          ]}
        />
      </GlassPanel>
    </GlassStack>
  );
};

export default Narrow;

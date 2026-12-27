import { useState } from 'react';
import { GlassPanel, GlassStack, GlassSwitch, GlassTable } from 'glass-design-system';

const ELEMENTS = `Hydrogen H 1.008,Helium He 4.0026,Lithium Li 6.94,Beryllium Be 9.0122,Boron B 10.81,Carbon C 12.011,Nitrogen N 14.007,Oxygen O 15.999,Fluorine F 18.998,Neon Ne 20.180,Sodium Na 22.990,Magnesium Mg 24.305,Aluminium Al 26.982,Silicon Si 28.085,Phosphorus P 30.974,Sulfur S 32.06,Chlorine Cl 35.45,Argon Ar 39.95,Potassium K 39.098,Calcium Ca 40.078`
  .split(',')
  .map((line, i) => {
    const [name, symbol, weight] = line.split(' ');
    return { number: i + 1, name, symbol, weight: Number(weight) };
  });

const Long = () => {
  const [loading, setLoading] = useState(false);

  return (
    <GlassStack gap={4}>
      <GlassSwitch checked={loading} onChange={setLoading}>Still loading</GlassSwitch>
      <GlassPanel padding="none" radius="card">
        <GlassTable
          size="sm"
          caption="Elements"
          hideCaption
          rowKey="number"
          rowHeader="name"
          rows={ELEMENTS}
          loading={loading}
          maxHeight="18rem"
          columns={[
            { key: 'number', header: 'No.', align: 'end', sortable: true, width: '5rem' },
            { key: 'name', header: 'Element', sortable: true },
            { key: 'symbol', header: 'Symbol' },
            { key: 'weight', header: 'Weight', align: 'end', sortable: 'desc', cell: (e) => e.weight.toFixed(3) },
          ]}
        />
      </GlassPanel>
    </GlassStack>
  );
};

export default Long;

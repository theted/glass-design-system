import { useState } from 'react';
import { GlassCommand, GlassPanel } from 'glass-design-system';
import { GlobeIcon } from '../icons';

const PLACES = [
  ['Ystad', 'Skåne'], ['Öland', 'Kalmar'], ['Växjö', 'Kronoberg'], ['Göteborg', 'Västra Götaland'], ['Åre', 'Jämtland'],
  ['Umeå', 'Västerbotten'], ['Örebro', 'Örebro'], ['Kiruna', 'Norrbotten'], ['Visby', 'Gotland'], ['Kosta', 'Kronoberg'],
].map(([label, hint]) => ({ id: label, label, hint, icon: <GlobeIcon /> }));

const Inline = () => {
  const [place, setPlace] = useState('Kosta');

  return (
    <div style={{ width: 'min(100%, 26rem)', marginInline: 'auto' }}>
      <GlassPanel intensity="strong" radius="sheet" padding="none">
        <GlassCommand
          label="Find a place"
          items={PLACES}
          onSelect={(item) => setPlace(item.label)}
          footer={<span>Showing the weather in {place}</span>}
        />
      </GlassPanel>
    </div>
  );
};

export default Inline;

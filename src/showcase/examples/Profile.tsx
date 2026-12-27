import { useState } from 'react';
import { GlassAvatar, GlassBackdrop, GlassBadge, GlassButton, GlassCluster, GlassPanel, GlassStack } from 'glass-design-system';
import { CheckIcon, GithubIcon, GlobeIcon, PlusIcon } from '../demos/icons';

const STATS = [
  { label: 'Snippets', value: '148' },
  { label: 'Stars', value: '2.4k' },
  { label: 'Following', value: '61' },
];

// A profile card with its own small backdrop as a cover: halos on reef,
// held still. The avatar overlaps the cover's edge.
const Profile = () => {
  const [following, setFollowing] = useState(false);

  return (
    <GlassPanel intensity="strong" radius="sheet" padding="none" style={{ width: 'min(100%, 22rem)', overflow: 'hidden' }}>
      <div className="glass-stage" style={{ height: '7.5rem' }}>
        <GlassBackdrop palette="reef" shape="halos" motion={false} texture="grain" />
      </div>
      <GlassStack gap={4} style={{ padding: '0 var(--space-6) var(--space-6)', marginTop: '-1.75rem', position: 'relative', zIndex: 1 }}>
        <GlassCluster justify="between" style={{ alignItems: 'flex-end' }}>
          <GlassAvatar size="lg" name="Ada Lovelace" />
          <GlassButton
            size="sm"
            variant={following ? 'secondary' : 'primary'}
            aria-pressed={following}
            onClick={() => setFollowing(!following)}
          >
            {following ? <CheckIcon /> : <PlusIcon />}
            {following ? 'Following' : 'Follow'}
          </GlassButton>
        </GlassCluster>

        <GlassStack gap={2}>
          <GlassCluster gap={2}>
            <h2 className="glass-h3">Ada Lovelace</h2>
            <GlassBadge tone="success" dot>Online</GlassBadge>
          </GlassCluster>
          <p className="glass-body">Writes the notes on the engine. Collects small, sharp functions and gives them good names.</p>
        </GlassStack>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-2)' }}>
          {STATS.map((s) => (
            <GlassPanel key={s.label} intensity="subtle" radius="field" padding="none" pointerLight={false} style={{ padding: 'var(--space-3)', textAlign: 'center' }}>
              <div className="glass-h4" style={{ color: 'var(--color-text)' }}>{s.value}</div>
              <div className="glass-caption">{s.label}</div>
            </GlassPanel>
          ))}
        </div>

        <GlassCluster gap={2}>
          <GlassButton size="sm" variant="ghost" as="a" href="#profile">
            <GithubIcon /> ada
          </GlassButton>
          <GlassButton size="sm" variant="ghost" as="a" href="#profile">
            <GlobeIcon /> lovelace.dev
          </GlassButton>
        </GlassCluster>
      </GlassStack>
    </GlassPanel>
  );
};

export default Profile;

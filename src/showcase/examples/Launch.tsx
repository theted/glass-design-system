import { useState } from 'react';
import { GlassBackdrop, GlassBadge, GlassButton, GlassCluster, GlassInput, GlassPanel, GlassStack } from 'glass-design-system';
import { CheckIcon } from '../demos/icons';

// A launch page on a slowly swirling nebula, dots laid over it. The words
// sit straight on the backdrop; only the form is glass.
const Launch = () => {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  return (
    <div
      className="glass-stage"
      style={{
        display: 'grid',
        placeItems: 'center',
        width: '100%',
        minHeight: '34rem',
        padding: 'var(--space-16) var(--space-gutter)',
        borderRadius: 'var(--radius-sheet)',
        boxShadow: 'inset 0 0 0 1px var(--color-line)',
      }}
    >
      <GlassBackdrop palette="nebula" motion="swirl" texture={['grain', 'dots']} />

      <GlassStack gap={6} style={{ maxWidth: '38rem', alignItems: 'center', textAlign: 'center' }}>
        <GlassBadge tone="light">Opening in November</GlassBadge>
        <h2 className="glass-h1">Notes that drift into place.</h2>
        <p className="glass-lede">
          Write anywhere, and Driftwood quietly files it next to the things it belongs with. No folders, no tags.
        </p>

        {joined ? (
          <GlassPanel intensity="strong" radius="round" padding="none" style={{ padding: 'var(--space-3) var(--space-6)' }}>
            <GlassCluster gap={2}>
              <CheckIcon style={{ color: 'var(--color-success)' }} />
              <span className="glass-small" style={{ color: 'var(--color-text)' }}>You’re on the list. We’ll write once, when it opens.</span>
            </GlassCluster>
          </GlassPanel>
        ) : (
          <GlassPanel
            as="form"
            intensity="strong"
            radius="round"
            padding="none"
            onSubmit={(e) => {
              e.preventDefault();
              setJoined(true);
            }}
            style={{ display: 'flex', gap: 'var(--space-2)', width: 'min(100%, 28rem)', padding: 'var(--space-2)' }}
          >
            <GlassInput
              type="email"
              required
              aria-label="Email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ flex: 1, minWidth: 0, borderRadius: 'var(--radius-round)' }}
            />
            <GlassButton type="submit" variant="primary">
              Join the list
            </GlassButton>
          </GlassPanel>
        )}
        <p className="glass-caption">4,180 people waiting. No spam, one email.</p>
      </GlassStack>
    </div>
  );
};

export default Launch;

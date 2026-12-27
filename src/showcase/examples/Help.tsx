import { useState } from 'react';
import { GlassButton, GlassCluster, GlassDisclosure, GlassInput, GlassPanel, GlassSegmented, GlassStack } from 'glass-design-system';
import { MailIcon, SearchIcon } from '../demos/icons';

type Topic = 'Account' | 'Billing' | 'Sharing';

const FAQ: { topic: Topic; q: string; a: string }[] = [
  { topic: 'Account', q: 'How do I change my email address?', a: 'Open Settings, then Account. We send a link to the new address; the change takes effect once you open it.' },
  { topic: 'Account', q: 'Can I sign in with a passkey?', a: 'Yes. Add one under Settings, Security. Your password keeps working until you remove it.' },
  { topic: 'Billing', q: 'When am I charged?', a: 'On the day you subscribed, every month or year. Receipts arrive by email and live under Billing.' },
  { topic: 'Billing', q: 'Can I get a refund?', a: 'Within 14 days of any charge, no questions asked. Write to us from the button below.' },
  { topic: 'Sharing', q: 'Who can see a shared snippet?', a: 'Anyone with the link. Turn the link off and it stops working at once, for everyone.' },
  { topic: 'Sharing', q: 'Can people edit what I share?', a: 'Only if you invite them as editors. Everyone else can read, copy and comment.' },
];

// Search narrows the list; the questions share a name, so opening one
// closes the one before.
const Help = () => {
  const [topic, setTopic] = useState<Topic>('Account');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = FAQ.filter((f) => (q ? `${f.q} ${f.a}`.toLowerCase().includes(q) : f.topic === topic));

  return (
    <GlassPanel intensity="strong" radius="sheet" padding="sm" style={{ width: 'min(100%, 32rem)' }}>
      <GlassStack gap={6}>
        <GlassStack gap={2}>
          <h2 className="glass-h3">How can we help?</h2>
          <GlassInput
            type="search"
            aria-label="Search the help centre"
            placeholder="Search questions"
            leading={<SearchIcon />}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </GlassStack>

        {!q && <GlassSegmented block size="sm" aria-label="Topic" options={['Account', 'Billing', 'Sharing']} value={topic} onChange={setTopic} />}

        <div>
          {shown.map((f) => (
            <GlassDisclosure key={f.q} name="help" summary={f.q}>
              {f.a}
            </GlassDisclosure>
          ))}
          {!shown.length && <p className="glass-small">Nothing matches “{query}”. Try fewer words, or write to us.</p>}
        </div>

        <GlassPanel intensity="subtle" radius="card" padding="none" pointerLight={false} style={{ padding: 'var(--space-4)' }}>
          <GlassCluster justify="between">
            <GlassStack gap={1}>
              <span className="glass-label" style={{ color: 'var(--color-text)' }}>Still stuck?</span>
              <span className="glass-caption">A person replies within a day.</span>
            </GlassStack>
            <GlassButton size="sm">
              <MailIcon /> Write to us
            </GlassButton>
          </GlassCluster>
        </GlassPanel>
      </GlassStack>
    </GlassPanel>
  );
};

export default Help;

import { useState } from 'react';
import { GlassAvatar, GlassBadge, GlassButton, GlassCluster, GlassDivider, GlassPanel, GlassStack } from 'glass-design-system';
import { StarIcon, TrashIcon } from '../demos/icons';

const MAIL = [
  {
    id: 1,
    from: 'Grace Hopper',
    subject: 'The fonts are in',
    when: '09:12',
    body: ['Funnel Display and Funnel Sans ship with the package now, so nothing waits on another site before the first paint.', 'Mobile got about a second quicker. I left the numbers in the pull request.'],
    unread: true,
  },
  {
    id: 2,
    from: 'Alan Turing',
    subject: 'Orbs or halos for the launch page?',
    when: 'Yesterday',
    body: ['I tried both behind the sign-up form. Orbs give the glass more to bend; halos are quieter.', 'My vote is orbs on reef. Have a look and tell me if you disagree.'],
    unread: true,
  },
  {
    id: 3,
    from: 'Katherine Johnson',
    subject: 'Re: roundness at 0.5',
    when: 'Mon',
    body: ['Agreed, half the default suits the dashboard. Nested corners still line up, I checked the dialog and the menu.'],
    unread: false,
  },
];

// Two panes of one window: the list on subtle glass, the open message on
// strong, so depth says which one you're reading.
const Inbox = () => {
  const [mail, setMail] = useState(MAIL);
  const [openId, setOpenId] = useState(1);
  const open = mail.find((m) => m.id === openId);
  const read = (id: number) => {
    setOpenId(id);
    setMail((all) => all.map((m) => (m.id === id ? { ...m, unread: false } : m)));
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))', gap: 'var(--space-3)', width: 'min(100%, 50rem)', alignItems: 'start' }}>
      <GlassPanel intensity="subtle" radius="panel" padding="none" pointerLight={false} style={{ padding: 'var(--space-2)' }}>
        <GlassCluster justify="between" style={{ padding: 'var(--space-3)' }}>
          <h2 className="glass-h4">Inbox</h2>
          <GlassBadge tone="light">{mail.filter((m) => m.unread).length} unread</GlassBadge>
        </GlassCluster>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {mail.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                className="glass-menu__item"
                aria-current={m.id === openId}
                onClick={() => read(m.id)}
                style={{ alignItems: 'flex-start', padding: 'var(--space-3)', minHeight: 0 }}
              >
                <GlassAvatar size="sm" name={m.from} aria-hidden="true" />
                <GlassStack gap={1} style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                  <GlassCluster justify="between" style={{ flexWrap: 'nowrap' }}>
                    <strong style={{ fontWeight: m.unread ? 700 : 500, color: 'var(--color-text)' }}>{m.from}</strong>
                    <span className="glass-caption">{m.when}</span>
                  </GlassCluster>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: m.unread ? 'var(--color-text)' : undefined }}>{m.subject}</span>
                </GlassStack>
              </button>
            </li>
          ))}
        </ul>
        {mail.length === 0 && <p className="glass-small" style={{ padding: 'var(--space-3)' }}>Inbox empty. New mail shows up here.</p>}
      </GlassPanel>

      <GlassPanel intensity="strong" radius="panel" padding="sm">
        {open ? (
          <GlassStack gap={4}>
            <GlassCluster justify="between" style={{ alignItems: 'flex-start' }}>
              <GlassStack gap={1}>
                <h3 className="glass-h3">{open.subject}</h3>
                <p className="glass-small">{open.from} · {open.when}</p>
              </GlassStack>
              <GlassCluster gap={1}>
                <GlassButton icon size="sm" variant="ghost" aria-label="Star">
                  <StarIcon />
                </GlassButton>
                <GlassButton
                  icon
                  size="sm"
                  variant="ghost"
                  aria-label="Delete"
                  onClick={() => {
                    const rest = mail.filter((m) => m.id !== open.id);
                    setMail(rest);
                    setOpenId(rest[0]?.id ?? 0);
                  }}
                >
                  <TrashIcon />
                </GlassButton>
              </GlassCluster>
            </GlassCluster>
            <GlassDivider />
            <div className="glass-prose">
              {open.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <GlassCluster gap={2}>
              <GlassButton variant="primary">Reply</GlassButton>
              <GlassButton>Forward</GlassButton>
            </GlassCluster>
          </GlassStack>
        ) : (
          <p className="glass-body">Pick a message to read it here.</p>
        )}
      </GlassPanel>
    </div>
  );
};

export default Inbox;

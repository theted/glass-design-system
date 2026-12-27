import { useState } from 'react';
import { GlassAvatar, GlassBadge, GlassButton, GlassCluster, GlassPanel, GlassStack } from 'glass-design-system';
import type { GlassTone } from 'glass-design-system';
import { ArrowRightIcon, PlusIcon } from '../demos/icons';

const COLUMNS = ['To do', 'Doing', 'Done'] as const;
type Column = (typeof COLUMNS)[number];

interface Card {
  id: number;
  title: string;
  tag: string;
  tone: GlassTone;
  who: string;
  in: Column;
}

const START: Card[] = [
  { id: 1, title: 'Search that forgives typos', tag: 'Feature', tone: 'info', who: 'Ada Lovelace', in: 'To do' },
  { id: 2, title: 'Toast overlaps the nav on phones', tag: 'Bug', tone: 'danger', who: 'Alan Turing', in: 'To do' },
  { id: 3, title: 'Self-host the fonts', tag: 'Speed', tone: 'success', who: 'Grace Hopper', in: 'Doing' },
  { id: 4, title: 'Write the migration guide', tag: 'Docs', tone: 'neutral', who: 'Ada Lovelace', in: 'Doing' },
  { id: 5, title: 'Roundness knob', tag: 'Feature', tone: 'info', who: 'Katherine Johnson', in: 'Done' },
];

// A board: each column is a subtle region, each card a medium pane on it.
// "Move on" sends a card to the next column.
const Board = () => {
  const [cards, setCards] = useState(START);
  const moveOn = (id: number) =>
    setCards(cards.map((c) => (c.id === id ? { ...c, in: COLUMNS[COLUMNS.indexOf(c.in) + 1] } : c)));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: 'var(--space-4)', width: 'min(100%, 54rem)', alignItems: 'start' }}>
      {COLUMNS.map((column) => {
        const own = cards.filter((c) => c.in === column);
        return (
          <GlassPanel key={column} intensity="subtle" radius="panel" padding="none" pointerLight={false} style={{ padding: 'var(--space-3)' }}>
            <GlassStack gap={3}>
              <GlassCluster justify="between" style={{ padding: 'var(--space-1) var(--space-2)' }}>
                <h3 className="glass-label" style={{ color: 'var(--color-text)' }}>
                  {column} <span style={{ color: 'var(--color-text-subtle)' }}>{own.length}</span>
                </h3>
                <GlassButton icon size="xs" variant="ghost" aria-label={`Add a card to ${column}`}>
                  <PlusIcon />
                </GlassButton>
              </GlassCluster>
              {own.map((card) => (
                <GlassPanel key={card.id} radius="card" padding="none" style={{ padding: 'var(--space-4)' }}>
                  <GlassStack gap={3}>
                    <GlassBadge tone={card.tone} style={{ alignSelf: 'flex-start' }}>{card.tag}</GlassBadge>
                    <p className="glass-body" style={{ color: 'var(--color-text)', lineHeight: 1.4 }}>{card.title}</p>
                    <GlassCluster justify="between">
                      <GlassAvatar size="sm" name={card.who} />
                      {column !== 'Done' && (
                        <GlassButton size="xs" variant="ghost" onClick={() => moveOn(card.id)}>
                          Move on <ArrowRightIcon />
                        </GlassButton>
                      )}
                    </GlassCluster>
                  </GlassStack>
                </GlassPanel>
              ))}
              {own.length === 0 && <p className="glass-small" style={{ padding: 'var(--space-4) var(--space-2)' }}>Nothing here. Move a card on to fill it.</p>}
            </GlassStack>
          </GlassPanel>
        );
      })}
    </div>
  );
};

export default Board;

import { useState } from 'react';
import { GlassButton, GlassCluster, GlassDivider, GlassPanel, GlassStack } from 'glass-design-system';
import { ChevronRightIcon, PlusIcon } from '../demos/icons';

// November 2026 starts on a Sunday; weeks here start on Monday.
const OFFSET = 6;
const DAYS = 30;
const TODAY = 13;

const EVENTS: Record<number, { at: string; what: string }[]> = {
  13: [
    { at: '09:30', what: 'Stand-up' },
    { at: '13:00', what: 'Lunch with Grace' },
    { at: '15:30', what: 'Design review: backdrops' },
  ],
  16: [{ at: '10:00', what: 'Sprint planning' }],
  19: [{ at: '14:00', what: 'Dentist' }],
  24: [
    { at: '09:00', what: 'Release 1.1' },
    { at: '16:00', what: 'Retro' },
  ],
};

// A month and the picked day's agenda. Today is the primary colour; a dot
// under a date says something is on.
const Calendar = () => {
  const [picked, setPicked] = useState(TODAY);
  const agenda = EVENTS[picked] ?? [];

  return (
    <GlassPanel intensity="strong" radius="sheet" padding="sm" style={{ width: 'min(100%, 23rem)' }}>
      <GlassStack gap={4}>
        <GlassCluster justify="between">
          <h2 className="glass-h3">November</h2>
          <GlassCluster gap={1}>
            <GlassButton icon size="sm" variant="ghost" aria-label="Previous month">
              <ChevronRightIcon style={{ rotate: '180deg' }} />
            </GlassButton>
            <GlassButton icon size="sm" variant="ghost" aria-label="Next month">
              <ChevronRightIcon />
            </GlassButton>
          </GlassCluster>
        </GlassCluster>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 'var(--space-1)', textAlign: 'center' }}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i} className="glass-caption" style={{ paddingBottom: 'var(--space-1)' }}>{d}</span>
          ))}
          {Array.from({ length: OFFSET }, (_, i) => <span key={`pad-${i}`} />)}
          {Array.from({ length: DAYS }, (_, i) => i + 1).map((day) => (
            <GlassButton
              key={day}
              icon
              size="sm"
              variant={day === picked ? 'primary' : 'ghost'}
              aria-pressed={day === picked}
              aria-label={`${day} November${EVENTS[day] ? `, ${EVENTS[day].length} events` : ''}`}
              onClick={() => setPicked(day)}
              style={{ position: 'relative', width: '100%', fontWeight: day === TODAY ? 700 : 400 }}
            >
              {day}
              {EVENTS[day] && day !== picked && (
                <span style={{ position: 'absolute', bottom: 3, left: '50%', width: 4, height: 4, translate: '-50% 0', borderRadius: '50%', background: 'var(--color-light)' }} />
              )}
            </GlassButton>
          ))}
        </div>

        <GlassDivider />

        <GlassStack gap={3}>
          <GlassCluster justify="between">
            <h3 className="glass-label" style={{ color: 'var(--color-text)' }}>
              {picked === TODAY ? 'Today' : `${picked} November`}
            </h3>
            <GlassButton size="xs" variant="ghost">
              <PlusIcon /> Add event
            </GlassButton>
          </GlassCluster>
          {agenda.length === 0 && <p className="glass-small">Nothing planned. Add an event, or enjoy the day.</p>}
          {agenda.map((e) => (
            <GlassPanel key={e.at} intensity="subtle" radius="field" padding="none" pointerLight={false} style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'baseline', padding: 'var(--space-3)' }}>
              <span className="glass-code" style={{ background: 'none', padding: 0 }}>{e.at}</span>
              <span className="glass-body" style={{ color: 'var(--color-text)', lineHeight: 1.3 }}>{e.what}</span>
            </GlassPanel>
          ))}
        </GlassStack>
      </GlassStack>
    </GlassPanel>
  );
};

export default Calendar;

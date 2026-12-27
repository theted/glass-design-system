import { GlassBadge, GlassButton, GlassCluster, GlassPanel, GlassProgress, GlassStack } from 'glass-design-system';
import type { GlassTone } from 'glass-design-system';
import { BranchIcon } from '../demos/icons';

const RUNS: { id: string; branch: string; what: string; when: string; state: string; tone: GlassTone }[] = [
  { id: 'a41f9c2', branch: 'redesign/refresh', what: 'New house look and a shapes layer', when: 'Now', state: 'Building', tone: 'light' },
  { id: '9e944ae', branch: 'main', what: 'Preload the two fonts the first screen needs', when: '2 h ago', state: 'Live', tone: 'success' },
  { id: '2f1cc51', branch: 'fix/toast', what: 'Keep the toast clear of the nav on phones', when: 'Yesterday', state: 'Failed', tone: 'danger' },
  { id: 'b244ebf', branch: 'main', what: 'Stop the page going black on link clicks', when: 'Tuesday', state: 'Live', tone: 'success' },
];

// A deploy log as a timeline: a rail down the left, a dot per run in its
// status colour, and a progress bar on the one that's still going.
const Deploys = () => {
  return (
    <GlassPanel intensity="strong" radius="sheet" padding="sm" style={{ width: 'min(100%, 32rem)' }}>
      <GlassStack gap={6}>
        <GlassCluster justify="between">
          <h2 className="glass-h3">Deploys</h2>
          <GlassButton size="sm" variant="primary">Deploy main</GlassButton>
        </GlassCluster>

        <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {RUNS.map((run, i) => (
            <li key={run.id} style={{ display: 'grid', gridTemplateColumns: '1rem 1fr', gap: 'var(--space-4)' }}>
              <span style={{ display: 'grid', justifyItems: 'center', gridTemplateRows: 'auto 1fr' }} aria-hidden="true">
                <span style={{ width: 10, height: 10, marginTop: 6, borderRadius: '50%', background: `var(--color-${run.tone === 'light' ? 'light' : run.tone})`, boxShadow: run.tone === 'light' ? '0 0 10px var(--color-light)' : undefined }} />
                {i < RUNS.length - 1 && <span style={{ width: 1, background: 'var(--color-line-strong)' }} />}
              </span>
              <GlassStack gap={2} style={{ paddingBottom: i < RUNS.length - 1 ? 'var(--space-6)' : 0 }}>
                <GlassCluster justify="between">
                  <span className="glass-body" style={{ color: 'var(--color-text)', lineHeight: 1.35 }}>{run.what}</span>
                  <GlassBadge tone={run.tone}>{run.state}</GlassBadge>
                </GlassCluster>
                <GlassCluster gap={3} className="glass-caption">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)' }}>
                    <BranchIcon width="0.9rem" height="0.9rem" /> {run.branch}
                  </span>
                  <span className="glass-code" style={{ padding: 0, background: 'none' }}>{run.id}</span>
                  <span>{run.when}</span>
                </GlassCluster>
                {run.state === 'Building' && <GlassProgress size="sm" value={64} label="Bundling" showValue />}
                {run.state === 'Failed' && (
                  <GlassCluster gap={2}>
                    <GlassButton size="xs">Read the log</GlassButton>
                    <GlassButton size="xs" variant="ghost">Run again</GlassButton>
                  </GlassCluster>
                )}
              </GlassStack>
            </li>
          ))}
        </ol>
      </GlassStack>
    </GlassPanel>
  );
};

export default Deploys;

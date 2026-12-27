import { useState } from 'react';
import { GlassBackdrop, GlassButton, GlassCluster, GlassField, GlassInput, GlassPanel, GlassProgress, GlassSegmented, GlassStack, GlassSwitch } from 'glass-design-system';
import type { GlassPalette } from 'glass-design-system';
import { CheckIcon } from '../demos/icons';

const STEPS = ['Name it', 'Pick a look', 'Invite people'] as const;
const LOOKS: GlassPalette[] = ['tide', 'reef', 'bloom', 'glacier'];

// Three steps in one pane. The progress bar says how far along you are,
// the primary button always says what it does next, and Back never loses
// what you typed.
const Onboarding = () => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('Driftwood');
  const [look, setLook] = useState<GlassPalette>('reef');
  const [invites, setInvites] = useState('');
  const [digest, setDigest] = useState(true);
  const done = step === STEPS.length;

  return (
    <GlassPanel intensity="strong" radius="sheet" padding="md" style={{ width: 'min(100%, 26rem)' }}>
      {done ? (
        <GlassStack gap={4} style={{ alignItems: 'flex-start' }}>
          <span style={{ display: 'grid', placeItems: 'center', width: '2.75rem', height: '2.75rem', borderRadius: '50%', background: 'var(--color-light)', color: 'var(--color-on-light)' }}>
            <CheckIcon />
          </span>
          <h2 className="glass-h2">{name} is ready</h2>
          <p className="glass-body">Your workspace is set up on {look}. Invitations are on their way.</p>
          <GlassCluster gap={2}>
            <GlassButton variant="primary">Open {name}</GlassButton>
            <GlassButton variant="ghost" onClick={() => setStep(0)}>Start over</GlassButton>
          </GlassCluster>
        </GlassStack>
      ) : (
        <GlassStack gap={6}>
          <GlassProgress size="sm" value={step + 1} max={STEPS.length} label={`Step ${step + 1} of ${STEPS.length}`} />
          <h2 className="glass-h2">{STEPS[step]}</h2>

          {step === 0 && (
            <GlassField label="Workspace name" hint="You can change it later.">
              <GlassInput value={name} onChange={(e) => setName(e.target.value)} />
            </GlassField>
          )}

          {step === 1 && (
            <GlassStack gap={4}>
              <div className="glass-stage" style={{ display: 'grid', placeItems: 'center', height: '8rem', borderRadius: 'var(--radius-card)' }}>
                <GlassBackdrop palette={look} shape="orbs" motion={false} texture="grain" />
                <GlassPanel radius="field" padding="none" pointerLight={false} style={{ padding: 'var(--space-2) var(--space-4)' }}>
                  <span className="glass-label" style={{ color: 'var(--color-text)' }}>{name || 'Your workspace'}</span>
                </GlassPanel>
              </div>
              <GlassSegmented block size="sm" aria-label="Backdrop" options={LOOKS} value={look} onChange={setLook} />
            </GlassStack>
          )}

          {step === 2 && (
            <GlassStack gap={4}>
              <GlassField label="Email addresses" hint="Separate them with commas.">
                <GlassInput
                  type="email"
                  multiple
                  placeholder="grace@example.com, alan@example.com"
                  value={invites}
                  onChange={(e) => setInvites(e.target.value)}
                />
              </GlassField>
              <GlassSwitch block checked={digest} onChange={setDigest}>
                Send everyone a weekly digest
              </GlassSwitch>
            </GlassStack>
          )}

          <GlassCluster justify="between">
            <GlassButton variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Back
            </GlassButton>
            <GlassButton variant="primary" disabled={step === 0 && !name.trim()} onClick={() => setStep(step + 1)}>
              {step === STEPS.length - 1 ? 'Create workspace' : `Next: ${STEPS[step + 1].toLowerCase()}`}
            </GlassButton>
          </GlassCluster>
        </GlassStack>
      )}
    </GlassPanel>
  );
};

export default Onboarding;

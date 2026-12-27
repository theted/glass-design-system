import { GlassProgress, GlassStack } from 'glass-design-system';

// The light fills the track. A label above names it and shows the value;
// format changes how the value reads.
const ProgressBasic = () => {
  return (
    <GlassStack gap={6} style={{ width: 'min(100%, 24rem)' }}>
      <GlassProgress label="Storage" value={64} format={(v) => `${v} of 100 GB`} />
      <GlassProgress label="Profile complete" value={3} max={5} format={(v, max) => `${v} of ${max} steps`} />
      <GlassProgress aria-label="Battery" value={82} size="lg" />
      <GlassProgress aria-label="Reading progress" value={30} size="sm" />
    </GlassStack>
  );
};

export default ProgressBasic;

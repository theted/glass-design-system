import { GlassProgress } from 'glass-design-system';

// No value yet: a soft band of light sweeps across. Under reduced motion
// it holds still as a dim, full track.
const ProgressIndeterminate = () => {
  return (
    <div style={{ width: 'min(100%, 24rem)' }}>
      <GlassProgress label="Preparing your export" />
    </div>
  );
};

export default ProgressIndeterminate;

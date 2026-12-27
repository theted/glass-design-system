import { useEffect, useState } from 'react';
import { GlassButton, GlassCluster, GlassPanel, GlassProgress, GlassStack } from 'glass-design-system';

// A value that changes glides to its new width.
const ProgressLive = () => {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setValue((v) => {
        const next = Math.min(100, v + 4 + Math.random() * 10);
        if (next === 100) setRunning(false);
        return next;
      });
    }, 400);
    return () => clearInterval(id);
  }, [running]);

  return (
    <GlassPanel radius="card" padding="sm" style={{ width: 'min(100%, 24rem)' }}>
      <GlassStack gap={4}>
        <GlassProgress label="holiday-photos.zip" value={value} />
        <GlassCluster justify="between">
          <span className="glass-caption">{value === 100 ? 'Uploaded.' : running ? 'Uploading…' : 'Ready to upload.'}</span>
          <GlassButton
            size="sm"
            variant={running ? 'secondary' : 'primary'}
            onClick={() => {
              if (value === 100) setValue(0);
              setRunning(!running);
            }}
          >
            {running ? 'Pause' : value === 100 ? 'Again' : 'Upload'}
          </GlassButton>
        </GlassCluster>
      </GlassStack>
    </GlassPanel>
  );
};

export default ProgressLive;

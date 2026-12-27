import { useEffect, useRef, useState } from 'react';
import { GlassBadge, GlassButton, GlassCluster, GlassPanel, GlassProgress, GlassStack } from 'glass-design-system';
import { CloseIcon, FileIcon, ImageIcon, UploadIcon } from '../demos/icons';

interface Upload {
  id: number;
  name: string;
  size: string;
  /** 0 → 100; undefined while the server is still checking it. */
  progress?: number;
}

const INITIAL: Upload[] = [
  { id: 1, name: 'cabin-at-dusk.jpg', size: '4.2 MB', progress: 100 },
  { id: 2, name: 'site-plan.pdf', size: '12.8 MB', progress: 46 },
  { id: 3, name: 'fjord-panorama.jpg', size: '28.1 MB', progress: 12 },
  { id: 4, name: 'quote-final.pdf', size: '0.4 MB' },
];

// A drop zone cut into the pane, then each file with its own progress.
// The last one is still being checked, so its bar is indeterminate. The
// file input is hidden and a button opens it, so the keyboard lands on
// something you can see.
const Uploads = () => {
  const [files, setFiles] = useState(INITIAL);
  const picker = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setFiles((all) =>
        all.map((f) => (f.progress === undefined || f.progress === 100 ? f : { ...f, progress: Math.min(100, f.progress + 0.5 + Math.random() * 2.5) })),
      );
    }, 500);
    return () => clearInterval(id);
  }, []);

  return (
    <GlassPanel intensity="strong" radius="sheet" padding="sm" style={{ width: 'min(100%, 30rem)' }}>
      <GlassStack gap={6}>
        <GlassStack gap={1}>
          <h2 className="glass-h3">Upload files</h2>
          <p className="glass-small">Photos and PDFs, up to 50 MB each.</p>
        </GlassStack>

        <div
          style={{
            display: 'grid',
            justifyItems: 'center',
            gap: 'var(--space-3)',
            padding: 'var(--space-8) var(--space-4)',
            border: '1.5px dashed var(--color-line-strong)',
            borderRadius: 'var(--radius-card)',
            background: 'var(--color-well)',
            textAlign: 'center',
          }}
        >
          <UploadIcon width="1.75rem" height="1.75rem" style={{ color: 'var(--color-text-muted)' }} />
          <span className="glass-small">Drop files here, or</span>
          <GlassButton size="sm" onClick={() => picker.current?.click()}>
            Browse files
          </GlassButton>
          <input ref={picker} type="file" multiple hidden />
        </div>

        <GlassStack as="ul" gap={4} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {files.map((f) => {
            const Icon = f.name.endsWith('.jpg') ? ImageIcon : FileIcon;
            const done = f.progress === 100;
            return (
              <li key={f.id}>
                <GlassCluster gap={3} style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
                  <Icon style={{ flex: 'none', marginTop: 2, color: 'var(--color-text-subtle)' }} />
                  <GlassStack gap={2} style={{ flex: 1, minWidth: 0 }}>
                    <GlassCluster justify="between" style={{ flexWrap: 'nowrap' }}>
                      <span className="glass-label" style={{ color: 'var(--color-text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {f.name}
                      </span>
                      {done ? (
                        <GlassBadge tone="success">Done</GlassBadge>
                      ) : (
                        <span className="glass-caption" style={{ fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                          {f.progress === undefined ? 'Checking…' : `${Math.round(f.progress)}%`}
                        </span>
                      )}
                    </GlassCluster>
                    {done ? (
                      <span className="glass-caption">{f.size}</span>
                    ) : (
                      <GlassProgress aria-label={`Uploading ${f.name}`} value={f.progress} size="sm" />
                    )}
                  </GlassStack>
                  <GlassButton icon size="xs" variant="ghost" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((x) => x.id !== f.id))}>
                    <CloseIcon />
                  </GlassButton>
                </GlassCluster>
              </li>
            );
          })}
        </GlassStack>
      </GlassStack>
    </GlassPanel>
  );
};

export default Uploads;

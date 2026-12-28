import { useState } from 'react';
import { GlassButton, GlassCheckbox, GlassCluster, GlassPanel, GlassTable } from 'glass-design-system';

const FILES = [
  { id: 'a', name: 'low-sun.wav', kind: 'Audio', size: 48.2 },
  { id: 'b', name: 'cold-water.wav', kind: 'Audio', size: 51.7 },
  { id: 'c', name: 'cover.png', kind: 'Image', size: 3.4 },
  { id: 'd', name: 'credits.md', kind: 'Text', size: 0.1 },
];

const Select = () => {
  const [files, setFiles] = useState(FILES);
  const [on, setOn] = useState<string[]>(['c']);
  const toggle = (id: string) => setOn((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));

  return (
    <GlassPanel padding="none" radius="card">
      <GlassTable
        caption="Files"
        hideCaption
        rowKey="id"
        rows={files}
        rowHeader="name"
        rowProps={(f) => ({ 'aria-selected': on.includes(f.id) })}
        empty={<GlassButton onClick={() => setFiles(FILES)}>Bring the files back</GlassButton>}
        columns={[
          {
            key: 'pick',
            width: '3.5rem',
            header: (
              <GlassCheckbox
                aria-label="All files"
                checked={files.length > 0 && on.length === files.length}
                indeterminate={on.length > 0 && on.length < files.length}
                onChange={(e) => setOn(e.target.checked ? files.map((f) => f.id) : [])}
              />
            ),
            cell: (f) => <GlassCheckbox aria-label={f.name} checked={on.includes(f.id)} onChange={() => toggle(f.id)} />,
          },
          { key: 'name', header: 'Name', sortable: true },
          { key: 'kind', header: 'Kind', sortable: true },
          { key: 'size', header: 'Size', align: 'end', sortable: 'desc', cell: (f) => `${f.size} MB` },
        ]}
      />
      <GlassCluster justify="between" style={{ padding: 'var(--space-3) var(--space-6)', borderTop: '1px solid var(--color-line)' }}>
        <span className="glass-small">{on.length ? `${on.length} selected` : 'Nothing selected'}</span>
        <GlassButton
          size="sm"
          variant="danger"
          disabled={!on.length}
          onClick={() => { setFiles((all) => all.filter((f) => !on.includes(f.id))); setOn([]); }}
        >
          Delete
        </GlassButton>
      </GlassCluster>
    </GlassPanel>
  );
};

export default Select;

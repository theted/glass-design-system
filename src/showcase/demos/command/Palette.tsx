import { useState } from 'react';
import { GlassButton, GlassCommandDialog, GlassKbd, GlassToast } from 'glass-design-system';
import type { GlassCommandItem } from 'glass-design-system';
import { BranchIcon, FileIcon, PlusIcon, SearchIcon, SettingsIcon, SunIcon } from '../icons';

const ITEMS: GlassCommandItem[] = [
  { id: 'new', label: 'New snippet', group: 'Actions', icon: <PlusIcon />, hint: '⌘ N', keywords: 'create add write' },
  { id: 'theme', label: 'Switch backdrop', group: 'Actions', icon: <SunIcon />, keywords: 'theme colour palette background' },
  { id: 'settings', label: 'Open settings', group: 'Actions', icon: <SettingsIcon />, hint: '⌘ ,', keywords: 'preferences' },
  { id: 'repo', label: 'Open repository on GitHub', group: 'Actions', icon: <BranchIcon />, keywords: 'source code' },
  { id: 'debounce', label: 'debounce.ts', group: 'Snippets', icon: <FileIcon />, hint: 'TypeScript' },
  { id: 'measure', label: 'useMeasure.tsx', group: 'Snippets', icon: <FileIcon />, hint: 'React' },
  { id: 'retry', label: 'retry-with-backoff.go', group: 'Snippets', icon: <FileIcon />, hint: 'Go' },
  { id: 'mix', label: 'oklch-mix.css', group: 'Snippets', icon: <FileIcon />, hint: 'CSS' },
];

const Palette = () => {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<GlassCommandItem | null>(null);

  return (
    <>
      <GlassButton onClick={() => setOpen(true)}>
        <SearchIcon /> Search <GlassKbd>Ctrl K</GlassKbd>
      </GlassButton>

      <GlassCommandDialog
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        label="Search snippets and actions"
        items={ITEMS}
        onSelect={setPicked}
        empty={(query) => <>Nothing matches “{query}”. Try a file name, a language or an action.</>}
        footer={
          <>
            <span><GlassKbd>↑</GlassKbd> <GlassKbd>↓</GlassKbd> to move</span>
            <span><GlassKbd>Enter</GlassKbd> to open</span>
          </>
        }
      />

      <GlassToast open={!!picked} onClose={() => setPicked(null)} tone="info">
        You picked “{picked?.label}”.
      </GlassToast>
    </>
  );
};

export default Palette;

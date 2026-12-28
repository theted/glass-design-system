import { useState } from 'react';
import { GlassCommand, GlassKbd, GlassPanel } from 'glass-design-system';
import type { GlassCommandItem } from 'glass-design-system';
import { BranchIcon, FileIcon, SettingsIcon, SunIcon } from '../demos/icons';

const COMMANDS: GlassCommandItem[] = [
  { id: 'debounce', group: 'Snippets', label: 'debounce.ts', icon: <FileIcon />, hint: 'TypeScript' },
  { id: 'measure', group: 'Snippets', label: 'useMeasure.tsx', icon: <FileIcon />, hint: 'React' },
  { id: 'retry', group: 'Snippets', label: 'retry-with-backoff.go', icon: <FileIcon />, hint: 'Go' },
  { id: 'repo', group: 'Actions', label: 'Open repository on GitHub', icon: <BranchIcon />, hint: '⌘ G' },
  { id: 'backdrop', group: 'Actions', label: 'Switch backdrop', icon: <SunIcon />, hint: '⌘ B', keywords: 'theme colour' },
  { id: 'settings', group: 'Actions', label: 'Open settings', icon: <SettingsIcon />, hint: '⌘ ,', keywords: 'preferences' },
];

const CommandPalette = () => {
  const [last, setLast] = useState<string>();

  return (
    <GlassPanel intensity="strong" radius="sheet" padding="none" style={{ width: 'min(100%, 36rem)' }}>
      <GlassCommand
        label="Search snippets and actions"
        items={COMMANDS}
        onSelect={(item) => setLast(item.label)}
        trailing={<GlassKbd>Esc</GlassKbd>}
        empty={(query) => <>Nothing matches “{query}”. Try a file name or an action.</>}
        footer={last ? <span>You opened {last}.</span> : <span>Try “rwb”, or “theme”.</span>}
      />
    </GlassPanel>
  );
};

export default CommandPalette;

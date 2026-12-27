import { useState } from 'react';
import { GlassButton, GlassCheckbox, GlassDrawer, GlassMenu, GlassMenuItem, GlassStack } from 'glass-design-system';
import { FileIcon, HeartIcon, SettingsIcon } from '../icons';

const Sides = () => {
  const [side, setSide] = useState<'left' | 'bottom' | null>(null);
  const close = () => setSide(null);

  return (
    <>
      <GlassButton onClick={() => setSide('left')}>Menu, from the left</GlassButton>
      <GlassButton onClick={() => setSide('bottom')}>Filters, from the bottom</GlassButton>

      <GlassDrawer side="left" size="sm" open={side === 'left'} onClose={close} title="Snippets">
        <GlassMenu>
          <GlassMenuItem icon={<FileIcon />} hint="128" aria-current="page" onClick={close}>All snippets</GlassMenuItem>
          <GlassMenuItem icon={<HeartIcon />} hint="12" onClick={close}>Favourites</GlassMenuItem>
          <GlassMenuItem icon={<SettingsIcon />} onClick={close}>Settings</GlassMenuItem>
        </GlassMenu>
      </GlassDrawer>

      <GlassDrawer
        side="bottom"
        open={side === 'bottom'}
        onClose={close}
        title="Filters"
        footer={<GlassButton variant="primary" block onClick={close}>Show 34 snippets</GlassButton>}
      >
        <GlassStack gap={3}>
          <GlassCheckbox label="TypeScript" defaultChecked />
          <GlassCheckbox label="Go" defaultChecked />
          <GlassCheckbox label="CSS" />
          <GlassCheckbox label="Only my own" description="Hide the ones shared with you." />
        </GlassStack>
      </GlassDrawer>
    </>
  );
};

export default Sides;

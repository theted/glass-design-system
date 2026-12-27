import { useState } from 'react';
import {
  GlassBadge, GlassButton, GlassCluster, GlassDrawer, GlassField,
  GlassInput, GlassSelect, GlassStack, GlassTextarea,
} from 'glass-design-system';

const Detail = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <GlassButton onClick={() => setOpen(true)}>Edit order 1042</GlassButton>

      <GlassDrawer
        open={open}
        onClose={close}
        title="Order 1042"
        description="Six tumblers, sea green. Ordered by Ada Lovelace on 3 December."
        footer={
          <>
            <GlassButton variant="ghost" onClick={close}>Cancel</GlassButton>
            <GlassButton variant="primary" type="submit" form="order">Save changes</GlassButton>
          </>
        }
      >
        <GlassStack as="form" id="order" gap={6} onSubmit={(e) => { e.preventDefault(); close(); }}>
          <GlassCluster>
            <GlassBadge tone="success" dot>Paid</GlassBadge>
            <GlassBadge>Hand blown</GlassBadge>
          </GlassCluster>
          <GlassField label="Deliver to">
            <GlassInput defaultValue="Ada Lovelace" autoComplete="name" />
          </GlassField>
          <GlassField label="Send with">
            <GlassSelect defaultValue="post">
              <option value="post">The post, 3 days</option>
              <option value="courier">A courier, tomorrow</option>
              <option value="pickup">They pick it up</option>
            </GlassSelect>
          </GlassField>
          <GlassField label="Note to the packer" optional>
            <GlassTextarea rows={4} placeholder="Two boxes, please" />
          </GlassField>
        </GlassStack>
      </GlassDrawer>
    </>
  );
};

export default Detail;

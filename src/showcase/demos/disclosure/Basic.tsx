import { GlassDisclosure } from 'glass-design-system';

// One row that opens to more. Hairlines separate a list of them.
const DisclosureBasic = () => {
  return (
    <div style={{ width: 'min(100%, 28rem)' }}>
      <GlassDisclosure summary="Shipping">Ships in two to four working days, carbon-neutral.</GlassDisclosure>
      <GlassDisclosure summary="Returns">Free returns within 30 days. Keep the box.</GlassDisclosure>
      <GlassDisclosure summary="Care">Wipe with a soft, dry cloth. No solvents on the glass.</GlassDisclosure>
    </div>
  );
};

export default DisclosureBasic;

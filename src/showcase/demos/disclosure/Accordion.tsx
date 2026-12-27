import { GlassDisclosure, GlassPanel } from 'glass-design-system';

const QUESTIONS = [
  { q: 'Can I use it without React?', a: 'Yes. Every component is a class first: link the stylesheet and write class="glass".' },
  { q: 'Does it work with Tailwind?', a: 'Import glass-design-system/tailwind after Tailwind and the tokens become utilities.' },
  { q: 'What if someone turns transparency off?', a: 'Panes fall back to solid glass-hue tints, and every control stays readable.' },
];

// The same name on each makes an accordion: opening one closes the others.
// It's the browser's own <details>, so it needs no state.
const DisclosureAccordion = () => {
  return (
    <GlassPanel radius="card" padding="sm" style={{ width: 'min(100%, 30rem)', paddingBlock: 'var(--space-2)' }}>
      {QUESTIONS.map(({ q, a }) => (
        <GlassDisclosure key={q} name="faq" summary={q}>
          {a}
        </GlassDisclosure>
      ))}
    </GlassPanel>
  );
};

export default DisclosureAccordion;

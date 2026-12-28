import { GlassSlider } from 'glass-design-system';
import type { GlassConfig } from 'glass-design-system';
import { LIMITS, useTheme } from './theme';

interface Knob {
  key: keyof GlassConfig;
  label: string;
  step: number;
  format: (v: number) => string;
  /** The track shows the hue wheel. */
  hue?: boolean;
}

const two = (v: number) => v.toFixed(2);
const degrees = (v: number) => `${v}°`;

/** All eleven, in the order the docs name them: the glass, the light, the colours, the shape. */
export const KNOBS: Knob[] = [
  { key: 'blur', label: 'Blur', step: 1, format: (v) => `${v}px` },
  { key: 'opacity', label: 'Opacity', step: 0.01, format: two },
  { key: 'saturation', label: 'Saturation', step: 0.05, format: two },
  { key: 'glint', label: 'Rim glint', step: 0.01, format: two },
  { key: 'sheen', label: 'Hover', step: 0.01, format: two },
  { key: 'hue', label: 'Glass hue', step: 1, format: degrees, hue: true },
  { key: 'lightHue', label: 'Light hue', step: 1, format: degrees, hue: true },
  { key: 'roundness', label: 'Roundness', step: 0.05, format: two },
  { key: 'padding', label: 'Padding', step: 0.05, format: two },
  { key: 'edge', label: 'Edge', step: 0.5, format: (v) => `${v}px` },
  { key: 'shadow', label: 'Shadow', step: 0.05, format: two },
];

/** The sliders that retune every pane on the site. */
export const Knobs = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="knob-list">
      {KNOBS.map(({ key, label, step, format, hue }) => (
        <GlassSlider
          key={key}
          label={label}
          className={hue ? 'hue-track' : undefined}
          min={LIMITS[key][0]}
          max={LIMITS[key][1]}
          step={step}
          value={theme[key]}
          onChange={(value) => setTheme({ [key]: value })}
          format={format}
        />
      ))}
    </div>
  );
};

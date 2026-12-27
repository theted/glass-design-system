import {
  GLASS_MOTIONS,
  GLASS_PALETTES,
  GLASS_SHAPES,
  GLASS_TEXTURES,
  GlassBackdrop,
  GlassButton,
  GlassDivider,
  GlassField,
  GlassSelect,
  GlassSwitch,
} from 'glass-design-system';
import type { GlassShape, GlassTexture } from 'glass-design-system';
import { Knobs } from './Knobs';
import { useTheme } from './theme';
import type { SiteTheme } from './theme';
import { useRadioKeys } from './useRadioKeys';

const capitalise = (s: string) => s[0].toUpperCase() + s.slice(1);

const PATTERNS = GLASS_TEXTURES.filter((t) => t !== 'grain');

/**
 * The site's theme: the material knobs (set on :root for every page)
 * and the backdrop. Each palette swatch is a real, still backdrop at
 * swatch size.
 */
export const ThemeControls = () => {
  const { theme, setTheme, resetTheme, isDefault } = useTheme();
  const onPaletteKey = useRadioKeys(GLASS_PALETTES, theme.palette, (palette) => setTheme({ palette }));

  return (
    <div className="theme-controls">
      <div className="theme-controls__head">
        <div>
          <h2 className="glass-h4">Theme</h2>
          <p className="glass-caption">Every pane on this site follows these.</p>
        </div>
        <GlassButton size="xs" variant="ghost" onClick={resetTheme} disabled={isDefault}>
          Reset
        </GlassButton>
      </div>

      <div className="theme-controls__group">
        <Knobs />
      </div>

      <GlassDivider />

      <div className="theme-controls__group">
        <p className="glass-label">Backdrop</p>
        <div className="palette-picker" role="radiogroup" aria-label="Backdrop palette" onKeyDown={onPaletteKey}>
          {GLASS_PALETTES.map((palette) => (
            <button
              key={palette}
              type="button"
              role="radio"
              aria-checked={theme.palette === palette}
              tabIndex={theme.palette === palette ? 0 : -1}
              className="palette-picker__option"
              onClick={() => setTheme({ palette })}
            >
              <span className="palette-picker__swatch glass-stage">
                <GlassBackdrop palette={palette} motion={false} />
              </span>
              {capitalise(palette)}
            </button>
          ))}
        </div>
        <div className="theme-controls__pair">
          <GlassField label="Motion">
            <GlassSelect size="sm" value={theme.motion} onChange={(e) => setTheme({ motion: e.target.value as SiteTheme['motion'] })}>
              <option value="still">Still</option>
              {GLASS_MOTIONS.map((m) => (
                <option key={m} value={m}>
                  {capitalise(m)}
                </option>
              ))}
            </GlassSelect>
          </GlassField>
          <GlassField label="Pattern">
            <GlassSelect size="sm" value={theme.texture} onChange={(e) => setTheme({ texture: e.target.value as GlassTexture })}>
              {PATTERNS.map((t) => (
                <option key={t} value={t}>
                  {capitalise(t)}
                </option>
              ))}
            </GlassSelect>
          </GlassField>
        </div>
        <GlassField label="Shapes">
          <GlassSelect size="sm" value={theme.shape} onChange={(e) => setTheme({ shape: e.target.value as GlassShape })}>
            {GLASS_SHAPES.map((s) => (
              <option key={s} value={s}>
                {capitalise(s)}
              </option>
            ))}
          </GlassSelect>
        </GlassField>
        <GlassSwitch block size="sm" checked={theme.grain} onChange={(grain) => setTheme({ grain })}>
          Film grain
        </GlassSwitch>
      </div>
    </div>
  );
};

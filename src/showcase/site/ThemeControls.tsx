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
  GlassSlider,
  GlassSwitch,
} from 'glass-design-system';
import type { GlassShape, GlassTexture } from 'glass-design-system';
import { useTheme } from './theme';
import type { SiteTheme } from './theme';

const capitalise = (s: string) => s[0].toUpperCase() + s.slice(1);

const PATTERNS = GLASS_TEXTURES.filter((t) => t !== 'grain');

/**
 * The site's theme: the material knobs (set on :root for every page)
 * and the backdrop. Each palette swatch is a real, still backdrop at
 * swatch size.
 */
export const ThemeControls = () => {
  const { theme, setTheme, resetTheme, isDefault } = useTheme();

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
        <GlassSlider label="Blur" min={0} max={80} value={theme.blur} onChange={(blur) => setTheme({ blur })} format={(v) => `${v}px`} />
        <GlassSlider label="Opacity" min={0} max={1} step={0.01} value={theme.opacity} onChange={(opacity) => setTheme({ opacity })} format={(v) => v.toFixed(2)} />
        <GlassSlider label="Rim glint" min={0} max={1} step={0.01} value={theme.glint} onChange={(glint) => setTheme({ glint })} format={(v) => v.toFixed(2)} />
        <GlassSlider label="Hover" min={0} max={0.5} step={0.01} value={theme.sheen} onChange={(sheen) => setTheme({ sheen })} format={(v) => v.toFixed(2)} />
        <GlassSlider label="Glass hue" className="hue-track" min={0} max={359} value={theme.hue} onChange={(hue) => setTheme({ hue })} format={(v) => `${v}°`} />
        <GlassSlider label="Light hue" className="hue-track" min={0} max={359} value={theme.lightHue} onChange={(lightHue) => setTheme({ lightHue })} format={(v) => `${v}°`} />
        <GlassSlider label="Roundness" min={0} max={2} step={0.05} value={theme.roundness} onChange={(roundness) => setTheme({ roundness })} format={(v) => v.toFixed(2)} />
      </div>

      <GlassDivider />

      <div className="theme-controls__group">
        <p className="glass-label">Backdrop</p>
        <div className="palette-picker" role="radiogroup" aria-label="Backdrop palette">
          {GLASS_PALETTES.map((palette) => (
            <button
              key={palette}
              type="button"
              role="radio"
              aria-checked={theme.palette === palette}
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

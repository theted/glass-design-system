import { glassVars } from 'glass-design-system';
import type { GlassConfig } from 'glass-design-system';
import { KNOBS } from './Knobs';
import { THEME_DEFAULTS, changes } from './theme';
import type { SiteTheme } from './theme';

/** The look you're looking at, as something to paste into an app. */

const NAMES: Partial<Record<keyof GlassConfig, string>> = { hue: 'petrol', lightHue: 'apricot' };

const changedKnobs = (theme: SiteTheme) => KNOBS.map((k) => k.key).filter((key) => theme[key] !== THEME_DEFAULTS[key]);

/** `:root { … }`. Every knob, or only those that differ from the house look. */
export const toCss = (theme: SiteTheme, all = false) => {
  const changed = changedKnobs(theme);
  const keys = all ? KNOBS.map((k) => k.key) : changed;
  if (!keys.length) return '/* This is the house look: nothing to set. */';
  const lines = keys.map((key) => {
    const [[name, value]] = Object.entries(glassVars({ [key]: theme[key] })) as [[string, string]];
    const line = `  ${name}: ${value};`;
    return NAMES[key] && !changed.includes(key) ? `${line.padEnd(24)} /* ${NAMES[key]} */` : line;
  });
  return `:root {\n${lines.join('\n')}\n}`;
};

const backdropTag = (theme: SiteTheme) => {
  const texture = [theme.grain && 'grain', theme.texture !== 'none' && theme.texture].filter(Boolean);
  const props = [
    'fixed',
    theme.palette !== 'tide' && `palette="${theme.palette}"`,
    theme.motion === 'still' ? 'motion={false}' : theme.motion !== 'drift' && `motion="${theme.motion}"`,
    texture.length === 1 && `texture="${texture[0]}"`,
    texture.length === 2 && `texture={['${texture[0]}', '${texture[1]}']}`,
    theme.shape !== 'none' && `shape="${theme.shape}"`,
  ].filter(Boolean);
  return `<GlassBackdrop ${props.join(' ')} />`;
};

/** The backdrop, and a provider with the knobs that changed. */
export const toReact = (theme: SiteTheme) => {
  const knobs = changedKnobs(theme).map((key) => `${key}={${theme[key]}}`);
  const backdrop = backdropTag(theme);
  const names = knobs.length ? 'GlassBackdrop, GlassProvider' : 'GlassBackdrop';
  const app = knobs.length
    ? `<GlassProvider ${knobs.join(' ')}>\n  ${backdrop}\n  <App />\n</GlassProvider>`
    : `<>\n  ${backdrop}\n  <App />\n</>`;
  return `import { ${names} } from 'glass-design-system';\n\n${app}`;
};

/** ?hue=160&palette=forest: what theme.tsx reads back. */
export const toSearch = (theme: SiteTheme) => {
  const query = new URLSearchParams(Object.entries(changes(theme)).map(([k, v]) => [k, String(v)])).toString();
  return query && `?${query}`;
};

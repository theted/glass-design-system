import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  GlassAvatar,
  GlassBackdrop,
  GlassBadge,
  GlassButton,
  GlassCheckbox,
  GlassCluster,
  GlassField,
  GlassInput,
  GlassPanel,
  GlassProgress,
  GlassProvider,
  GlassSegmented,
  GlassSelect,
  GlassStack,
  GlassSwitch,
  GlassTable,
} from 'glass-design-system';
import type { GlassConfig } from 'glass-design-system';
import { ArrowRightIcon, HeartIcon, PlusIcon, SearchIcon, StarIcon } from '../demos/icons';
import { CodeBlock } from '../site/Code';
import { Page, PageHeader, Section } from '../site/Page';
import { KNOBS } from '../site/Knobs';
import { ThemeControls } from '../site/ThemeControls';
import { PRESETS, surprise } from '../site/presets';
import { THEME_DEFAULTS, backdropProps, useTheme } from '../site/theme';
import type { SiteTheme } from '../site/theme';
import { toCss, toReact, toSearch } from '../site/themeCode';

const same = (a: SiteTheme, b: SiteTheme) => (Object.keys(THEME_DEFAULTS) as (keyof SiteTheme)[]).every((k) => a[k] === b[k]);

/** The looks to start from, each a small pane of itself on its own backdrop. */
const Presets = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="presets">
      {PRESETS.map((preset) => (
        <button
          key={preset.name}
          type="button"
          className="preset"
          aria-pressed={same(theme, preset.theme)}
          onClick={() => setTheme(preset.theme)}
        >
          <span className="preset__view glass-stage" aria-hidden="true">
            <GlassProvider {...knobsOf(preset.theme)}>
              <GlassBackdrop {...backdropProps(preset.theme)} motion={false} />
              <GlassPanel as="span" intensity="strong" radius="card" padding="none" pointerLight={false} className="preset__pane">
                <span className="preset__light" />
                <span className="preset__line" />
              </GlassPanel>
            </GlassProvider>
          </span>
          <span className="preset__name">{preset.name}</span>
        </button>
      ))}
    </div>
  );
};

const knobsOf = (theme: SiteTheme) => Object.fromEntries(KNOBS.map(({ key }) => [key, theme[key]])) as Partial<GlassConfig>;

const PIECES = [
  { name: 'Tumbler', colour: 'Sea green', weight: 310 },
  { name: 'Bowl', colour: 'Smoke', weight: 1240 },
  { name: 'Carafe', colour: 'Clear', weight: 860 },
];

/** Something of everything, to see what a knob does to it. */
const Stage = () => {
  const [size, setSize] = useState<'Small' | 'Medium' | 'Large'>('Medium');
  const [liked, setLiked] = useState(true);
  return (
    <div className="playground__stage">
      <GlassPanel intensity="strong" radius="sheet" glow>
        <GlassStack gap={6}>
          <GlassCluster justify="between">
            <GlassStack gap={1}>
              <h3 className="glass-h3">New piece</h3>
              <p className="glass-small">Strong glass, for what’s in focus.</p>
            </GlassStack>
            <GlassButton icon variant="ghost" pressed={liked} aria-label="Favourite" onClick={() => setLiked(!liked)}>
              <HeartIcon style={liked ? { fill: 'currentColor', color: 'var(--color-light)' } : undefined} />
            </GlassButton>
          </GlassCluster>
          <GlassField label="Name" hint="As it’s signed on the base.">
            <GlassInput defaultValue="Low tide" />
          </GlassField>
          <GlassField label="Colour">
            <GlassSelect defaultValue="sea">
              <option value="sea">Sea green</option>
              <option value="smoke">Smoke</option>
              <option value="clear">Clear</option>
            </GlassSelect>
          </GlassField>
          <GlassSegmented block aria-label="Size" options={['Small', 'Medium', 'Large'] as const} value={size} onChange={setSize} />
          <GlassSwitch block defaultChecked>
            Cool it overnight
          </GlassSwitch>
          <GlassCheckbox label="Sign the base" defaultChecked />
          <GlassCluster justify="end">
            <GlassButton variant="ghost">Cancel</GlassButton>
            <GlassButton variant="primary">
              <PlusIcon /> Add piece
            </GlassButton>
          </GlassCluster>
        </GlassStack>
      </GlassPanel>

      <GlassStack gap={6} style={{ minWidth: 0 }}>
        <GlassPanel radius="card" padding="none">
          <GlassTable
            caption="On the shelf"
            rowKey="name"
            rows={PIECES}
            columns={[
              { key: 'name', header: 'Piece', sortable: true },
              { key: 'colour', header: 'Colour', sortable: true },
              { key: 'weight', header: 'Weight', align: 'end', sortable: 'desc', cell: (p) => `${p.weight} g` },
            ]}
          />
        </GlassPanel>

        <GlassPanel radius="card" padding="sm">
          <GlassStack gap={4}>
            <GlassCluster gap={3} style={{ flexWrap: 'nowrap' }}>
              <GlassAvatar name="Ada Lovelace" size="lg" />
              <GlassStack gap={1} style={{ minWidth: 0 }}>
                <span className="glass-label" style={{ color: 'var(--color-text)' }}>Medium glass, for cards</span>
                <span className="glass-caption">Point at a pane to light it up.</span>
              </GlassStack>
            </GlassCluster>
            <GlassProgress label="Cooling" value={64} />
            <GlassCluster>
              <GlassBadge tone="light" dot>Lit</GlassBadge>
              <GlassBadge tone="success" dot>Ready</GlassBadge>
              <GlassBadge tone="warning" dot>Cooling</GlassBadge>
              <GlassBadge tone="danger" dot>Cracked</GlassBadge>
            </GlassCluster>
          </GlassStack>
        </GlassPanel>

        <GlassPanel intensity="subtle" radius="card" padding="sm">
          <GlassStack gap={3}>
            <GlassInput type="search" aria-label="Search the shelf" placeholder="Subtle glass, for regions" leading={<SearchIcon />} />
            <GlassCluster>
              <GlassButton size="sm">
                <StarIcon /> Star
              </GlassButton>
              <GlassButton size="sm" variant="danger">Delete</GlassButton>
              <GlassButton size="sm" loading>Saving</GlassButton>
              <GlassButton size="sm" disabled>Disabled</GlassButton>
            </GlassCluster>
          </GlassStack>
        </GlassPanel>
      </GlassStack>
    </div>
  );
};

const OUTPUTS = ['CSS', 'React', 'Link'] as const;

const Output = () => {
  const { theme } = useTheme();
  const [as, setAs] = useState<(typeof OUTPUTS)[number]>('CSS');
  const code = {
    CSS: toCss(theme),
    React: toReact(theme),
    Link: `${window.location.origin}/playground${toSearch(theme)}`,
  }[as];
  const about = {
    CSS: 'Put it after the import of the stylesheet. Only what you changed is in it; the backdrop is a component, see React.',
    React: 'The knobs on a provider and the backdrop behind it. Either way of setting the knobs does the same.',
    Link: 'Opens this page with this look, and leaves the look of whoever opens it alone until they change something.',
  }[as];
  return (
    <GlassStack gap={4}>
      <GlassCluster justify="between">
        <GlassSegmented aria-label="Copy as" options={OUTPUTS} value={as} onChange={setAs} />
      </GlassCluster>
      <CodeBlock title={as} collapsible={false} className={as === 'Link' ? 'code-block--wrap' : undefined}>
        {code}
      </CodeBlock>
      <p className="glass-small glass-measure">{about}</p>
    </GlassStack>
  );
};

/** The address follows the look, so it can be shared or bookmarked at any time. */
const useAddress = () => {
  const { theme } = useTheme();
  const { search } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const next = toSearch(theme);
    if (next === search) return;
    // Not on every step of a slider: browsers limit how often it may change.
    const timer = setTimeout(() => void navigate({ search: next }, { replace: true, preventScrollReset: true }), 300);
    return () => clearTimeout(timer);
  }, [theme, search, navigate]);
};

const Playground = () => {
  const { theme, setTheme } = useTheme();
  useAddress();
  return (
    <Page width="wide">
      <PageHeader
        title="Playground"
        lede="Tune the glass until it’s yours, then take it with you. The whole site follows along, and remembers."
      >
        <GlassCluster>
          <GlassButton onClick={() => setTheme(surprise(theme))}>Surprise me</GlassButton>
          <GlassButton as="a" href="#copy" variant="ghost">
            Copy this look <ArrowRightIcon style={{ rotate: '90deg' }} />
          </GlassButton>
        </GlassCluster>
      </PageHeader>

      <Presets />

      <div className="playground">
        <GlassPanel intensity="strong" radius="panel" padding="sm" className="playground__controls">
          <ThemeControls />
        </GlassPanel>
        <div className="playground__main">
          <Stage />
          <Section
            id="copy"
            title="Take it with you"
            aside={
              <GlassButton as={Link} to="/studio">
                See it on a whole app <ArrowRightIcon />
              </GlassButton>
            }
          >
            <Output />
          </Section>
        </div>
      </div>
    </Page>
  );
};

export default Playground;

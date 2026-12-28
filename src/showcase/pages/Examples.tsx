import { Link } from 'react-router-dom';
import { GlassButton, GlassCluster } from 'glass-design-system';
import { ArrowRightIcon } from '../demos/icons';
import { Example } from '../site/Demo';
import { Page, PageHeader } from '../site/Page';
import studioImage from '../studio/studio.webp';

const EXAMPLES = [
  { id: 'examples/Launch', title: 'Launch page', description: 'Words straight on a swirling nebula with dots over it; only the sign-up form is glass.' },
  { id: 'examples/LockScreen', title: 'Lock screen', description: 'The backdrop as wallpaper: aurora swaying behind subtle panes, a live clock, a player with a progress bar.' },
  { id: 'examples/Onboarding', title: 'Onboarding', description: 'Three steps in one pane: a progress bar, a live preview of the backdrop you pick, a button that says what comes next.' },
  { id: 'examples/Board', title: 'Board', description: 'Columns are subtle regions, cards are medium panes on them. “Move on” sends a card to the next column.' },
  { id: 'examples/Inbox', title: 'Inbox', description: 'The list on subtle glass, the open message on strong: depth says which one you’re reading.' },
  { id: 'examples/Calendar', title: 'Calendar', description: 'A month of buttons; the picked day is the primary colour and a dot marks a day with plans.' },
  { id: 'examples/Profile', title: 'Profile', description: 'A small backdrop of its own as the cover, halos on reef, with the avatar over its edge.' },
  { id: 'examples/Deploys', title: 'Deploy log', description: 'A timeline: a rail, a dot per run in its status colour, a progress bar on the one still building.' },
  { id: 'examples/SignIn', title: 'Sign in', description: 'Strong glass for a form in focus, an “or” divider, an error that says how to fix it.' },
  { id: 'examples/Settings', title: 'Settings', description: 'A split window with its own GlassProvider: its sliders retune only it.' },
  { id: 'examples/CommandPalette', title: 'Command palette', description: 'GlassCommand on a pane of its own: grouped results that narrow as you type.' },
  { id: 'examples/Pricing', title: 'Pricing', description: 'Three plans; the one you’d pick is strong glass with the glow and the primary button.' },
  { id: 'examples/Dashboard', title: 'Dashboard', description: 'Stat tiles in a grid, an area chart in plain SVG, an activity list with avatars.' },
  { id: 'examples/Player', title: 'Music player', description: 'Icon buttons, a slider for position, a pressed state for the like.' },
  { id: 'examples/Weather', title: 'Weather', description: 'Subtle panes for each hour, and each day’s range as a bar cut into a well, all on one scale.' },
  { id: 'examples/Notifications', title: 'Notifications', description: 'Unread dots in the light, a filter, “Mark all as read”.' },
  { id: 'examples/ProjectCard', title: 'Project feature', description: 'A portfolio piece: the screenshot is a tilting link, the words sit on the backdrop.' },
  { id: 'examples/SnippetCard', title: 'Snippet card', description: 'Code in a well cut into the pane, a copy button and a toast to confirm.' },
  { id: 'examples/Checkout', title: 'Checkout', description: 'Payment on strong glass, the order on subtle, side by side until they stack.' },
  { id: 'examples/Uploads', title: 'Uploads', description: 'A drop zone cut into the pane, a progress bar per file, an indeterminate one while a file is checked.' },
  { id: 'examples/Help', title: 'Help centre', description: 'Search narrows the questions; they share a name, so opening one closes the last.' },
  { id: 'examples/Chat', title: 'Chat', description: 'Depth says who’s speaking: their messages on subtle glass, yours on medium.' },
  { id: 'examples/EmptyState', title: 'Empty state', description: 'Say what will appear here, and how to make the first one.' },
];

const Examples = () => (
  <Page width="wide">
    <PageHeader
      title="Examples"
      lede="Whole screens built only from the system: no CSS of their own. Each is one file; switch to Code to copy it."
    >
      <GlassCluster>
        {EXAMPLES.map((e) => (
          <GlassButton key={e.id} as="a" href={`#${e.id.replace('examples/', '').toLowerCase()}`} size="sm">
            {e.title}
          </GlassButton>
        ))}
      </GlassCluster>
    </PageHeader>
    <Link to="/studio" className="studio-link">
      <span className="studio-link__view glass-stage">
        <img src={studioImage} width={1440} height={900} alt="" loading="lazy" />
      </span>
      <span className="studio-link__words">
        <span className="glass-h2">A whole app</span>
        <span className="glass-body">
          A day in a glassworks: a temperature curve, a table you can sort, drawers, a search over everything on Ctrl+K,
          and a radio. Tune the glass while you’re in it.
        </span>
        <span className="studio-link__go">
          Open the studio <ArrowRightIcon />
        </span>
      </span>
    </Link>
    {EXAMPLES.map((e) => (
      <Example key={e.id} {...e} />
    ))}
  </Page>
);

export default Examples;

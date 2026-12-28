import { GlassAvatar, GlassBadge, GlassDisclosure, GlassDivider, GlassKbd, GlassNav, GlassPanel, GlassProgress } from 'glass-design-system';
import { InlineCode } from '../site/Page';
import type { ComponentDoc } from './types';

export const OVERLAYS: ComponentDoc[] = [
  {
    slug: 'nav',
    name: 'Nav',
    group: 'Navigation',
    summary: 'A row of links; a pane glides to the current one.',
    intro: (
      <>
        Mark the current link with <InlineCode>aria-current</InlineCode> and the pane follows it, even when a router
        or a scroll-spy changes it without re-rendering the nav. In a round panel it’s a floating bar; on its own,
        a row of tabs.
      </>
    ),
    imports: "import { GlassNav } from 'glass-design-system';",
    thumb: (
      <GlassNav aria-hidden="true">
        <a aria-current="page">One</a>
        <a>Two</a>
      </GlassNav>
    ),
    demos: [
      { id: 'nav/Bar', title: 'A floating bar', description: 'GlassNav inside a round panel, with an action at the end.' },
      { id: 'nav/Tabs', title: 'Tabs on a page', description: 'Buttons work as well as links.' },
    ],
    props: [
      {
        caption: 'Plus every <nav> prop',
        rows: [
          { name: 'children', type: 'ReactNode', description: 'The links: <a>, <button>, NavLink. Mark the current one with aria-current.' },
          { name: 'size', type: "'sm' | 'md'", default: "'sm'", description: 'Item height: 34 or 40px.' },
          { name: 'aria-label', type: 'string', description: 'Names the navigation: “Main”, “Sections”.' },
        ],
      },
    ],
    css: `<nav class="glass-nav" aria-label="Main">
  <span class="glass-indicator" aria-hidden="true"></span>
  <a href="/" aria-current="page">Overview</a>
  <a href="/work">Work</a>
</nav>
<!-- useGlassIndicator() moves the indicator; without JS it stays hidden -->`,
  },
  {
    slug: 'popover',
    name: 'Popover and menu',
    group: 'Overlays',
    summary: 'A pane anchored to a button: menus, pickers, small settings.',
    intro: (
      <>
        Built on the <InlineCode>popover</InlineCode> attribute: it opens in the top layer, a press outside or Escape
        closes it, and the trigger reports whether it’s expanded. It lands next to its trigger on the first frame and
        flips when it won’t fit. Inside, <InlineCode>GlassMenu</InlineCode> gives arrow-key navigation.
      </>
    ),
    imports: "import { GlassPopover, GlassMenu, GlassMenuItem } from 'glass-design-system';",
    thumb: (
      <GlassPanel intensity="strong" radius="card" padding="none" pointerLight={false} style={{ padding: 6, width: '8rem' }}>
        <div className="glass-menu__item" style={{ minHeight: '1.75rem', background: 'var(--color-fill-hover)' }}>Rename</div>
        <div className="glass-menu__item" style={{ minHeight: '1.75rem' }}>Delete</div>
      </GlassPanel>
    ),
    demos: [
      { id: 'popover/Menu', title: 'An actions menu', description: 'Icons, shortcuts, a separator and a danger item.' },
      { id: 'popover/Account', title: 'An account menu', description: 'A label above the items, placed under the trigger’s end.' },
      { id: 'popover/Settings', title: 'A settings pane', description: 'padded makes room for controls.' },
    ],
    props: [
      {
        caption: 'GlassPopover',
        rows: [
          { name: 'trigger', type: 'ReactElement', description: 'The button that opens it. Gets popoverTarget and a ref.' },
          { name: 'children', type: 'ReactNode | ((close) => ReactNode)', description: 'The content; a function gets close, for items that should close it.' },
          { name: 'placement', type: "'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end'", default: "'bottom-start'", description: 'Where it opens. Flips when it won’t fit.' },
          { name: 'padded', type: 'boolean', default: 'false', description: 'Room for forms and settings.' },
          { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when it opens or closes.' },
        ],
      },
      {
        caption: 'GlassMenuItem (plus the props of what it renders as)',
        rows: [
          { name: 'icon', type: 'ReactNode', description: 'Before the label.' },
          { name: 'hint', type: 'ReactNode', description: 'A shortcut or detail at the end.' },
          { name: 'danger', type: 'boolean', default: 'false', description: 'For an action you can’t undo.' },
          { name: 'as', type: 'ElementType', default: "'button'", description: "'a' or a router Link for navigation." },
        ],
      },
    ],
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    group: 'Overlays',
    summary: 'A modal pane of strong glass over a dimmed page.',
    intro: (
      <>
        Built on <InlineCode>{'<dialog>'}</InlineCode>: focus moves in and stays, Escape and a press outside close it,
        focus returns to whatever opened it, and the page behind stops scrolling. Use it for decisions that need an
        answer now; for anything else, a popover or the page itself.
      </>
    ),
    imports: "import { GlassDialog } from 'glass-design-system';",
    thumb: (
      <GlassPanel intensity="strong" radius="card" padding="none" pointerLight={false} style={{ padding: '0.75rem 1rem', width: '9rem' }}>
        <p className="glass-label" style={{ color: 'var(--color-text)' }}>Delete this?</p>
        <p className="glass-caption">It goes for good.</p>
      </GlassPanel>
    ),
    demos: [
      { id: 'dialog/Confirm', title: 'Confirm', description: 'Name the action on the button, and say what happens.' },
      { id: 'dialog/Form', title: 'A form', description: 'The footer’s submit button points at the form with form="…".' },
    ],
    props: [
      {
        rows: [
          { name: 'open', type: 'boolean', description: 'Whether it’s showing.' },
          { name: 'onClose', type: '() => void', description: 'Escape, the close button, a press outside.' },
          { name: 'title', type: 'ReactNode', description: 'The heading; names the dialog.' },
          { name: 'description', type: 'ReactNode', description: 'A sentence under the heading.' },
          { name: 'footer', type: 'ReactNode', description: 'Buttons, right-aligned. Primary last.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '384, 512 or 704px wide.' },
          { name: 'dismissible', type: 'boolean', default: 'true', description: 'Off for steps that must be answered.' },
        ],
      },
    ],
    guidelines: {
      dos: ['A title that asks the question: “Delete this snippet?”', 'Buttons named for what they do: “Keep it”, “Delete”.'],
      donts: ['Dialogs for things that can be undone: use a toast with Undo.', 'A dialog that opens another dialog.'],
    },
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    group: 'Overlays',
    summary: 'A pane that slides in from an edge: details, filters, a phone’s menu.',
    intro: (
      <>
        A dialog that comes in from the side and floats just off the edge, so its rim shows all round. It closes the
        same ways, and slides out again. From the bottom it’s a sheet with a handle to pull it down by. What it last
        showed stays on it while it leaves, so <InlineCode>{'open={!!order}'}</InlineCode> is all the state you need.
      </>
    ),
    imports: "import { GlassDrawer } from 'glass-design-system';",
    thumb: (
      <span style={{ display: 'flex', justifyContent: 'flex-end', width: '10rem', height: '5.5rem', padding: 5, borderRadius: 10, boxShadow: 'inset 0 0 0 1px var(--color-line)' }}>
        <GlassPanel intensity="strong" radius="chip" padding="none" pointerLight={false} style={{ width: '4.5rem', padding: '0.5rem 0.6rem' }}>
          <span className="glass-caption" style={{ color: 'var(--color-text)' }}>Filters</span>
        </GlassPanel>
      </span>
    ),
    demos: [
      { id: 'drawer/Detail', title: 'Edit one thing', description: 'The page stays in sight beside it. The footer stays put while the form scrolls.' },
      { id: 'drawer/Sides', title: 'Left and bottom', description: 'A menu from the left; filters from the bottom, with a handle you can pull down.' },
    ],
    props: [
      {
        rows: [
          { name: 'open', type: 'boolean', description: 'Whether it’s showing.' },
          { name: 'onClose', type: '() => void', description: 'Escape, the close button, a press outside, a pull on the handle.' },
          { name: 'side', type: "'right' | 'left' | 'bottom'", default: "'right'", description: 'The edge it comes from.' },
          { name: 'title, description', type: 'ReactNode', description: 'The heading, which names it, and a sentence under it. Without a title, pass aria-label.' },
          { name: 'footer', type: 'ReactNode', description: 'Buttons along the bottom, always in view. Primary last.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '320, 416 or 576px, never wider than the screen.' },
          { name: 'dismissible', type: 'boolean', default: 'true', description: 'Off for something that must be finished.' },
        ],
      },
    ],
    css: `<dialog class="glass-dialog glass-drawer" id="filters" aria-labelledby="filters-title">
  <div class="glass glass--strong glass-dialog__panel">
    <header class="glass-dialog__header">
      <div class="glass-dialog__heading">
        <h2 class="glass-dialog__title" id="filters-title">Filters</h2>
      </div>
    </header>
    <div class="glass-dialog__body">…</div>
  </div>
</dialog>

<script>document.querySelector('#filters').showModal()</script>
<!-- glass-drawer--left, glass-drawer--bottom, glass-drawer--sm, glass-drawer--lg -->`,
    guidelines: {
      dos: ['The detail of a row, so the list is still there afterwards.', 'data-autofocus on the first field when it’s a form; otherwise focus starts on the close button.', 'side="bottom" on a phone, where thumbs are.'],
      donts: ['A yes-or-no question: that’s a dialog.', 'Navigation on a wide screen, where it has room to stay.'],
    },
  },
  {
    slug: 'command',
    name: 'Command palette',
    group: 'Overlays',
    summary: 'Type to find it, Enter to go: a palette over the page, or a search field on it.',
    intro: (
      <>
        Focus stays in the field while the arrows move a pane of glass down the list. Matching is forgiving: the start
        of a word, a few initials (“rwb” finds retry-with-backoff), and accents don’t count (“oland” finds Öland).{' '}
        <InlineCode>GlassCommandDialog</InlineCode> opens over the page, on Ctrl+K if you like;{' '}
        <InlineCode>GlassCommand</InlineCode> is the same thing to put on a pane of your own.
      </>
    ),
    imports: "import { GlassCommand, GlassCommandDialog } from 'glass-design-system';",
    thumb: (
      <GlassPanel intensity="strong" radius="card" padding="none" pointerLight={false} style={{ width: '11rem', fontSize: '0.75rem' }}>
        <span style={{ display: 'block', padding: '0.4rem 0.75rem', borderBottom: '1px solid var(--color-line)' }}>rwb</span>
        <span style={{ display: 'block', margin: 4, padding: '0.35rem 0.5rem', borderRadius: 8, background: 'var(--color-fill-active)' }}>
          <b>r</b>etry-<b>w</b>ith-<b>b</b>ackoff
        </span>
      </GlassPanel>
    ),
    demos: [
      { id: 'command/Palette', title: 'A command palette', description: 'Ctrl+K, or ⌘K on a Mac, opens it here too. Actions and things to open sit in groups; keywords find what the label doesn’t say.' },
      { id: 'command/Inline', title: 'On the page', description: 'A field with its list on a pane of its own. Try “oland” or “kr”.' },
      { id: 'command/Server', title: 'Results from a server', description: 'filter={false} shows them as they come. The old ones stay until the new ones are in.' },
    ],
    props: [
      {
        caption: 'GlassCommand and GlassCommandDialog',
        rows: [
          { name: 'items', type: 'GlassCommandItem[]', description: 'id and label; and if you like group, icon, hint, keywords, disabled and an onSelect of its own.' },
          { name: 'onSelect', type: '(item, event) => void', description: 'What was picked. The event says whether Ctrl or ⌘ was held, for opening in a new tab.' },
          { name: 'label', type: 'string', description: 'Names the field and the list. Also the placeholder, unless you pass one.' },
          { name: 'query, onQueryChange', type: 'string, (query) => void', description: 'To control what’s typed.' },
          { name: 'filter', type: 'boolean', default: 'true', description: 'Off when a server already matched and ranked.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'A spinner in the field; the old results stay.' },
          { name: 'empty', type: 'ReactNode | ((query) => ReactNode)', description: 'When nothing matches. Say what to try.' },
          { name: 'limit', type: 'number', default: '50', description: 'The most rows drawn at once. A line says so when there are more.' },
          { name: 'footer', type: 'ReactNode', description: 'A line under the list.' },
        ],
      },
      {
        caption: 'GlassCommandDialog only',
        rows: [
          { name: 'open, onClose', type: 'boolean, () => void', description: 'As on GlassDialog. It also closes once something is picked, and starts empty the next time.' },
          { name: 'onOpen', type: '() => void', description: 'Listen for Ctrl+K and ⌘K. Leave it out for no shortcut.' },
        ],
      },
    ],
    guidelines: {
      dos: ['Everything the menus can do, so one key reaches all of it.', 'Keywords for the words people use and you don’t.'],
      donts: ['The only way to something: not everyone knows it’s there.', 'Five fixed choices: that’s a select.'],
    },
  },
  {
    slug: 'toast',
    name: 'Toast',
    group: 'Overlays',
    summary: 'A pill that springs up to say something happened.',
    intro: (
      <>
        Its icon draws itself in once it lands; it closes on its own. Announced politely, errors at once. It renders
        into <InlineCode>document.body</InlineCode>, so it can live anywhere in your tree.
      </>
    ),
    imports: "import { GlassToast } from 'glass-design-system';",
    thumb: (
      <GlassBadge tone="success" dot style={{ minHeight: '2rem', padding: '0 0.85rem', fontSize: '0.8rem' }}>
        Message sent.
      </GlassBadge>
    ),
    demos: [
      { id: 'toast/Tones', title: 'Tones', description: 'success, error and info.' },
      { id: 'toast/Undo', title: 'With an action', description: 'Undo beats “Are you sure?” for anything that can be put back.' },
    ],
    props: [
      {
        rows: [
          { name: 'open', type: 'boolean', description: 'Whether it’s showing.' },
          { name: 'onClose', type: '() => void', description: 'Called after duration.' },
          { name: 'duration', type: 'number', default: '4500', description: 'Milliseconds before it closes; 0 keeps it open.' },
          { name: 'tone', type: "'success' | 'error' | 'info'", default: "'success'", description: 'Icon and tint.' },
          { name: 'action', type: 'ReactNode', description: 'A small button at the end, like Undo.' },
        ],
      },
    ],
  },
  {
    slug: 'table',
    name: 'Table',
    group: 'Display',
    summary: 'Rows you can sort, that scroll or stack when there’s no room.',
    intro: (
      <>
        A real <InlineCode>{'<table>'}</InlineCode> on the pane, with a hairline between rows. Press a header to sort;
        rows with nothing to sort by go last both ways. Too wide for its place, it scrolls with the edge that has more
        fading out, or turns each row into a short list.
      </>
    ),
    imports: "import { GlassTable } from 'glass-design-system';",
    thumb: (
      <GlassPanel radius="chip" padding="none" pointerLight={false} style={{ width: '11rem' }}>
        <table className="glass-table glass-table--sm" style={{ fontSize: '0.6875rem' }}>
          <tbody>
            {[['Bornholm', '249 kr'], ['Visby', '410 kr'], ['Świnoujście', '595 kr']].map(([to, price]) => (
              <tr key={to}>
                <th scope="row" style={{ height: '1.6rem', paddingLeft: 10 }}>{to}</th>
                <td data-align="end" style={{ height: '1.6rem', paddingRight: 10 }}>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassPanel>
    ),
    demos: [
      { id: 'table/Sorting', title: 'Sorting', description: 'Numbers sort as numbers, “item 9” before “item 10”, and what isn’t known goes last.', layout: 'fill' },
      { id: 'table/Narrow', title: 'When it’s narrow', description: 'stack for a few rows people read; scroll for many they compare.' },
      { id: 'table/Select', title: 'Picking rows', description: 'A header and a cell can hold anything, so a checkbox column is just a column.', layout: 'fill' },
      { id: 'table/Long', title: 'A long one', description: 'With a maxHeight the header stays while rows pass under it. Placeholders hold the place while it loads.', layout: 'fill' },
    ],
    props: [
      {
        caption: 'GlassTable, plus every <div> prop',
        rows: [
          { name: 'columns', type: 'GlassTableColumn[]', description: 'What each column holds; see below.' },
          { name: 'rows', type: 'Row[]', description: 'Your own objects, as they are.' },
          { name: 'rowKey', type: 'keyof Row | ((row) => Key)', description: 'What tells rows apart.' },
          { name: 'caption', type: 'ReactNode', description: 'Names the table. hideCaption keeps it for screen readers only.' },
          { name: 'defaultSort', type: "{ key, direction: 'asc' | 'desc' }", description: 'What it starts sorted by.' },
          { name: 'sort, onSortChange', type: 'GlassTableSort, (sort) => void', description: 'To control it. With presorted, the rows already come in order.' },
          { name: 'narrow', type: "'scroll' | 'stack'", default: "'scroll'", description: 'What happens when it doesn’t fit.' },
          { name: 'maxHeight', type: 'string', description: 'Scroll the rows under a header that stays.' },
          { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Rows of 36 or 48px.' },
          { name: 'loading', type: 'boolean | number', default: 'false', description: 'Placeholder rows; a number says how many.' },
          { name: 'empty', type: 'ReactNode', default: '“Nothing here yet.”', description: 'When there are no rows.' },
          { name: 'rowProps', type: '(row) => props', description: 'Extra props for a row. aria-selected fills it.' },
        ],
      },
      {
        caption: 'A column',
        rows: [
          { name: 'key', type: 'string', description: 'The field it shows.' },
          { name: 'header', type: 'ReactNode', description: 'A word or two.' },
          { name: 'cell', type: '(row) => ReactNode', description: 'What to show instead of the field itself.' },
          { name: 'sortable', type: "boolean | 'desc'", default: 'false', description: 'desc starts with the largest or newest.' },
          { name: 'value', type: '(row) => string | number | Date | …', description: 'What to sort by, when it isn’t the field.' },
          { name: 'align', type: "'start' | 'center' | 'end'", default: "'start'", description: 'end for numbers.' },
          { name: 'width', type: 'string', description: 'Any CSS width.' },
        ],
      },
    ],
    css: `<div class="glass">
  <div class="glass-table-region">
    <table class="glass-table">
      <caption>Services</caption>
      <thead><tr><th scope="col">Name</th><th scope="col" data-align="end">Port</th></tr></thead>
      <tbody><tr><th scope="row">postgres</th><td data-align="end">5432</td></tr></tbody>
    </table>
  </div>
</div>`,
    guidelines: {
      dos: ['A link or a button in the row for opening it: a press on the row alone can’t be reached by keyboard.', 'Units in the cell when they differ, in the header when they don’t.'],
      donts: ['Two columns of label and value: that’s a list.', 'A pane inside a pane for every row.'],
    },
  },
  {
    slug: 'badge',
    name: 'Badge, key, avatar',
    group: 'Display',
    summary: 'Small labels, keyboard keys and people.',
    intro: (
      <>
        A badge labels something: a language, a status, a count. <InlineCode>GlassKbd</InlineCode> is a key on the
        keyboard. <InlineCode>GlassAvatar</InlineCode> is a person: their photo, or initials on a tint picked from their
        name.
      </>
    ),
    imports: "import { GlassBadge, GlassKbd, GlassAvatar } from 'glass-design-system';",
    thumb: (
      <span style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <GlassAvatar name="Ada Lovelace" size="sm" />
        <GlassBadge tone="success" dot>Live</GlassBadge>
        <GlassKbd>⌘K</GlassKbd>
      </span>
    ),
    demos: [
      { id: 'badge/Tones', title: 'Badge tones', description: 'Pair the colour with a word: colour alone isn’t a message.' },
      { id: 'badge/Shortcuts', title: 'Keys', description: 'One key per GlassKbd.' },
      { id: 'badge/Avatars', title: 'Avatars', description: 'The same name always gets the same tint.' },
    ],
    props: [
      {
        caption: 'GlassBadge',
        rows: [
          { name: 'tone', type: "'neutral' | 'light' | 'success' | 'warning' | 'danger' | 'info'", default: "'neutral'", description: 'light is the warm accent: for the one thing that’s new or yours.' },
          { name: 'dot', type: 'boolean', default: 'false', description: 'A glowing status dot.' },
        ],
      },
      {
        caption: 'GlassAvatar',
        rows: [
          { name: 'name', type: 'string', description: 'Initials, alt text and tint.' },
          { name: 'src', type: 'string', description: 'A photo.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: '24, 32 or 44px.' },
        ],
      },
    ],
  },
  {
    slug: 'divider',
    name: 'Divider',
    group: 'Display',
    summary: 'A hairline that warms where the light hits it.',
    intro: <>Fades out at both ends; can carry a word, or stand upright in a row. Reach for space first.</>,
    imports: "import { GlassDivider } from 'glass-design-system';",
    thumb: (
      <span style={{ width: '9rem' }}>
        <GlassDivider label="or" />
      </span>
    ),
    demos: [{ id: 'divider/Basic', title: 'Dividers', description: 'Plain, with a label, and vertical.' }],
    props: [
      {
        rows: [
          { name: 'label', type: 'ReactNode', description: 'A word in the middle, like “or”.' },
          { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Vertical stretches to the height of a flex row.' },
        ],
      },
    ],
  },
  {
    slug: 'progress',
    name: 'Progress',
    group: 'Display',
    summary: 'How far along something is, filled with the light.',
    intro: (
      <>
        A recessed track that the light fills. Pass a <InlineCode>value</InlineCode> and it glides to it; leave it out
        while you can’t tell, and a soft band of light sweeps across instead.
      </>
    ),
    imports: "import { GlassProgress } from 'glass-design-system';",
    thumb: (
      <span style={{ width: '9rem' }}>
        <GlassProgress aria-label="Example" value={62} />
      </span>
    ),
    demos: [
      { id: 'progress/Basic', title: 'Values and sizes', description: 'A label names it and shows the value; format says it in your words.' },
      { id: 'progress/Live', title: 'A changing value', description: 'The fill glides to each new value.' },
      { id: 'progress/Indeterminate', title: 'Indeterminate', description: 'No value: a band of light sweeps across until you know more.' },
    ],
    props: [
      {
        rows: [
          { name: 'value', type: 'number', description: 'From 0 to max. Leave it out for indeterminate.' },
          { name: 'max', type: 'number', default: '100', description: 'The value that fills the track.' },
          { name: 'label', type: 'ReactNode', description: 'Shown above the track and names it. Without it, pass aria-label.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'Show the value opposite the label.' },
          { name: 'format', type: '(value, max) => string', default: 'whole %', description: 'How the value reads, on screen and to screen readers.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Track thickness: 4, 6 or 10px.' },
        ],
      },
    ],
    css: `<div class="glass-progress" role="progressbar" aria-label="Upload"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" style="--value: 0.42">
  <div class="glass-progress__bar"></div>
</div>`,
    guidelines: {
      dos: ['Say what’s happening in the label, and what’s left in the value.', 'Indeterminate until the first real number arrives.'],
      donts: ['A progress bar for anything under a second: show the result.', 'Faking smooth progress. Real, uneven numbers are fine.'],
    },
  },
  {
    slug: 'disclosure',
    name: 'Disclosure',
    group: 'Display',
    summary: 'A row that opens to show more; an accordion when they share a name.',
    intro: (
      <>
        The browser’s own <InlineCode>&lt;details&gt;</InlineCode>, styled: it works with the keyboard, with
        find-in-page and without JavaScript. Give several the same <InlineCode>name</InlineCode> and only one stays
        open. Opening glides where the browser can animate to <InlineCode>height: auto</InlineCode>.
      </>
    ),
    imports: "import { GlassDisclosure } from 'glass-design-system';",
    thumb: (
      <span style={{ width: '9rem', pointerEvents: 'none' }}>
        <GlassDisclosure summary="Details">More</GlassDisclosure>
      </span>
    ),
    demos: [
      { id: 'disclosure/Basic', title: 'A list of rows', description: 'Hairlines between them; the last one drops its own.' },
      { id: 'disclosure/Accordion', title: 'Accordion', description: 'name="faq" on each: opening one closes the rest. No state.' },
    ],
    props: [
      {
        rows: [
          { name: 'summary', type: 'ReactNode', description: 'The row that’s always visible.' },
          { name: 'name', type: 'string', description: 'Share it between disclosures to make an accordion.' },
          { name: 'open', type: 'boolean', description: 'Open it. Pair with onToggle to follow the user.' },
          { name: 'onToggle', type: '(event) => void', description: 'Called after it opens or closes; read event.currentTarget.open.' },
        ],
      },
    ],
    css: `<details class="glass-disclosure" name="faq">
  <summary>Can I use it without React?</summary>
  <div class="glass-disclosure__body">Yes: every component is a class first.</div>
</details>`,
    guidelines: {
      dos: ['Questions, settings and details people look for, not things everyone needs.', 'Write summaries that answer “what’s in here?”.'],
      donts: ['Hiding the one thing the screen is for.', 'Nesting disclosures inside disclosures.'],
    },
  },
];

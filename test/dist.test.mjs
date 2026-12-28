// Checks the built library, the files consumers install: that it renders on a
// server, says the right things to a screen reader, and still has everything
// earlier versions had. Run `npm run build` first; `npm test` does both.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createElement as h } from 'react';
import { renderToStaticMarkup as render } from 'react-dom/server';
import * as glass from '../dist/index.js';

const css = readFileSync(new URL('../dist/glass.css', import.meta.url), 'utf8');
const since11 = JSON.parse(readFileSync(new URL('./api-1.1.json', import.meta.url), 'utf8'));

/** The text of every tag that matches, without the markup in it. */
const texts = (html, tag) => [...html.matchAll(new RegExp(`<${tag}[ >].*?</${tag}>`, 'gs'))].map(([m]) => m.replace(/<[^>]+>/g, ''));

test('everything 1.1 exported is still there', () => {
  assert.deepEqual(since11.exports.filter((name) => !(name in glass)), []);
});

test('every class and variable of 1.1 is still in the stylesheet', () => {
  const missing = [...since11.classes.map((c) => `.${c}`), ...since11.variables].filter((name) => !new RegExp(`${name.replace(/[.\\]/g, '\\$&')}(?![\\w-])`).test(css));
  assert.deepEqual(missing, []);
});

test('the stylesheet has no rules outside a layer', () => {
  let depth = 0;
  let rule = '';
  const outside = [];
  for (const ch of css.replace(/\/\*.*?\*\//gs, '').replace(/"[^"]*"|'[^']*'/g, '""')) {
    if (ch === '{') {
      if (depth === 0 && !/^@(layer|font-face|property|keyframes|supports|media)/.test(rule.trim())) outside.push(rule.trim());
      depth++;
      rule = '';
    } else if (ch === '}') {
      depth--;
      rule = '';
    } else rule = ch === ';' ? '' : rule + ch;
  }
  assert.equal(depth, 0);
  assert.deepEqual(outside, []);
});

test('everything renders on a server', () => {
  const nothing = () => {};
  const elements = {
    panel: h(glass.GlassPanel, null, 'Hi'),
    backdrop: h(glass.GlassBackdrop, { fixed: true, texture: 'grain' }),
    dialog: h(glass.GlassDialog, { open: true, onClose: nothing, title: 'Title' }, 'Body'),
    drawer: h(glass.GlassDrawer, { open: true, onClose: nothing, title: 'Title' }, 'Body'),
    command: h(glass.GlassCommandDialog, { open: true, onClose: nothing, label: 'Search', items: [] }),
    slider: h(glass.GlassSlider, { label: 'Blur', defaultValue: 4 }),
    segmented: h(glass.GlassSegmented, { 'aria-label': 'View', options: ['A', 'B'], value: 'A', onChange: nothing }),
    toast: h(glass.GlassToast, { open: true }, 'Sent.'),
  };
  for (const [name, element] of Object.entries(elements)) assert.doesNotThrow(() => render(element), name);
});

test('a slider is named by its label and read out with its unit', () => {
  const html = render(h(glass.GlassSlider, { label: 'Blur', value: 40, onChange: () => {}, format: (v) => `${v}px` }));
  assert.match(html, /aria-valuetext="40px"/);
  assert.match(html, /aria-hidden="true"[^>]*>40px</);
});

// ── Knobs ────────────────────────────────────────────────────────────────

/** What a rule with exactly this selector declares, in the order written. */
const declared = (selector) =>
  [...css.replace(/\/\*.*?\*\//gs, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, s]) => s.trim().replace(/\s+/g, '') === selector)
    .flatMap(([, , body]) => body.split(';').map((line) => line.split(/:(.*)/s).map((x) => x.trim())))
    .filter(([name]) => name);

test('every knob has a variable, and React and the stylesheet agree on the defaults', () => {
  const vars = Object.entries(glass.glassVars(glass.GLASS_DEFAULTS));
  assert.equal(vars.length, Object.keys(glass.GLASS_DEFAULTS).length);
  // The first of each: media queries further down may set one again.
  const root = Object.fromEntries(declared(':root').reverse());
  for (const [name, value] of vars) assert.equal(parseFloat(root[name]), parseFloat(value), name);
});

test('a knob changes what is under it, not only the whole page', () => {
  const feeds = (knob, rules) => rules.filter(([name, value]) => name.startsWith('--') && value?.includes(`var(${knob})`)).map(([name]) => name);
  // A variable on :root is worked out there, so a knob it reads would be
  // stuck at the page's value: those must be declared again on .glass-scope.
  for (const knob of Object.keys(glass.glassVars(glass.GLASS_DEFAULTS))) {
    assert.deepEqual(feeds(knob, declared(':root')), [], `${knob} is used in a variable that is only on :root`);
  }
  assert.ok(feeds('--glass-shadow', declared(':root,.glass-scope')).includes('--elevation-2'));
  assert.ok(feeds('--glass-roundness', declared(':root,.glass-scope')).includes('--radius-card'));
});

test('a provider sets only the knobs it was given', () => {
  const html = render(h(glass.GlassProvider, { padding: 0.7, edge: 0 }, 'x'));
  assert.match(html, /style="--glass-padding:0\.7;--glass-edge:0px"/);
});

test('a pane takes a step or a number for its padding', () => {
  assert.match(render(h(glass.GlassPanel, { padding: 'lg' })), /class="glass glass--pad-lg"/);
  assert.match(render(h(glass.GlassPanel, { padding: 0.75, style: { color: 'red' } })), /class="glass glass--pad-md" style="--_scale:0\.75;color:red"/);
  assert.doesNotMatch(render(h(glass.GlassPanel, null)), /style=/);
});

// ── Table ────────────────────────────────────────────────────────────────

const files = [
  { name: 'item 10', size: 5, added: new Date('2026-03-01') },
  { name: 'Item 9', size: null, added: new Date('2026-01-01') },
  { name: 'item 1', size: 40, added: new Date('2026-02-01') },
];
const table = (props) =>
  render(
    h(glass.GlassTable, {
      caption: 'Files',
      rowKey: 'name',
      rows: files,
      columns: [
        { key: 'name', header: 'Name', sortable: true },
        { key: 'size', header: 'Size', align: 'end', sortable: 'desc' },
        { key: 'added', header: 'Added', cell: () => 'then' },
      ],
      ...props,
    }),
  );
const names = (html) => texts(html.split('<tbody')[1], 'th');

test('a table keeps the order of its rows until it is sorted', () => {
  assert.deepEqual(names(table()), ['item 10', 'Item 9', 'item 1']);
  assert.doesNotMatch(table(), /aria-sort/);
});

test('names sort as people count, dates by time, and what is missing goes last both ways', () => {
  const by = (key, direction) => names(table({ defaultSort: { key, direction } }));
  assert.deepEqual(by('name', 'asc'), ['item 1', 'Item 9', 'item 10']);
  assert.deepEqual(by('added', 'asc'), ['Item 9', 'item 1', 'item 10']);
  assert.deepEqual(by('size', 'asc'), ['item 10', 'item 1', 'Item 9']);
  assert.deepEqual(by('size', 'desc'), ['item 1', 'item 10', 'Item 9']);
});

test('a table says how it is sorted, and leaves presorted rows alone', () => {
  const html = table({ sort: { key: 'size', direction: 'desc' }, presorted: true });
  assert.match(html, /aria-sort="descending"/);
  assert.deepEqual(names(html), ['item 10', 'Item 9', 'item 1']);
});

test('a table has something to show with no rows, and while loading', () => {
  assert.match(table({ rows: [], empty: 'No files.' }), /colSpan="3"[^>]*>No files\./i);
  const loading = table({ rows: [], loading: 4 });
  assert.match(loading, /aria-busy="true"/);
  assert.equal(loading.match(/glass-table__placeholder/g).length, 4);
  assert.doesNotMatch(loading, /Nothing here/);
});

// ── Command ──────────────────────────────────────────────────────────────

const items = [
  { id: 'a', label: 'useMeasure.tsx' },
  { id: 'b', label: 'retry-with-backoff.go', keywords: 'network again' },
  { id: 'c', label: 'Öland' },
  { id: 'd', label: 'measure.ts' },
  { id: 'e', label: 'Open settings', keywords: 'create preferences' },
];
const command = (query, props) => render(h(glass.GlassCommand, { label: 'Search', items, query, onQueryChange: () => {}, ...props }));
const found = (query, props) =>
  [...command(query, props).matchAll(/glass-command__label"[^>]*>(.*?)<\/span>(?=<span class="glass-command__hint|<\/div>)/gs)].map(([, m]) => m.replace(/<[^>]+>/g, ''));

test('a command palette shows everything until something is typed', () => {
  assert.deepEqual(found(''), items.map((i) => i.label));
});

test('it finds the start of names first, then words, initials, keywords, and ignores accents', () => {
  assert.deepEqual(found('measure'), ['measure.ts', 'useMeasure.tsx']);
  assert.deepEqual(found('rwb'), ['retry-with-backoff.go']);
  assert.deepEqual(found('network'), ['retry-with-backoff.go']);
  assert.deepEqual(found('oland'), ['Öland']);
  assert.deepEqual(found('settings open'), ['Open settings']);
  assert.deepEqual(found('eate'), [], 'the middle of a keyword is not a match');
});

test('it is a combobox with a listbox, and says so when nothing matches', () => {
  assert.match(command(''), /role="combobox"/);
  assert.match(command(''), /role="listbox"/);
  assert.match(command('zzz', { empty: (q) => `No “${q}”.` }), /No “zzz”\./);
});

test('results from a server are shown as they come', () => {
  assert.deepEqual(found('zzz', { filter: false }), items.map((i) => i.label));
});

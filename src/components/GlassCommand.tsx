import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent, ReactNode, Ref } from 'react';
import { useGlassModal } from '../hooks/useGlassModal';
import { match } from '../match';
import type { Span } from '../match';
import { cx } from '../utils';
import { GlassInput } from './GlassInput';
import { GlassPanel } from './GlassPanel';

export interface GlassCommandItem {
  /** Unique in the list. */
  id: string;
  /** What it's called: shown, and searched first. */
  label: string;
  /** The heading it sits under. Items in a group are kept together. */
  group?: string;
  /** An icon before the label. */
  icon?: ReactNode;
  /** A detail or shortcut at the end of the row. */
  hint?: ReactNode;
  /** Other words that should find it, not shown: “dark light colour” for a Theme command. */
  keywords?: string;
  /** Shown, but can't be picked. */
  disabled?: boolean;
  /** Runs when this one is picked, before the list's own onSelect. */
  onSelect?: (event: KeyboardEvent | MouseEvent) => void;
}

export interface GlassCommandProps<Item extends GlassCommandItem = GlassCommandItem> {
  /** Everything there is to pick from. */
  items: readonly Item[];
  /** Called with the picked item, and the event: check `ctrlKey` or `metaKey` to open it in a new tab. */
  onSelect?: (item: Item, event: KeyboardEvent | MouseEvent) => void;
  /** Names the field and the list for screen readers: “Search snippets and actions”. */
  label: string;
  /** Default: the label. */
  placeholder?: string;
  /** What's typed. Leave it out and the component keeps it itself. */
  query?: string;
  onQueryChange?: (query: string) => void;
  /** Match and rank the items here. Turn off when a server already did. Default true. */
  filter?: boolean;
  /** Results are on their way: a spinner in the field, and the old results stay until the new ones are in. */
  loading?: boolean;
  /** Shown when nothing matches. Say what to try instead. */
  empty?: ReactNode | ((query: string) => ReactNode);
  /** The most rows to draw at once; past it, a line says how many there are. Default 50. */
  limit?: number;
  /** Says how many there are, for screen readers. Default “3 results”. */
  countLabel?: (count: number) => string;
  /** A line under the results: which keys do what. */
  footer?: ReactNode;
  /** Something at the end of the field, like a key or a button. */
  trailing?: ReactNode;
  /** The input. */
  ref?: Ref<HTMLInputElement>;
  className?: string;
}

interface Result<Item> {
  item: Item;
  spans: Span[];
}

const SearchIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M17 17l-3.6-3.6M9 15A6 6 0 109 3a6 6 0 000 12z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/** The items that match, best first, with each group's items together. */
const find = <Item extends GlassCommandItem>(items: readonly Item[], query: string, filter: boolean): Result<Item>[] => {
  const hits = filter && query.trim()
    ? items
        .flatMap((item) => {
          const hit = match(query, item.label, [item.keywords, item.group, typeof item.hint === 'string' ? item.hint : undefined]);
          return hit ? [{ item, ...hit }] : [];
        })
        .sort((a, b) => b.score - a.score)
    : items.map((item) => ({ item, spans: [] as Span[] }));

  // A group takes the place of its best item.
  const groups = new Map<string | undefined, Result<Item>[]>();
  for (const hit of hits) {
    const group = groups.get(hit.item.group);
    if (group) group.push(hit);
    else groups.set(hit.item.group, [hit]);
  }
  return [...groups.values()].flat();
};

/** The label with what was typed picked out. */
const Label = ({ text, spans }: { text: string; spans: Span[] }) => {
  if (!spans.length) return <span className="glass-command__label">{text}</span>;
  return (
    <span className="glass-command__label" data-matched="">
      {spans.map(([start, end], i) => (
        <span key={start}>
          {text.slice(i ? spans[i - 1]![1] : 0, start)}
          <b>{text.slice(start, end)}</b>
        </span>
      ))}
      {text.slice(spans[spans.length - 1]![1])}
    </span>
  );
};

const PAGE = 8;

/**
 * A field and a list of what it finds: type to narrow, arrows to move,
 * Enter to pick. Focus stays in the field the whole time. It draws no pane
 * of its own: put it in a strong `GlassPanel`, or use `GlassCommandDialog`
 * for the palette that opens over the page.
 *
 * ```tsx
 * <GlassPanel intensity="strong" padding="none">
 *   <GlassCommand label="Search snippets" items={snippets} onSelect={(s) => navigate(`/s/${s.id}`)} />
 * </GlassPanel>
 * ```
 */
export const GlassCommand = <Item extends GlassCommandItem = GlassCommandItem>({
  items,
  onSelect,
  label,
  placeholder = label,
  query: queryProp,
  onQueryChange,
  filter = true,
  loading = false,
  empty,
  limit = 50,
  countLabel = (n) => (n === 1 ? '1 result' : `${n} results`),
  footer,
  trailing,
  ref,
  className,
}: GlassCommandProps<Item>) => {
  const id = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState('');
  const query = queryProp ?? inner;

  const found = useMemo(() => find(items, query, filter), [items, query, filter]);
  const results = found.slice(0, limit);

  // The row the arrows are on, by id: when results arrive late and move
  // things about, the choice stays with the thing chosen. A new query starts
  // from the best match again.
  const [picked, setPicked] = useState<{ id: string | null; query: string }>({ id: null, query });
  const pickable = results.filter(({ item }) => !item.disabled);
  const active =
    (picked.query === query ? pickable.find(({ item }) => item.id === picked.id) : undefined)?.item ?? pickable[0]?.item;
  const activeIndex = active ? results.findIndex(({ item }) => item === active) : -1;

  const byKey = useRef(false);
  const placed = useRef<typeof found | null>(null);

  // The pane under the active row glides from row to row. When the list
  // itself changes it's simply there.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const row = list.querySelector<HTMLElement>('[aria-selected="true"]');
    list.style.setProperty('--cursor-on', row ? '1' : '0');
    if (!row) return;
    list.dataset.cursor = placed.current === found ? 'glide' : 'jump';
    placed.current = found;
    list.style.setProperty('--cursor-y', `${row.offsetTop}px`);
    list.style.setProperty('--cursor-h', `${row.offsetHeight}px`);
    if (byKey.current) row.scrollIntoView({ block: 'nearest' });
    byKey.current = false;
  }, [active?.id, found, limit]);

  // Back to the top for a new query.
  useLayoutEffect(() => {
    listRef.current?.scrollTo?.(0, 0);
  }, [query]);

  const type = (next: string) => {
    if (queryProp === undefined) setInner(next);
    onQueryChange?.(next);
  };

  const pick = (item: Item | undefined, event: KeyboardEvent | MouseEvent) => {
    if (!item || item.disabled) return;
    item.onSelect?.(event);
    onSelect?.(item, event);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Enter or an arrow while an input method is composing belongs to it.
    if (e.nativeEvent.isComposing || e.altKey) return;
    if (e.key === 'Enter') {
      if (!pickable.length) return;
      e.preventDefault();
      pick(active, e);
      return;
    }
    const by = { ArrowDown: 1, ArrowUp: -1, PageDown: PAGE, PageUp: -PAGE }[e.key];
    if (!by || !pickable.length) return;
    e.preventDefault();
    const at = pickable.findIndex(({ item }) => item === active);
    const last = pickable.length - 1;
    // One at a time goes round; a page at a time stops at the ends.
    const next = Math.abs(by) === 1 ? (at + by + pickable.length) % pickable.length : Math.min(last, Math.max(0, at + by));
    byKey.current = true;
    setPicked({ id: pickable[next]!.item.id, query });
  };

  const open = results.length > 0;
  // An untouched field with nothing to offer yet has nothing to say either.
  const nothing = !open && !loading && query.trim() !== '';
  const listId = `${id}-list`;

  const rows = results.map(({ item, spans }, i) => (
    <div
      key={item.id}
      id={`${id}-${i}`}
      role="option"
      aria-selected={i === activeIndex}
      aria-disabled={item.disabled || undefined}
      className="glass-command__option"
      // Moving, not entering: a list that scrolls under a resting pointer
      // shouldn't change the choice.
      onPointerMove={() => !item.disabled && item !== active && setPicked({ id: item.id, query })}
      // Focus stays in the field.
      onMouseDown={(e) => e.preventDefault()}
      onClick={(e) => pick(item, e)}
    >
      {item.icon}
      <Label text={item.label} spans={spans} />
      {item.hint != null && <span className="glass-command__hint">{item.hint}</span>}
    </div>
  ));

  // Rows under their headings, in the order they were found.
  const groups = results.reduce<{ name?: string; rows: ReactNode[] }[]>((out, { item }, i) => {
    const last = out[out.length - 1];
    if (last && last.name === item.group) last.rows.push(rows[i]);
    else out.push({ name: item.group, rows: [rows[i]] });
    return out;
  }, []);

  return (
    <div className={cx('glass-command', className)}>
      <GlassInput
        ref={ref}
        size="lg"
        type="text"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={activeIndex < 0 ? undefined : `${id}-${activeIndex}`}
        placeholder={placeholder}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="go"
        value={query}
        onChange={(e) => type(e.target.value)}
        onKeyDown={onKeyDown}
        leading={loading ? <span className="glass-spinner" aria-hidden="true" /> : <SearchIcon />}
        trailing={trailing}
        className="glass-command__field"
      />

      <p role="status" className="glass-sr-only">
        {query.trim() && !loading && open ? countLabel(found.length) : ''}
      </p>

      {open && (
        <div ref={listRef} id={listId} role="listbox" aria-label={label} aria-busy={loading || undefined} className="glass-command__list">
          <span className="glass-command__cursor" role="presentation" />
          {groups.map((group, g) =>
            group.name ? (
              <div key={group.name} role="group" aria-labelledby={`${id}-g${g}`} className="glass-command__group">
                <div id={`${id}-g${g}`} role="presentation" className="glass-command__heading">
                  {group.name}
                </div>
                {group.rows}
              </div>
            ) : (
              <div key={`rows-${g}`} role="presentation" className="glass-command__group">
                {group.rows}
              </div>
            ),
          )}
        </div>
      )}

      {found.length > limit && (
        <p className="glass-command__note">
          The first {limit} of {found.length}. Keep typing to narrow them down.
        </p>
      )}

      {nothing && (
        <div role="status" className="glass-command__empty">
          {typeof empty === 'function' ? empty(query) : (empty ?? <>Nothing matches “{query.trim()}”.</>)}
        </div>
      )}

      {footer != null && <div className="glass-command__footer">{footer}</div>}
    </div>
  );
};

export type GlassCommandDialogProps<Item extends GlassCommandItem = GlassCommandItem> = Omit<
  GlassCommandProps<Item>,
  'ref' | 'trailing' | 'className'
> & {
  open: boolean;
  /** Called on Escape, a press outside, and after something is picked. */
  onClose: () => void;
  /** Called on Ctrl+K, or ⌘K on a Mac. Leave it out for no shortcut. */
  onOpen?: () => void;
  className?: string;
};

/**
 * The command palette: `GlassCommand` on a pane of strong glass over the
 * page. Pass `onOpen` and Ctrl+K (⌘K on a Mac) opens it, and closes it
 * again. It starts empty each time and closes once something is picked.
 *
 * ```tsx
 * const [open, setOpen] = useState(false);
 *
 * <GlassCommandDialog
 *   open={open}
 *   onOpen={() => setOpen(true)}
 *   onClose={() => setOpen(false)}
 *   label="Go to a page or run a command"
 *   items={[
 *     { id: 'new', label: 'New snippet', group: 'Actions', onSelect: create },
 *     { id: 'stats', label: 'Stats', group: 'Pages', onSelect: () => navigate('/stats') },
 *   ]}
 * />
 * ```
 */
export const GlassCommandDialog = <Item extends GlassCommandItem = GlassCommandItem>({
  open,
  onClose,
  onOpen,
  onSelect,
  className,
  ...command
}: GlassCommandDialogProps<Item>) => {
  const ref = useRef<HTMLDialogElement>(null);
  const modal = useGlassModal(ref, { open, onClose, dismissible: true, initialFocus: '.glass-command__field input' });

  const toggle = useRef<(() => void) | undefined>(undefined);
  useEffect(() => {
    toggle.current = open ? onClose : onOpen;
  });
  const hasShortcut = Boolean(onOpen);

  useEffect(() => {
    if (!hasShortcut) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.altKey || e.shiftKey || !(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      toggle.current?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasShortcut]);

  return (
    <dialog ref={ref} aria-label={command.label} className={cx('glass-dialog glass-command-dialog', className)} {...modal}>
      <GlassPanel intensity="strong" padding="none" className="glass-dialog__panel">
        {open && (
          <GlassCommand
            {...command}
            onSelect={(item, event) => {
              onClose();
              onSelect?.(item, event);
            }}
            trailing={
              <button type="button" className="glass-command__close" aria-label="Close" onClick={onClose}>
                <kbd className="glass-kbd">Esc</kbd>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            }
          />
        )}
      </GlassPanel>
    </dialog>
  );
};

import { useEffect, useId, useRef, useState } from 'react';
import type { ComponentPropsWithRef, CSSProperties, Key, ReactNode } from 'react';
import { cx, useMergedRef } from '../utils';

export interface GlassTableSort {
  /** The column's key. */
  key: string;
  direction: 'asc' | 'desc';
}

type SortValue = string | number | bigint | boolean | Date | null | undefined;

export interface GlassTableColumn<Row> {
  /** Unique among the columns. Also the field of the row it shows, unless `cell` says otherwise. */
  key: string;
  /** What the column holds: a word or two. */
  header: ReactNode;
  /** What a cell shows. Default: the row's field called `key`. */
  cell?: (row: Row) => ReactNode;
  /** Pressing the header sorts by this column. `'desc'` starts with the largest or newest. Default false. */
  sortable?: boolean | 'desc';
  /** What it sorts by, when that isn't the row's field called `key`: bytes for a cell that says “4 MB”. */
  value?: (row: Row) => SortValue;
  /** `end` for numbers: digits line up under each other. Default 'start'. */
  align?: 'start' | 'center' | 'end';
  /** Any CSS width: '8rem', '20%'. Default: as wide as its content needs. */
  width?: string;
}

export type GlassTableProps<Row> = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  columns: readonly GlassTableColumn<Row>[];
  rows: readonly Row[];
  /** What tells rows apart: the name of a field, or a function. */
  rowKey: (keyof Row & string) | ((row: Row) => Key);
  /** Names the table. Shown above it, unless `hideCaption`. */
  caption: ReactNode;
  /** Keep the caption for screen readers only, when a heading already says it. */
  hideCaption?: boolean;
  /** The column whose cells name their row (a `<th scope="row">`). Default: the first. */
  rowHeader?: string;
  /** Which column it starts sorted by. Default: the order the rows come in. */
  defaultSort?: GlassTableSort;
  /** Controlled sorting: with it, pressing a header only calls `onSortChange`. */
  sort?: GlassTableSort | null;
  onSortChange?: (sort: GlassTableSort) => void;
  /** The rows already come in order, from a server say: show the sort, don't do it. */
  presorted?: boolean;
  /** Row height: 'sm' 36px, 'md' 48px (default). */
  size?: 'sm' | 'md';
  /** Keep the header in view while the rows scroll under it. Give the table a `maxHeight`. */
  maxHeight?: string;
  /** What to do when it's too narrow: `scroll` sideways, or `stack` each row's cells under each other. Default 'scroll'. */
  narrow?: 'scroll' | 'stack';
  /** Show placeholder rows in place of the rows. A number says how many. */
  loading?: boolean | number;
  /** Shown when there are no rows. */
  empty?: ReactNode;
  /** Extra props for a row: `aria-selected`, `className`, a test id. */
  rowProps?: (row: Row) => ComponentPropsWithRef<'tr'>;
};

const field = (row: unknown, key: string) => (row as Record<string, unknown>)[key];

const isEmpty = (v: SortValue) => v === null || v === undefined || v === '' || (typeof v === 'number' && Number.isNaN(v));

const words = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

const compare = (a: SortValue, b: SortValue) => {
  if (typeof a === 'string' && typeof b === 'string') return words.compare(a, b);
  const [x, y] = [a, b].map((v) => (v instanceof Date ? v.getTime() : v)) as [number, number];
  return x < y ? -1 : x > y ? 1 : 0;
};

/** Sorted, with the rows that have nothing to sort by last whichever way it goes. */
const sorted = <Row,>(rows: readonly Row[], column: GlassTableColumn<Row> | undefined, direction: 'asc' | 'desc') => {
  if (!column) return rows;
  const valueOf = column.value ?? ((row: Row) => field(row, column.key) as SortValue);
  const sign = direction === 'asc' ? 1 : -1;
  return rows
    .map((row) => ({ row, value: valueOf(row) }))
    .sort((a, b) => {
      const [noA, noB] = [isEmpty(a.value), isEmpty(b.value)];
      if (noA || noB) return Number(noA) - Number(noB);
      return sign * compare(a.value, b.value);
    })
    .map(({ row }) => row);
};

const SortIcon = () => (
  <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" className="glass-table__arrow">
    <path d="M6 2.5v7M3 6.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Rows and columns on a pane of glass. Headers sort when their column says
 * so, numbers line up, and when it's too wide for its place it scrolls
 * sideways with its edges fading, or stacks. It draws no pane of its own:
 * put it in a `GlassPanel` with `padding="none"`.
 *
 * ```tsx
 * <GlassPanel padding="none" radius="card">
 *   <GlassTable
 *     caption="Services"
 *     rowKey="port"
 *     rows={services}
 *     defaultSort={{ key: 'memory', direction: 'desc' }}
 *     columns={[
 *       { key: 'name', header: 'Service', sortable: true },
 *       { key: 'port', header: 'Port', align: 'end', sortable: true },
 *       { key: 'memory', header: 'Memory', align: 'end', sortable: 'desc', cell: (s) => megabytes(s.memory) },
 *     ]}
 *   />
 * </GlassPanel>
 * ```
 */
export const GlassTable = <Row,>({
  columns,
  rows,
  rowKey,
  caption,
  hideCaption = false,
  rowHeader = columns[0]?.key,
  defaultSort,
  sort: sortProp,
  onSortChange,
  presorted = false,
  size = 'md',
  maxHeight,
  narrow = 'scroll',
  loading = false,
  empty = 'Nothing here yet.',
  rowProps,
  className,
  style,
  ref,
  ...rest
}: GlassTableProps<Row>) => {
  const id = useId();
  const own = useRef<HTMLDivElement>(null);
  const setRef = useMergedRef(own, ref);

  const [inner, setInner] = useState<GlassTableSort | null>(defaultSort ?? null);
  const sort = sortProp === undefined ? inner : sortProp;
  const by = columns.find((c) => c.key === sort?.key);
  const shown = presorted || !sort ? rows : sorted(rows, by, sort.direction);
  const keyOf = (row: Row) => (typeof rowKey === 'function' ? rowKey(row) : (field(row, rowKey) as Key));

  const press = (column: GlassTableColumn<Row>) => {
    const first = column.sortable === 'desc' ? 'desc' : 'asc';
    const direction = sort?.key !== column.key ? first : sort.direction === 'asc' ? 'desc' : 'asc';
    const next: GlassTableSort = { key: column.key, direction };
    if (sortProp === undefined) setInner(next);
    onSortChange?.(next);
  };

  // Which sides have more to see: those edges fade, and a table that scrolls
  // can take focus, so the arrow keys scroll it.
  useEffect(() => {
    const region = own.current;
    if (!region) return;
    const measure = () => {
      const room = region.scrollWidth - region.clientWidth;
      const at = Math.abs(region.scrollLeft);
      region.dataset.more = room > 1 ? cx(at > 1 && 'start', at < room - 1 && 'end') : '';
      if (room > 1 || region.scrollHeight - region.clientHeight > 1) region.tabIndex = 0;
      else region.removeAttribute('tabindex');
    };
    measure();
    region.addEventListener('scroll', measure, { passive: true });
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    resize?.observe(region);
    if (region.firstElementChild) resize?.observe(region.firstElementChild);
    return () => {
      region.removeEventListener('scroll', measure);
      resize?.disconnect();
    };
  }, []);

  const placeholders = loading ? (typeof loading === 'number' ? loading : Math.min(rows.length || 5, 10)) : 0;
  const alignOf = (c: GlassTableColumn<Row>) => (c.align && c.align !== 'start' ? c.align : undefined);

  // The roles are spelled out because a table drawn as blocks (stack) loses
  // its own.
  return (
    <div
      ref={setRef}
      role="region"
      aria-labelledby={`${id}-caption`}
      aria-busy={loading ? true : undefined}
      className={cx(
        'glass-table-region',
        maxHeight !== undefined && 'glass-table-region--held',
        narrow === 'stack' && 'glass-table-region--stack',
        className,
      )}
      style={{ ...(maxHeight !== undefined && { maxHeight }), ...style }}
      {...rest}
    >
      <table role="table" className={cx('glass-table', size === 'sm' && 'glass-table--sm')}>
        <caption id={`${id}-caption`} className={hideCaption ? 'glass-sr-only' : undefined}>
          {caption}
        </caption>
        <thead role="rowgroup">
          <tr role="row">
            {columns.map((c) => {
              const on = sort?.key === c.key;
              return (
                <th
                  key={c.key}
                  scope="col"
                  role="columnheader"
                  data-align={alignOf(c)}
                  aria-sort={on ? (sort.direction === 'asc' ? 'ascending' : 'descending') : undefined}
                  style={c.width ? ({ width: c.width } as CSSProperties) : undefined}
                >
                  {c.sortable ? (
                    <button type="button" className="glass-table__sort" onClick={() => press(c)}>
                      {c.header}
                      <SortIcon />
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {placeholders > 0
            ? Array.from({ length: placeholders }, (_, i) => (
                <tr key={i} role="row" aria-hidden="true" className="glass-table__placeholder">
                  {columns.map((c, n) => (
                    <td key={c.key} role="cell" data-align={alignOf(c)}>
                      <span style={{ '--_w': `${[62, 78, 48, 70, 55][(i * 2 + n) % 5]}%` } as CSSProperties} />
                    </td>
                  ))}
                </tr>
              ))
            : shown.map((row) => (
                <tr key={keyOf(row)} role="row" {...rowProps?.(row)}>
                  {columns.map((c) => {
                    const names = c.key === rowHeader;
                    const Cell = names ? 'th' : 'td';
                    return (
                      <Cell
                        key={c.key}
                        role={names ? 'rowheader' : 'cell'}
                        scope={names ? 'row' : undefined}
                        data-align={alignOf(c)}
                        data-label={typeof c.header === 'string' ? c.header : undefined}
                      >
                        {c.cell ? c.cell(row) : (field(row, c.key) as ReactNode)}
                      </Cell>
                    );
                  })}
                </tr>
              ))}
          {!placeholders && !rows.length && (
            <tr role="row" className="glass-table__empty">
              <td role="cell" colSpan={columns.length}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

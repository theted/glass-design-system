import type { ComponentPropsWithRef, Key, ReactNode } from 'react';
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
export declare const GlassTable: <Row>({ columns, rows, rowKey, caption, hideCaption, rowHeader, defaultSort, sort: sortProp, onSortChange, presorted, size, maxHeight, narrow, loading, empty, rowProps, className, style, ref, ...rest }: GlassTableProps<Row>) => import("react/jsx-runtime").JSX.Element;
export {};

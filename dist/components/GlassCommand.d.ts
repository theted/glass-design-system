import type { KeyboardEvent, MouseEvent, ReactNode, Ref } from 'react';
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
export declare const GlassCommand: <Item extends GlassCommandItem = GlassCommandItem>({ items, onSelect, label, placeholder, query: queryProp, onQueryChange, filter, loading, empty, limit, countLabel, footer, trailing, ref, className, }: GlassCommandProps<Item>) => import("react/jsx-runtime").JSX.Element;
export type GlassCommandDialogProps<Item extends GlassCommandItem = GlassCommandItem> = Omit<GlassCommandProps<Item>, 'ref' | 'trailing' | 'className'> & {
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
export declare const GlassCommandDialog: <Item extends GlassCommandItem = GlassCommandItem>({ open, onClose, onOpen, onSelect, className, ...command }: GlassCommandDialogProps<Item>) => import("react/jsx-runtime").JSX.Element;

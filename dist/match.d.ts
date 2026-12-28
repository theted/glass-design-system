/**
 * Finding things by typing part of their name: what GlassCommand ranks its
 * results with. Every word typed has to match somewhere; the start of a name
 * beats the start of a word, which beats the middle of one. Three letters or
 * more also match as initials: “uim” finds useIsMounted, “rwb” finds
 * retry-with-backoff. Accents don't matter: “oland” finds Öland.
 */
/** Where in the text the match sits, as [start, end) pairs. */
export type Span = [start: number, end: number];
interface Hit {
    score: number;
    spans: Span[];
}
/**
 * How well `query` fits something with this name and these other words, or
 * null when it doesn't. The spans are where it matched in the name.
 */
export declare const match: (query: string, name: string, others?: readonly (string | undefined)[]) => Hit | null;
export {};

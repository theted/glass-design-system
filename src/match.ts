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

/** Lower case without accents, one character out for each one in, so positions still fit the original. */
const plain = (text: string) =>
  text
    .split('')
    .map((ch) => (ch.normalize('NFD')[0] ?? ch).toLowerCase()[0] ?? ch)
    .join('');

const isWord = (ch: string | undefined) => ch !== undefined && /[\p{L}\p{N}]/u.test(ch);

/** Is `at` the start of a word? After a space, a dash or a dot, or at a capital in camelCase. */
const startsWord = (text: string, at: number) => {
  const before = text[at - 1];
  const here = text[at];
  if (!isWord(here)) return false;
  if (!isWord(before)) return true;
  return /\p{Lu}/u.test(here!) && !/\p{Lu}/u.test(before!);
};

/** The letters of `word` in order, each next to the last or at the start of a word. */
const initials = (word: string, text: string, flat: string): Span[] | null => {
  // Where the rest of the word was already looked for in vain, so “a a a a a…” isn't tried in every combination.
  const dead = new Set<string>();
  const chase = (letter: number, from: number): number[] | null => {
    if (letter === word.length) return [];
    if (dead.has(`${letter} ${from}`)) return null;
    for (let at = from; at < flat.length; at++) {
      const follows = letter > 0 && at === from;
      if (flat[at] !== word[letter] || !(follows || startsWord(text, at))) continue;
      const rest = chase(letter + 1, at + 1);
      if (rest) return [at, ...rest];
    }
    dead.add(`${letter} ${from}`);
    return null;
  };
  return chase(0, 0)?.map((at): Span => [at, at + 1]) ?? null;
};

const matchWord = (word: string, text: string, flat: string): Hit | null => {
  let at = flat.indexOf(word);
  const first = at;
  if (at === 0) return { score: 4, spans: [[0, word.length]] };
  while (at > 0) {
    if (startsWord(text, at)) return { score: 3, spans: [[at, at + word.length]] };
    at = flat.indexOf(word, at + 1);
  }
  if (first > 0) return { score: 2, spans: [[first, first + word.length]] };
  const spread = word.length > 2 ? initials(word, text, flat) : null;
  return spread && { score: 1, spans: spread };
};

const merge = (spans: Span[]) =>
  [...spans]
    .sort((a, b) => a[0] - b[0])
    .reduce<Span[]>((out, [start, end]) => {
      const last = out[out.length - 1];
      if (last && start <= last[1]) last[1] = Math.max(last[1], end);
      else out.push([start, end]);
      return out;
    }, []);

/**
 * How well `query` fits something with this name and these other words, or
 * null when it doesn't. The spans are where it matched in the name.
 */
export const match = (query: string, name: string, others: readonly (string | undefined)[] = []): Hit | null => {
  const words = plain(query).split(/\s+/).filter(Boolean);
  const flat = plain(name);
  const rest = others.filter((o): o is string => Boolean(o)).map((o) => [o, plain(o)] as const);

  const hit: Hit = { score: 0, spans: [] };
  for (const word of words) {
    const inName = matchWord(word, name, flat);
    // The words about it count for less than its name, and only from their
    // start: “re” shouldn't find something for its “create”.
    const about = inName ? 0 : Math.max(0, ...rest.map(([o, f]) => matchWord(word, o, f)?.score ?? 0));
    if (!inName && about < 3) return null;
    hit.score += inName ? inName.score * 2 : about;
    if (inName) hit.spans.push(...inName.spans);
  }
  // Of two names that fit equally well, the shorter is the closer one.
  if (hit.spans.length) hit.score -= Math.min(name.length, 200) / 1000;
  hit.spans = merge(hit.spans);
  return hit;
};

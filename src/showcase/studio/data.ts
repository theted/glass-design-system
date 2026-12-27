/** A day at a glassworks that doesn't exist. Everything here is made up. */

/** Minutes since midnight. It's always twenty past two here. */
export const NOW = 14 * 60 + 20;

export const clock = (minutes: number) => {
  const m = ((minutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};

/** A lehr is the oven that lets glass cool slowly enough not to crack. */
export interface Lehr {
  id: string;
  name: string;
  load: string;
  /** Corners of the planned curve: minutes since midnight, °C. */
  plan: [number, number][];
  /** How many degrees it runs from the plan by now. */
  off: number;
}

export const LEHRS: Lehr[] = [
  { id: 'l1', name: 'Lehr 1', load: 'Twelve tumblers', plan: [[570, 510], [630, 510], [870, 370], [1110, 50]], off: 3 },
  { id: 'l2', name: 'Lehr 2', load: 'Two thick bowls', plan: [[660, 510], [780, 510], [1140, 370], [1500, 50]], off: -2 },
  { id: 'l3', name: 'Lehr 3', load: 'Heating up for the evening', plan: [[780, 20], [900, 510], [990, 510], [1230, 370], [1470, 50]], off: -34 },
];

/** Between these the glass sets. Cool it too fast here and it cracks. */
export const SLOW = { from: 510, to: 370 };

const planned = (lehr: Lehr, t: number) => {
  const next = lehr.plan.findIndex(([at]) => at >= t);
  if (next <= 0) return lehr.plan[next === 0 ? 0 : lehr.plan.length - 1]![1];
  const [t0, a] = lehr.plan[next - 1]!;
  const [t1, b] = lehr.plan[next]!;
  return a + ((b - a) * (t - t0)) / (t1 - t0);
};

export interface Reading {
  t: number;
  plan: number;
  /** Nothing yet for the hours to come. */
  measured: number | null;
}

export const readings = (lehr: Lehr): Reading[] => {
  const start = lehr.plan[0]![0];
  const end = lehr.plan[lehr.plan.length - 1]![0];
  const length = Math.floor((end - start) / 10) + 1;
  return Array.from({ length }, (_, i) => {
    const t = start + i * 10;
    const plan = planned(lehr, t);
    const along = (t - start) / (NOW - start);
    const drift = lehr.off * along ** 2 + (1 - along) * (3 * Math.sin(t / 23) + 2 * Math.sin(t / 9));
    return { t, plan: Math.round(plan), measured: t > NOW ? null : Math.round(plan + drift) };
  });
};

export const temperature = (lehr: Lehr) => Math.round(planned(lehr, NOW) + lehr.off);

export const STAGES = ['On the pipe', 'In a lehr', 'Cold work', 'Ready'] as const;
export type Stage = (typeof STAGES)[number] | 'Cracked';

export interface Piece {
  id: string;
  name: string;
  maker: string;
  stage: Stage;
  /** Grams. */
  weight: number;
  /** When it's done, minutes since midnight. */
  done: number | null;
  note: string;
}

export const MAKERS = ['Astrid Lund', 'Bo Ek', 'Mira Holm'];

export const PIECES: Piece[] = [
  { id: 'p1', name: 'Tide bowl', maker: 'Astrid Lund', stage: 'In a lehr', weight: 2140, done: 1500, note: 'Thick base. Two hours longer than usual.' },
  { id: 'p2', name: 'Tumblers, sea green', maker: 'Bo Ek', stage: 'In a lehr', weight: 3720, done: 1110, note: 'Twelve of them, 310 g each.' },
  { id: 'p3', name: 'Low sun vase', maker: 'Mira Holm', stage: 'On the pipe', weight: 1860, done: null, note: 'Third gather. Amber over clear.' },
  { id: 'p4', name: 'Carafe No. 9', maker: 'Astrid Lund', stage: 'Cold work', weight: 860, done: 930, note: 'Polish the lip, sign the base.' },
  { id: 'p5', name: 'Carafe No. 10', maker: 'Astrid Lund', stage: 'Cold work', weight: 845, done: 960, note: '' },
  { id: 'p6', name: 'Fishing float', maker: 'Bo Ek', stage: 'Ready', weight: 540, done: 815, note: 'For the window. Wrap it in the net.' },
  { id: 'p7', name: 'Smoke bowl', maker: 'Mira Holm', stage: 'Cracked', weight: 1240, done: null, note: 'Came out at 90°. Let the next one wait.' },
];

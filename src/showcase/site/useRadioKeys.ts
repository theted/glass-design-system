import type { KeyboardEvent } from 'react';

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** Arrow keys for a row of role="radio" buttons: one Tab stop, and the arrows pick. */
export const useRadioKeys =
  <T extends string>(values: readonly T[], value: T, pick: (value: T) => void) =>
  (e: KeyboardEvent<HTMLElement>) => {
    const step = STEP[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const next = (values.indexOf(value) + step + values.length) % values.length;
    pick(values[next]!);
    e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus();
  };

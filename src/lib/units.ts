/** Display formatting. Units are fixed: pounds, miles, inches. */

const int = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const one = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** Bar weights and lift maxes are whole pounds. */
export const formatLiftLb = (n: number) => `${int.format(Math.round(n))} lb`;
export const formatInt = (n: number) => int.format(n);
export const formatOne = (n: number) => one.format(n);

export const formatLb = (n: number) => `${one.format(n)} lb`;
export const formatIn = (n: number) => `${one.format(n)} in`;
export const formatPct = (n: number) => `${one.format(n)}%`;
export const formatKcal = (n: number) => `${int.format(n)} kcal`;
export const formatG = (n: number) => `${int.format(n)} g`;
export const formatSteps = (n: number) => int.format(n);

/** Signed delta, e.g. "−0.4". Uses a true minus sign. */
export function formatDelta(n: number, places = 1): string {
  const s = n.toFixed(places);
  if (n > 0) return `+${s}`;
  if (n < 0) return `−${s.slice(1)}`;
  return s;
}

/** Rough step length for distance: ~2,000 steps per mile (labeled as an estimate wherever shown). */
export const STEPS_PER_MILE = 2000;
export const formatMiles = (steps: number) => `${one.format(steps / STEPS_PER_MILE)} mi`;

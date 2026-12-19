/** Small inline validators. Each returns an error message or null. */
export function num(value: string, { label, min, max, integer = false, required = true }: { label: string; min: number; max: number; integer?: boolean; required?: boolean }): string | null {
  if (value.trim() === "") return required ? `Enter ${label}.` : null;
  const n = Number(value);
  if (!Number.isFinite(n)) return `${capitalize(label)} must be a number.`;
  if (integer && !Number.isInteger(n)) return `${capitalize(label)} must be a whole number.`;
  if (n < min || n > max) return `${capitalize(label)} should be between ${min} and ${max}.`;
  return null;
}

export function text(value: string, label: string): string | null {
  return value.trim() === "" ? `Enter ${label}.` : null;
}

export function date(value: string): string | null {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? null : "Pick a date.";
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const toNum = (v: string) => (v.trim() === "" ? null : Number(v));

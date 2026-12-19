import { formatInt } from "@/lib/units";

/** One macro against its target: a thin track, a 4 px rounded data-end, value in ink. */
export function MacroBar({ label, value, target, color, note }: { label: string; value: number; target: number; color: string; note?: string }) {
  const frac = target > 0 ? Math.min(1, value / target) : 0;
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-2 text-[length:var(--text-sm)]">
        <span className="flex items-center gap-2 text-ink">
          <span aria-hidden className="inline-block size-2 rounded-full" style={{ background: color }} />
          {label}
        </span>
        <span className="tabular-nums text-ink-2">
          <span className="font-semibold text-ink">{formatInt(Math.round(value))}</span> / {formatInt(target)} g{note ? ` ${note}` : ""}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-[4px] bg-[var(--ring-track)]" role="meter" aria-label={`${label} ${Math.round(value)} of ${target} grams`} aria-valuemin={0} aria-valuemax={target} aria-valuenow={Math.round(value)}>
        <div className="h-full rounded-[4px] transition-[width] duration-[var(--dur-base)]" style={{ width: `${frac * 100}%`, background: color }} />
      </div>
    </div>
  );
}

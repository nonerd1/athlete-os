/**
 * Seven small columns (one per day), drawn in HTML so the 4px rounded data-end
 * stays crisp at any width. Missing days show a short muted stub so a gap reads
 * as "not logged", not as zero. Optional dashed goal line. Hover shows the value.
 */
export function BarsMini({ values, labels, titles, height = 64, goal, label, highlightLast = true }: {
  values: (number | null)[];
  labels: string[];
  /** Tooltip text per bar, e.g. "Mon, Mar 8: 7h 12m". */
  titles: string[];
  height?: number;
  goal?: number | null;
  label: string;
  highlightLast?: boolean;
}) {
  const nums = values.filter((v): v is number => v != null);
  const max = Math.max(goal ?? 0, ...nums, 1);
  return (
    <figure className="m-0">
      <div className="relative flex items-end justify-between gap-[2px]" style={{ height }} role="img" aria-label={label}>
        {goal != null && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 border-t-[1.5px] border-dashed"
            style={{ bottom: `${(goal / max) * 100}%`, borderColor: "var(--chart-reference)", opacity: 0.7 }}
          />
        )}
        {values.map((v, i) => {
          const isLast = highlightLast && i === values.length - 1;
          return (
            <div key={i} className="group relative flex h-full flex-1 items-end justify-center" title={titles[i]}>
              <div
                className="w-full max-w-6 rounded-t-[4px] transition-opacity duration-[var(--dur-fast)] group-hover:opacity-100"
                style={{
                  height: v == null ? 3 : `${Math.max(4, (v / max) * 100)}%`,
                  background: v == null ? "var(--chart-muted)" : "var(--chart-1)",
                  opacity: v == null ? 1 : isLast ? 1 : 0.7,
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between gap-[2px] text-center text-[length:var(--text-label)] text-ink-3" aria-hidden>
        {labels.map((l, i) => (
          <span key={i} className="flex-1">
            {l}
          </span>
        ))}
      </div>
    </figure>
  );
}

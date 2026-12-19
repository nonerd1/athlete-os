import { clsx } from "clsx";
import { Tile } from "@/components/ui/Tile";
import { formatShort, type ISODate } from "@/lib/dates";
import type { Phase } from "@/lib/plan-model";

export function PhaseCard({ phase, today }: { phase: Phase; today: ISODate }) {
  const active = today >= phase.start && today <= phase.end;
  const done = today > phase.end;
  return (
    <Tile data-ui={`plan.year.phase-card-${phase.id}`} aria-labelledby={`phase-${phase.id}`} className={clsx("flex flex-col", active && "ring-2 ring-[var(--accent)]")}>
      <header className="flex items-start justify-between gap-2">
        <h3 id={`phase-${phase.id}`} className="t-heading">{phase.name}</h3>
        {active ? <span className="pill mt-1">Now</span> : done ? <span className="pill mt-1">Done</span> : null}
      </header>
      <p className="mt-1 text-[length:var(--text-sm)] tabular-nums text-ink-3">
        {phase.id.toUpperCase()} · {formatShort(phase.start)} – {formatShort(phase.end)}
      </p>
      <p className="mt-3 text-[length:var(--text-sm)] text-ink-2">{phase.focus}</p>
      <p className="mt-auto pt-4 text-[length:var(--text-sm)]">
        <span className="text-ink-3">Target </span>
        <span className="text-ink">{phase.target}</span>
      </p>
    </Tile>
  );
}

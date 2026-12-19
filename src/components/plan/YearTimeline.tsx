"use client";

import { clsx } from "clsx";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { BEACH_DEADLINE, formatShort, type ISODate } from "@/lib/dates";
import { PHASES, yearFraction } from "@/lib/plan-model";

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const MONTHS_LONG = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function YearTimeline({ today }: { today: ISODate }) {
  const now = yearFraction(today);
  const deadline = yearFraction(BEACH_DEADLINE);
  return (
    <Tile data-ui="plan.year.timeline" aria-labelledby="timeline-title" className="col-span-full">
      <TileHeader id="timeline-title" title="2027" meta={<span className="text-[length:var(--text-sm)] text-ink-2">Now: {formatShort(today)}</span>} />
      <div className="relative pt-7">
        {/* markers */}
        <Marker at={now} label="Now" strong />
        <Marker at={deadline} label="Jun 30" />
        <ol className="grid grid-cols-4 gap-[2px]" aria-label="Quarters">
          {PHASES.map((p) => {
            const active = today >= p.start && today <= p.end;
            const past = today > p.end;
            return (
              <li key={p.id} className="min-w-0">
                <div
                  className={clsx("h-3 rounded-[4px]", active ? "bg-[var(--chart-1)]" : past ? "bg-[var(--chart-1)] opacity-50" : "bg-[var(--ring-track)]")}
                  aria-hidden
                />
                <p className={clsx("mt-2 truncate text-[length:var(--text-xs)] font-semibold", active ? "text-ink" : "text-ink-2")}>{p.id.toUpperCase()}</p>
                <p className="hidden truncate text-[length:var(--text-xs)] text-ink-3 sm:block">{p.name}</p>
              </li>
            );
          })}
        </ol>
        <ol className="mt-2 grid grid-cols-12 text-center text-[length:var(--text-xs)] text-ink-3" aria-hidden>
          {MONTHS.map((m, i) => (
            <li key={i}><span className="sm:hidden">{m}</span><span className="max-sm:hidden">{MONTHS_LONG[i]}</span></li>
          ))}
        </ol>
      </div>
      <p className="sr-only">Today is {formatShort(today)}, {Math.round(now * 100)}% through the year. The June 30 check-in is the beach-season deadline.</p>
    </Tile>
  );
}

function Marker({ at, label, strong }: { at: number; label: string; strong?: boolean }) {
  return (
    <div className="pointer-events-none absolute top-0 flex -translate-x-1/2 flex-col items-center" style={{ left: `${at * 100}%`, height: "calc(1.75rem + 0.75rem + 4px)" }} aria-hidden>
      <span className={clsx("whitespace-nowrap text-[length:var(--text-xs)] font-semibold", strong ? "text-ink" : "text-ink-2")}>{label}</span>
      <span className={clsx("w-[2px] flex-1", strong ? "bg-[var(--ink)]" : "bg-[var(--ink-3)]")} />
    </div>
  );
}

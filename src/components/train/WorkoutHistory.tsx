"use client";

import { useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { Trash2 } from "lucide-react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { useStore } from "@/lib/store";
import { formatWithWeekday } from "@/lib/dates";
import { topSet } from "@/lib/one-rep-max";
import type { Workout } from "@/lib/types";

const PAGE = 12;

export function WorkoutHistory({ activeId }: { activeId: string | null }) {
  const { data, deleteWorkout } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [shown, setShown] = useState(PAGE);
  const [pending, setPending] = useState<Workout | null>(null);
  const list = data.workouts.slice().sort((a, b) => b.date.localeCompare(a.date));
  const exName = (id: string) => data.exercises.find((e) => e.id === id)?.name ?? id;

  return (
    <Tile data-ui="train.log.history-list" aria-labelledby="history-title">
      <TileHeader id="history-title" title="History" meta={<span className="text-[length:var(--text-sm)] text-ink-3">{list.length} workouts</span>} />
      {list.length === 0 ? (
        <EmptyState
          title="No workouts yet"
          body="After a session (it is in the Whoop app too), add the sets you did here. The next time starts from these numbers."
          action={<Link href="/train?tab=log&new=1" className="btn btn-primary">Log a workout</Link>}
        />
      ) : (
        <>
          <ul className="flex flex-col divide-y divide-[var(--line)]">
            {list.slice(0, shown).map((w) => {
              const top = topSet(w.sets);
              return (
                <li key={w.id} className={clsx("flex items-center gap-2", w.id === activeId && "bg-[var(--surface-2)]")}>
                  <Link href={`/train?tab=log&workout=${w.id}`} className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-[var(--radius-sm)] px-2 py-3 hover:bg-[var(--surface-hover)]" data-ui="train.log.history-row" aria-current={w.id === activeId ? "true" : undefined}>
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-semibold text-ink">{w.name}</span>
                      <span className="text-[length:var(--text-sm)] text-ink-2">{formatWithWeekday(w.date)}</span>
                      {w.kind === "1rm_test" ? <span className="pill">1RM test</span> : null}
                    </span>
                    <span className="truncate text-[length:var(--text-sm)] text-ink-3">
                      {w.sets.length} sets
                      {w.durationMin ? ` · ${w.durationMin} min` : ""}
                      {top ? ` · top ${exName(top.exerciseId)} ${top.weightLb} lb × ${top.reps}` : ""}
                    </span>
                  </Link>
                  <button type="button" className="btn btn-ghost btn-icon shrink-0" aria-label={`Delete ${w.name}, ${formatWithWeekday(w.date)}`} onClick={() => setPending(w)} data-ui="train.log.row-delete-btn">
                    <Trash2 size={16} aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
          {shown < list.length ? (
            <button type="button" className="btn btn-ghost mt-2" onClick={() => setShown((n) => n + PAGE)} data-ui="train.log.more-btn">
              Show {Math.min(PAGE, list.length - shown)} more
            </button>
          ) : null}
        </>
      )}
      <ConfirmDialog
        open={pending != null}
        onOpenChange={(o) => !o && setPending(null)}
        title="Delete this workout?"
        body={pending ? `${pending.name} on ${formatWithWeekday(pending.date)}, ${pending.sets.length} sets. This cannot be undone.` : ""}
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          if (!pending) return;
          deleteWorkout(pending.id);
          toast(`Deleted ${pending.name}.${suffix}`);
          setPending(null);
        }}
        dataUi="train.log.delete-confirm"
      />
    </Tile>
  );
}

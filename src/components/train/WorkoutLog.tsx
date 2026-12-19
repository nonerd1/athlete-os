"use client";

import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { WorkoutForm } from "./WorkoutForm";
import { WorkoutHistory } from "./WorkoutHistory";

export function WorkoutLog() {
  const params = useSearchParams();
  const { data } = useStore();
  const editId = params.get("workout");
  const isNew = params.get("new") === "1";
  const editing = editId ? data.workouts.find((w) => w.id === editId) ?? null : null;

  return (
    <section data-ui="train.log" aria-label="Workout log" className="flex flex-col gap-4">
      {isNew || editing ? (
        <WorkoutForm
          key={editing?.id ?? `new-${params.get("template")}-${params.get("date")}`}
          existing={editing}
          initialTemplate={params.get("template")}
          initialDate={params.get("date")}
        />
      ) : null}
      {editId && !editing ? <p className="tile text-ink-2">That workout is no longer in the log.</p> : null}
      <WorkoutHistory activeId={editing?.id ?? null} />
    </section>
  );
}

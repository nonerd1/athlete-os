"use client";

import { Plus, Trash2, X } from "lucide-react";
import type { DraftBlock, DraftSet } from "@/lib/workout-prefill";
import type { Exercise } from "@/lib/types";

/** One exercise with its set rows: weight (lb), reps (or seconds), optional RIR. */
export function ExerciseBlock({ index, block, exercise, range, onChange, onRemove, errors }: {
  index: number;
  block: DraftBlock;
  exercise: Exercise | undefined;
  range: string | null;
  onChange: (b: DraftBlock) => void;
  onRemove: () => void;
  errors: Record<number, string>;
}) {
  const name = exercise?.name ?? block.exerciseId;
  const isSec = exercise?.unit === "sec";
  const setSet = (i: number, k: keyof DraftSet, v: string) => onChange({ ...block, sets: block.sets.map((s, j) => (j === i ? { ...s, [k]: v } : s)) });

  return (
    <fieldset data-ui={`train.log.exercise-block-${index}`} className="rounded-[var(--radius-md)] border border-line p-4">
      <legend className="sr-only">{name}</legend>
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="t-sub">{name}</p>
          {range ? <p className="text-[length:var(--text-xs)] text-ink-3">Template: {range}</p> : null}
        </div>
        <button type="button" className="btn btn-ghost btn-icon -mr-2 -mt-2" aria-label={`Remove ${name}`} onClick={onRemove} data-ui="train.log.remove-exercise-btn">
          <X size={18} aria-hidden />
        </button>
      </div>
      <div className="grid grid-cols-[1.75rem_minmax(0,6.5rem)_minmax(0,5.5rem)_minmax(0,4.5rem)_2.75rem] items-center gap-2 text-[length:var(--text-xs)] text-ink-3">
        <span>Set</span>
        <span>{isSec ? "Added lb" : "Weight lb"}</span>
        <span>{isSec ? "Seconds" : "Reps"}</span>
        <span>RIR</span>
        <span className="sr-only">Remove</span>
      </div>
      <ol className="mt-1 flex flex-col gap-2">
        {block.sets.map((s, i) => (
          <li key={i}>
            <div className="grid grid-cols-[1.75rem_minmax(0,6.5rem)_minmax(0,5.5rem)_minmax(0,4.5rem)_2.75rem] items-center gap-2">
              <span className="tabular-nums text-ink-2">{i + 1}</span>
              <input className="input" inputMode="decimal" value={s.weight} onChange={(e) => setSet(i, "weight", e.target.value)} aria-label={`${name} set ${i + 1} weight in pounds`} aria-invalid={errors[i] ? true : undefined} />
              <input className="input" inputMode="numeric" value={s.reps} onChange={(e) => setSet(i, "reps", e.target.value)} aria-label={`${name} set ${i + 1} ${isSec ? "seconds" : "reps"}`} aria-invalid={errors[i] ? true : undefined} />
              <input className="input" inputMode="numeric" value={s.rir} placeholder="–" onChange={(e) => setSet(i, "rir", e.target.value)} aria-label={`${name} set ${i + 1} reps in reserve (optional)`} />
              <button type="button" className="btn btn-ghost btn-icon" aria-label={`Remove set ${i + 1}`} onClick={() => onChange({ ...block, sets: block.sets.filter((_, j) => j !== i) })} disabled={block.sets.length === 1} data-ui="train.log.remove-set-btn">
                <Trash2 size={16} aria-hidden />
              </button>
            </div>
            {errors[i] ? <p className="field-error mt-1">{errors[i]}</p> : null}
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="btn btn-ghost btn-sm mt-2 -ml-2"
        onClick={() => onChange({ ...block, sets: [...block.sets, { ...(block.sets[block.sets.length - 1] ?? { weight: "", reps: "", rir: "" }) }] })}
        data-ui="train.log.add-set-btn"
      >
        <Plus size={16} aria-hidden /> Add set
      </button>
    </fieldset>
  );
}

"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Tile } from "@/components/ui/Tile";
import { Field, SelectField } from "@/components/ui/Field";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { date as vDate, num } from "@/components/quickadd/validate";
import { newId, useStore } from "@/lib/store";
import { formatWithWeekday } from "@/lib/dates";
import { templateForDate } from "@/lib/volume";
import { blocksFromWorkout, prefillBlocks, type DraftBlock } from "@/lib/workout-prefill";
import { MAIN_LIFTS, type Workout, type WorkoutSet } from "@/lib/types";
import { ExerciseBlock } from "./ExerciseBlock";

const TEST = "1rm";

/** After-the-fact workout entry. New workouts start with last time's numbers. */
export function WorkoutForm({ existing, initialTemplate, initialDate }: { existing: Workout | null; initialTemplate: string | null; initialDate: string | null }) {
  const { data, today, saveWorkout } = useStore();
  const router = useRouter();
  const toast = useToast();
  const suffix = useDemoSuffix();

  const startDate = existing?.date ?? (initialDate && /^\d{4}-\d{2}-\d{2}$/.test(initialDate) ? initialDate : today);
  const startTpl = existing ? (existing.kind === "1rm_test" ? TEST : existing.templateId ?? "") : initialTemplate === TEST ? TEST : data.templates.find((t) => t.id === initialTemplate)?.id ?? templateForDate(data.templates, startDate)?.id ?? "";

  const build = (tpl: string, d: string): DraftBlock[] => {
    if (tpl === TEST) return MAIN_LIFTS.map((l) => ({ exerciseId: l.id, sets: [{ weight: "", reps: "1", rir: "" }] }));
    const t = data.templates.find((x) => x.id === tpl);
    return t ? prefillBlocks(t, data.workouts, d) : [];
  };

  const [f, setF] = useState({
    date: startDate,
    template: startTpl,
    duration: existing?.durationMin != null ? String(existing.durationMin) : "",
    strain: existing?.strain != null ? String(existing.strain) : "",
    notes: existing?.notes ?? "",
  });
  const [blocks, setBlocks] = useState<DraftBlock[]>(() => (existing ? blocksFromWorkout(existing) : build(startTpl, startDate)));
  const [dirty, setDirty] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [adding, setAdding] = useState("");
  const [errors, setErrors] = useState<{ fields: Record<string, string | null>; sets: Record<string, Record<number, string>>; form: string | null }>({ fields: {}, sets: {}, form: null });

  const tplObj = data.templates.find((t) => t.id === f.template);
  const exById = useMemo(() => new Map(data.exercises.map((e) => [e.id, e])), [data.exercises]);
  const unused = data.exercises.filter((e) => !blocks.some((b) => b.exerciseId === e.id));
  const isTest = f.template === TEST;

  const update = (k: keyof typeof f, v: string) => {
    setDirty(true);
    setF((x) => ({ ...x, [k]: v }));
    if (k === "template" && !existing) setBlocks(build(v, f.date));
  };
  const close = () => router.replace("/train?tab=log", { scroll: false });

  function submit(e: FormEvent) {
    e.preventDefault();
    const fields = {
      date: vDate(f.date),
      duration: num(f.duration, { label: "duration", min: 1, max: 400, integer: true, required: false }),
      strain: num(f.strain, { label: "strain", min: 0, max: 21, required: false }),
    };
    const setErrs: Record<string, Record<number, string>> = {};
    const sets: WorkoutSet[] = [];
    for (const b of blocks) {
      const isSec = exById.get(b.exerciseId)?.unit === "sec";
      let setNo = 0;
      b.sets.forEach((s, i) => {
        if (s.weight.trim() === "" && s.reps.trim() === "") return; // blank row: skipped
        const err =
          num(s.weight, { label: "weight", min: 0, max: 1500, required: !isSec }) ??
          num(s.reps, { label: isSec ? "seconds" : "reps", min: 1, max: isSec ? 600 : 100, integer: true }) ??
          num(s.rir, { label: "RIR", min: 0, max: 10, integer: true, required: false });
        if (err) {
          (setErrs[b.exerciseId] ??= {})[i] = err;
          return;
        }
        setNo += 1;
        sets.push({ exerciseId: b.exerciseId, setNo, weightLb: s.weight.trim() === "" ? 0 : Number(s.weight), reps: Number(s.reps), rir: s.rir.trim() === "" ? null : Number(s.rir) });
      });
    }
    const form = sets.length === 0 && Object.keys(setErrs).length === 0 ? "Enter at least one set." : null;
    setErrors({ fields, sets: setErrs, form });
    if (Object.values(fields).some(Boolean) || Object.keys(setErrs).length > 0 || form) return;

    const name = isTest ? "1RM test" : tplObj?.name ?? existing?.name ?? "Workout";
    const w: Workout = {
      id: existing?.id ?? newId("wk"),
      date: f.date,
      templateId: isTest ? null : tplObj?.id ?? null,
      kind: isTest ? "1rm_test" : "session",
      name,
      durationMin: f.duration.trim() === "" ? null : Number(f.duration),
      strain: f.strain.trim() === "" ? null : Number(f.strain),
      notes: f.notes.trim(),
      sets,
    };
    saveWorkout(w);
    toast(`${name} saved for ${formatWithWeekday(w.date)}: ${sets.length} sets.${suffix}`);
    close();
  }

  return (
    <Tile data-ui="train.log.form" aria-labelledby="workout-form-title" className="glass-panel">
      <form onSubmit={submit} noValidate onChange={() => setDirty(true)}>
        <h2 id="workout-form-title" className="t-heading mb-1">
          {existing ? `Edit ${existing.name}` : isTest ? "Log a 1RM test" : "Log a workout"}
        </h2>
        <p className="field-hint mb-4">
          {isTest
            ? "Record the heaviest single you completed with good form for each lift. Leave a lift blank if you did not test it."
            : existing
              ? "Change anything, then save."
              : "Each exercise starts with last time's numbers. Change what you actually did."}
        </p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <Field id="wk-date" label="Date" type="date" value={f.date} max={today} onChange={(e) => update("date", e.target.value)} error={errors.fields.date} />
          <SelectField id="wk-template" label="Session" value={f.template} onChange={(e) => update("template", e.target.value)}>
            {data.templates.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
            <option value={TEST}>1RM test</option>
            <option value="">Other workout</option>
          </SelectField>
          <Field id="wk-duration" label="Duration" suffix="min" inputMode="numeric" value={f.duration} onChange={(e) => update("duration", e.target.value)} error={errors.fields.duration} hint="Optional" />
          <Field id="wk-strain" label="Whoop strain" inputMode="decimal" value={f.strain} onChange={(e) => update("strain", e.target.value)} error={errors.fields.strain} hint="Optional, 0–21" />
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          {blocks.map((b, i) => {
            const te = tplObj?.exercises.find((x) => x.exerciseId === b.exerciseId);
            const unit = exById.get(b.exerciseId)?.unit === "sec" ? " s" : "";
            return (
              <ExerciseBlock
                key={b.exerciseId}
                index={i}
                block={b}
                exercise={exById.get(b.exerciseId)}
                range={te ? `${te.sets} × ${te.repLow}–${te.repHigh}${unit}` : null}
                errors={errors.sets[b.exerciseId] ?? {}}
                onChange={(nb) => {
                  setDirty(true);
                  setBlocks((bs) => bs.map((x, j) => (j === i ? nb : x)));
                }}
                onRemove={() => {
                  setDirty(true);
                  setBlocks((bs) => bs.filter((_, j) => j !== i));
                }}
              />
            );
          })}
        </div>

        <div className="mt-3 flex gap-2">
          <select className="input" value={adding} onChange={(e) => setAdding(e.target.value)} aria-label="Exercise to add">
            <option value="">Add an exercise…</option>
            {unused.map((e) => (
              <option key={e.id} value={e.id}>{e.name}</option>
            ))}
          </select>
          <button
            type="button"
            className="btn btn-secondary shrink-0"
            disabled={!adding}
            data-ui="train.log.add-exercise-btn"
            onClick={() => {
              setDirty(true);
              setBlocks((bs) => [...bs, { exerciseId: adding, sets: [{ weight: "", reps: "", rir: "" }] }]);
              setAdding("");
            }}
          >
            <Plus size={16} aria-hidden /> Add
          </button>
        </div>

        <div className="field mt-4">
          <label className="field-label" htmlFor="wk-notes">Notes</label>
          <textarea id="wk-notes" className="input min-h-20 py-2" value={f.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Optional" />
        </div>
        <p className="field-hint mt-2">RIR = reps in reserve (how many more you could have done). Optional.</p>
        {errors.form ? <p className="field-error mt-3" role="alert">{errors.form}</p> : null}

        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={() => (dirty ? setConfirmCancel(true) : close())} data-ui="train.log.cancel-btn">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" data-ui="train.log.save-btn">
            Save workout
          </button>
        </div>
      </form>
      <ConfirmDialog
        open={confirmCancel}
        onOpenChange={setConfirmCancel}
        title="Discard this workout?"
        body="The sets you entered will not be saved."
        confirmLabel="Discard"
        danger
        onConfirm={close}
        dataUi="train.log.cancel-confirm"
      />
    </Tile>
  );
}

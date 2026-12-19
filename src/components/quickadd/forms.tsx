"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Field, SelectField } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { newId, useStore } from "@/lib/store";
import { MEAL_TYPES, type MealType, type MeasureMethod } from "@/lib/types";
import { formatLb, formatSteps } from "@/lib/units";
import { latestWeight } from "@/lib/trend";
import { templateForDate } from "@/lib/volume";
import { date as vDate, num, text, toNum } from "./validate";

type Errors = Record<string, string | null>;
const hasErrors = (e: Errors) => Object.values(e).some(Boolean);

function FormFooter({ onCancel, dataUi }: { onCancel: () => void; dataUi: string }) {
  return (
    <div className="mt-6 flex justify-end gap-2">
      <button type="button" className="btn btn-secondary" onClick={onCancel} data-ui="quickadd.cancel-btn">
        Cancel
      </button>
      <button type="submit" className="btn btn-primary" data-ui="quickadd.save-btn" data-form={dataUi}>
        Save
      </button>
    </div>
  );
}

export function useDemoSuffix() {
  const { isDemo } = useStore();
  return isDemo ? " Demo mode: kept until you reload." : "";
}

export function MealForm({ onDone }: { onDone: () => void }) {
  const { today, data, saveMeal, saveFood } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [f, setF] = useState({ name: "", mealType: "snacks" as MealType, kcal: "", p: "", c: "", fat: "", date: today, favorite: false });
  const [errors, setErrors] = useState<Errors>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  const recent = useMemo(() => data.savedFoods.slice(0, 6), [data.savedFoods]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs: Errors = {
      name: text(f.name, "a name"),
      kcal: num(f.kcal, { label: "calories", min: 0, max: 5000, integer: true }),
      p: num(f.p, { label: "protein", min: 0, max: 500 }),
      c: num(f.c, { label: "carbs", min: 0, max: 800 }),
      fat: num(f.fat, { label: "fat", min: 0, max: 400 }),
      date: vDate(f.date),
    };
    setErrors(errs);
    if (hasErrors(errs)) return;
    const macros = { kcal: Number(f.kcal), proteinG: Number(f.p), carbsG: Number(f.c), fatG: Number(f.fat) };
    saveMeal({ id: newId("meal"), date: f.date, mealType: f.mealType, name: f.name.trim(), ...macros });
    if (f.favorite) saveFood({ id: newId("food"), name: f.name.trim(), ...macros });
    toast(`Meal saved: ${f.name.trim()}, ${macros.kcal} kcal.${suffix}`);
    onDone();
  }

  return (
    <form data-ui="quickadd.meal-form" onSubmit={submit} noValidate>
      {recent.length > 0 && (
        <div className="mb-4">
          <p className="field-label mb-2">Favorites</p>
          <div className="flex flex-wrap gap-2">
            {recent.map((r) => (
              <button
                key={r.id}
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setF((x) => ({ ...x, name: r.name, kcal: String(r.kcal), p: String(r.proteinG), c: String(r.carbsG), fat: String(r.fatG) }))}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Field id="qa-meal-name" label="What did you eat?" value={f.name} onChange={set("name")} error={errors.name} autoComplete="off" />
        </div>
        <SelectField id="qa-meal-type" label="Meal" value={f.mealType} onChange={set("mealType")}>
          {MEAL_TYPES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </SelectField>
        <Field id="qa-meal-date" label="Date" type="date" value={f.date} onChange={set("date")} error={errors.date} />
        <Field id="qa-meal-kcal" label="Calories" inputMode="numeric" suffix="kcal" value={f.kcal} onChange={set("kcal")} error={errors.kcal} />
        <Field id="qa-meal-p" label="Protein" inputMode="decimal" suffix="g" value={f.p} onChange={set("p")} error={errors.p} />
        <Field id="qa-meal-c" label="Carbs" inputMode="decimal" suffix="g" value={f.c} onChange={set("c")} error={errors.c} />
        <Field id="qa-meal-f" label="Fat" inputMode="decimal" suffix="g" value={f.fat} onChange={set("fat")} error={errors.fat} />
      </div>
      <label className="mt-4 flex min-h-[var(--tap)] items-center gap-3 text-[length:var(--text-sm)] text-ink-2">
        <input type="checkbox" className="size-5 accent-[var(--accent)]" checked={f.favorite} onChange={(e) => setF((x) => ({ ...x, favorite: e.target.checked }))} />
        Save as favorite
      </label>
      <FormFooter onCancel={onDone} dataUi="meal" />
    </form>
  );
}

export function WeightForm({ onDone }: { onDone: () => void }) {
  const { today, data, upsertWeight } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const last = latestWeight(data.weights, today);
  const [lb, setLb] = useState(last ? String(last.lb) : "");
  const [d, setD] = useState(today);
  const [errors, setErrors] = useState<Errors>({});
  function submit(e: FormEvent) {
    e.preventDefault();
    const errs = { lb: num(lb, { label: "your weight", min: 80, max: 500 }), date: vDate(d) };
    setErrors(errs);
    if (hasErrors(errs)) return;
    upsertWeight({ date: d, lb: Math.round(Number(lb) * 10) / 10 });
    toast(`Weight saved: ${formatLb(Number(lb))}.${suffix}`);
    onDone();
  }
  return (
    <form data-ui="quickadd.weight-form" onSubmit={submit} noValidate>
      <div className="grid grid-cols-2 gap-3">
        <Field id="qa-weight-lb" label="Weight" inputMode="decimal" suffix="lb" value={lb} onChange={(e) => setLb(e.target.value)} error={errors.lb} hint={last ? `Last: ${formatLb(last.lb)}` : "From your smart scale"} />
        <Field id="qa-weight-date" label="Date" type="date" value={d} onChange={(e) => setD(e.target.value)} error={errors.date} />
      </div>
      <FormFooter onCancel={onDone} dataUi="weight" />
    </form>
  );
}

export function MeasureForm({ onDone }: { onDone: () => void }) {
  const { today, addMeasurement } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [f, setF] = useState({ waist: "", bf: "", method: "tape" as MeasureMethod, date: today });
  const [errors, setErrors] = useState<Errors>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  function submit(e: FormEvent) {
    e.preventDefault();
    const errs: Errors = {
      waist: num(f.waist, { label: "waist", min: 20, max: 70, required: false }),
      bf: num(f.bf, { label: "body fat", min: 3, max: 60, required: false }),
      date: vDate(f.date),
    };
    if (!errs.waist && !errs.bf && f.waist.trim() === "" && f.bf.trim() === "") errs.waist = "Enter a waist or body-fat number.";
    setErrors(errs);
    if (hasErrors(errs)) return;
    addMeasurement({ id: newId("ms"), date: f.date, waistIn: toNum(f.waist), bfPct: toNum(f.bf), method: f.method });
    toast(`Measurement saved.${suffix}`);
    onDone();
  }
  return (
    <form data-ui="quickadd.measure-form" onSubmit={submit} noValidate>
      <div className="grid grid-cols-2 gap-3">
        <Field id="qa-ms-waist" label="Waist at navel" inputMode="decimal" suffix="in" value={f.waist} onChange={set("waist")} error={errors.waist} />
        <Field id="qa-ms-bf" label="Body fat" inputMode="decimal" suffix="%" value={f.bf} onChange={set("bf")} error={errors.bf} />
        <SelectField id="qa-ms-method" label="Measured with" value={f.method} onChange={set("method")}>
          <option value="tape">Tape</option>
          <option value="smart scale">Smart scale</option>
          <option value="other">Other</option>
        </SelectField>
        <Field id="qa-ms-date" label="Date" type="date" value={f.date} onChange={set("date")} error={errors.date} />
      </div>
      <p className="field-hint mt-3">Always measure the same way so the trend is comparable.</p>
      <FormFooter onCancel={onDone} dataUi="measure" />
    </form>
  );
}

export function StepsForm({ onDone }: { onDone: () => void }) {
  const { today, data, upsertSteps } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const existing = data.steps.find((s) => s.date === today);
  const [steps, setSteps] = useState(existing ? String(existing.steps) : "");
  const [d, setD] = useState(today);
  const [errors, setErrors] = useState<Errors>({});
  function submit(e: FormEvent) {
    e.preventDefault();
    const errs = { steps: num(steps, { label: "steps", min: 0, max: 100000, integer: true }), date: vDate(d) };
    setErrors(errs);
    if (hasErrors(errs)) return;
    upsertSteps({ date: d, steps: Number(steps) });
    toast(`Steps saved: ${formatSteps(Number(steps))}.${suffix}`);
    onDone();
  }
  return (
    <form data-ui="quickadd.steps-form" onSubmit={submit} noValidate>
      <div className="grid grid-cols-2 gap-3">
        <Field id="qa-steps" label="Steps" inputMode="numeric" value={steps} onChange={(e) => setSteps(e.target.value)} error={errors.steps} hint="Total for the day; saving again replaces it." />
        <Field id="qa-steps-date" label="Date" type="date" value={d} onChange={(e) => setD(e.target.value)} error={errors.date} />
      </div>
      <FormFooter onCancel={onDone} dataUi="steps" />
    </form>
  );
}

export function WhoopForm({ onDone }: { onDone: () => void }) {
  const { today, data, upsertRecovery } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const ex = data.recovery.find((r) => r.date === today);
  const s = (v: number | null | undefined) => (v == null ? "" : String(v));
  const [f, setF] = useState({
    pct: s(ex?.recoveryPct), hrv: s(ex?.hrvMs), rhr: s(ex?.rhrBpm),
    sleepH: ex?.sleepMinutes != null ? String(Math.floor(ex.sleepMinutes / 60)) : "",
    sleepM: ex?.sleepMinutes != null ? String(ex.sleepMinutes % 60) : "",
    strain: s(ex?.strain), date: today,
  });
  const [errors, setErrors] = useState<Errors>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  function submit(e: FormEvent) {
    e.preventDefault();
    const errs: Errors = {
      pct: num(f.pct, { label: "recovery", min: 0, max: 100, integer: true }),
      hrv: num(f.hrv, { label: "HRV", min: 5, max: 300, integer: true, required: false }),
      rhr: num(f.rhr, { label: "resting heart rate", min: 25, max: 150, integer: true, required: false }),
      sleepH: num(f.sleepH, { label: "sleep hours", min: 0, max: 16, integer: true, required: false }),
      sleepM: num(f.sleepM, { label: "sleep minutes", min: 0, max: 59, integer: true, required: false }),
      strain: num(f.strain, { label: "strain", min: 0, max: 21, required: false }),
      date: vDate(f.date),
    };
    setErrors(errs);
    if (hasErrors(errs)) return;
    const sleep = f.sleepH === "" && f.sleepM === "" ? null : Number(f.sleepH || 0) * 60 + Number(f.sleepM || 0);
    upsertRecovery({ date: f.date, recoveryPct: Number(f.pct), hrvMs: toNum(f.hrv), rhrBpm: toNum(f.rhr), sleepMinutes: sleep, strain: toNum(f.strain) });
    toast(`Whoop numbers saved: recovery ${f.pct}%.${suffix}`);
    onDone();
  }
  return (
    <form data-ui="quickadd.whoop-form" onSubmit={submit} noValidate>
      <p className="field-hint mb-3">Copy these from the Whoop app. Only recovery is required.</p>
      <div className="grid grid-cols-2 gap-3">
        <Field id="qa-wh-pct" label="Recovery" inputMode="numeric" suffix="%" value={f.pct} onChange={set("pct")} error={errors.pct} />
        <Field id="qa-wh-hrv" label="HRV" inputMode="numeric" suffix="ms" value={f.hrv} onChange={set("hrv")} error={errors.hrv} />
        <Field id="qa-wh-rhr" label="Resting HR" inputMode="numeric" suffix="bpm" value={f.rhr} onChange={set("rhr")} error={errors.rhr} />
        <Field id="qa-wh-strain" label="Strain" inputMode="decimal" value={f.strain} onChange={set("strain")} error={errors.strain} />
        <Field id="qa-wh-sleep-h" label="Sleep hours" inputMode="numeric" suffix="h" value={f.sleepH} onChange={set("sleepH")} error={errors.sleepH} />
        <Field id="qa-wh-sleep-m" label="Sleep minutes" inputMode="numeric" suffix="m" value={f.sleepM} onChange={set("sleepM")} error={errors.sleepM} />
        <div className="col-span-2">
          <Field id="qa-wh-date" label="Date (the day you woke up)" type="date" value={f.date} onChange={set("date")} error={errors.date} />
        </div>
      </div>
      <FormFooter onCancel={onDone} dataUi="whoop" />
    </form>
  );
}

export function WorkoutPickForm({ onDone }: { onDone: () => void }) {
  const { today, data } = useStore();
  const router = useRouter();
  const planned = templateForDate(data.templates, today);
  const [tpl, setTpl] = useState(planned?.id ?? data.templates[0]?.id ?? "");
  const [d, setD] = useState(today);
  function submit(e: FormEvent) {
    e.preventDefault();
    onDone();
    router.push(`/train?tab=log&new=1&template=${encodeURIComponent(tpl)}&date=${d}`);
  }
  return (
    <form data-ui="quickadd.workout-form" onSubmit={submit} noValidate>
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="qa-wk-template" label="Workout" value={tpl} onChange={(e) => setTpl(e.target.value)}>
          {data.templates.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
          <option value="1rm">1RM test</option>
        </SelectField>
        <Field id="qa-wk-date" label="Date" type="date" value={d} onChange={(e) => setD(e.target.value)} />
      </div>
      <p className="field-hint mt-3">Next you enter the sets you did. Each exercise starts with last time&apos;s numbers.</p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onDone} data-ui="quickadd.cancel-btn">
          Cancel
        </button>
        <button type="submit" className="btn btn-primary" data-ui="quickadd.save-btn" data-form="workout">
          Continue
        </button>
      </div>
    </form>
  );
}

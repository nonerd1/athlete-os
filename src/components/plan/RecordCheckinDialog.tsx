"use client";

import { useState, type FormEvent } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Field } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { num, toNum } from "@/components/quickadd/validate";
import { useStore } from "@/lib/store";
import { latestWeight } from "@/lib/trend";
import type { CheckinTarget } from "@/lib/plan-model";

export function RecordCheckinDialog({ open, onOpenChange, target }: { open: boolean; onOpenChange: (o: boolean) => void; target: CheckinTarget }) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange} title={`Record the ${target.label} check-in`} description="Starts with your latest entries. Change anything you re-measured today." dataUi="plan.year.checkin-dialog">
      {open ? <Body target={target} onDone={() => onOpenChange(false)} /> : null}
    </Sheet>
  );
}

function Body({ target, onDone }: { target: CheckinTarget; onDone: () => void }) {
  const { data, today, recordCheckin } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const lastBf = [...data.measurements].reverse().find((m) => m.bfPct != null)?.bfPct;
  const lastWaist = [...data.measurements].reverse().find((m) => m.waistIn != null)?.waistIn;
  const [f, setF] = useState({
    weight: String(latestWeight(data.weights, today)?.lb ?? ""),
    bf: lastBf != null ? String(lastBf) : "",
    waist: lastWaist != null ? String(lastWaist) : "",
  });
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs = {
      weight: num(f.weight, { label: "weight", min: 80, max: 400 }),
      bf: num(f.bf, { label: "body fat", min: 3, max: 60, required: false }),
      waist: num(f.waist, { label: "waist", min: 20, max: 70, required: false }),
    };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    recordCheckin(target.id, { weightLb: toNum(f.weight), bfPct: toNum(f.bf), waistIn: toNum(f.waist) });
    toast(`${target.label} check-in recorded.${suffix}`);
    onDone();
  }

  return (
    <form onSubmit={submit} noValidate data-ui="plan.year.checkin-dialog.form">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Field id="ci-weight" label="Weight" suffix="lb" inputMode="decimal" value={f.weight} onChange={set("weight")} error={errors.weight} />
        <Field id="ci-bf" label="Body fat" suffix="%" inputMode="decimal" value={f.bf} onChange={set("bf")} error={errors.bf} hint="Optional" />
        <Field id="ci-waist" label="Waist" suffix="in" inputMode="decimal" value={f.waist} onChange={set("waist")} error={errors.waist} hint="Optional" />
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary" data-ui="plan.year.checkin-dialog.save-btn">Record</button>
      </div>
    </form>
  );
}

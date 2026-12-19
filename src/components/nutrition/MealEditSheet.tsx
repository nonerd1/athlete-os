"use client";

import { useState, type FormEvent } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { Field, SelectField } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { date as vDate, num, text } from "@/components/quickadd/validate";
import { useStore } from "@/lib/store";
import { MEAL_TYPES, type Meal, type MealType } from "@/lib/types";

export function MealEditSheet({ meal, onClose }: { meal: Meal | null; onClose: () => void }) {
  return (
    <Sheet open={meal != null} onOpenChange={(o) => !o && onClose()} title="Edit entry" dataUi="nutrition.meal-edit">
      {meal ? <EditForm key={meal.id} meal={meal} onDone={onClose} /> : null}
    </Sheet>
  );
}

function EditForm({ meal, onDone }: { meal: Meal; onDone: () => void }) {
  const { saveMeal } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [f, setF] = useState({ name: meal.name, mealType: meal.mealType, kcal: String(meal.kcal), p: String(meal.proteinG), c: String(meal.carbsG), fat: String(meal.fatG), date: meal.date });
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs = {
      name: text(f.name, "a name"),
      kcal: num(f.kcal, { label: "calories", min: 0, max: 5000, integer: true }),
      p: num(f.p, { label: "protein", min: 0, max: 500 }),
      c: num(f.c, { label: "carbs", min: 0, max: 800 }),
      fat: num(f.fat, { label: "fat", min: 0, max: 400 }),
      date: vDate(f.date),
    };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    saveMeal({ ...meal, name: f.name.trim(), mealType: f.mealType as MealType, kcal: Number(f.kcal), proteinG: Number(f.p), carbsG: Number(f.c), fatG: Number(f.fat), date: f.date });
    toast(`Saved ${f.name.trim()}.${suffix}`);
    onDone();
  }

  return (
    <form onSubmit={submit} noValidate data-ui="nutrition.meal-edit.form">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Field id="me-name" label="Name" value={f.name} onChange={set("name")} error={errors.name} />
        </div>
        <SelectField id="me-type" label="Meal" value={f.mealType} onChange={set("mealType")}>
          {MEAL_TYPES.map((m) => (
            <option key={m.id} value={m.id}>{m.label}</option>
          ))}
        </SelectField>
        <Field id="me-date" label="Date" type="date" value={f.date} onChange={set("date")} error={errors.date} />
        <Field id="me-kcal" label="Calories" suffix="kcal" inputMode="numeric" value={f.kcal} onChange={set("kcal")} error={errors.kcal} />
        <Field id="me-p" label="Protein" suffix="g" inputMode="decimal" value={f.p} onChange={set("p")} error={errors.p} />
        <Field id="me-c" label="Carbs" suffix="g" inputMode="decimal" value={f.c} onChange={set("c")} error={errors.c} />
        <Field id="me-f" label="Fat" suffix="g" inputMode="decimal" value={f.fat} onChange={set("fat")} error={errors.fat} />
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onDone}>Cancel</button>
        <button type="submit" className="btn btn-primary" data-ui="nutrition.meal-edit.save-btn">Save</button>
      </div>
    </form>
  );
}

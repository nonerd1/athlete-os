"use client";

import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { num } from "@/components/quickadd/validate";
import { useStore } from "@/lib/store";
import { carbsTarget } from "@/lib/nutrition";
import type { Targets } from "@/lib/types";

/** Shared by the Nutrition targets dialog and Settings → Targets. */
export function useTargetsForm(initial: Targets) {
  const { settings, updateSettings } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [f, setF] = useState({ kcal: String(initial.kcal), protein: String(initial.proteinG), fat: String(initial.fatFloorG) });
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const preview = carbsTarget({ ...initial, kcal: Number(f.kcal) || 0, proteinG: Number(f.protein) || 0, fatFloorG: Number(f.fat) || 0 });

  function save(): boolean {
    const errs = {
      kcal: num(f.kcal, { label: "calories", min: 1200, max: 5000, integer: true }),
      protein: num(f.protein, { label: "protein", min: 50, max: 400, integer: true }),
      fat: num(f.fat, { label: "the fat floor", min: 20, max: 200, integer: true }),
    };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return false;
    const kcal = Number(f.kcal);
    updateSettings({
      targets: {
        kcal,
        proteinG: Number(f.protein),
        fatFloorG: Number(f.fat),
        kcalIsPlaceholder: settings.targets.kcalIsPlaceholder && kcal === settings.targets.kcal,
      },
    });
    toast(`Targets saved.${suffix}`);
    return true;
  }
  return { f, setF, errors, preview, save };
}

export function TargetsFields({ form, idPrefix }: { form: ReturnType<typeof useTargetsForm>; idPrefix: string }) {
  const { f, setF, errors, preview } = form;
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Field id={`${idPrefix}-kcal`} label="Calories" suffix="kcal" inputMode="numeric" value={f.kcal} onChange={set("kcal")} error={errors.kcal} />
      <Field id={`${idPrefix}-protein`} label="Protein" suffix="g" inputMode="numeric" value={f.protein} onChange={set("protein")} error={errors.protein} />
      <Field id={`${idPrefix}-fat`} label="Fat floor" suffix="g" inputMode="numeric" value={f.fat} onChange={set("fat")} error={errors.fat} />
      <p className="field-hint sm:col-span-3" aria-live="polite">Carbs: {preview} g</p>
    </div>
  );
}

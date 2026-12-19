"use client";

import { useState } from "react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { Field } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { num } from "@/components/quickadd/validate";
import { useStore } from "@/lib/store";
import { CHECKIN_TARGETS } from "@/lib/plan-model";

export function GoalsSettings() {
  const { settings, updateSettings } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [f, setF] = useState({
    waist: settings.waistGoalIn != null ? String(settings.waistGoalIn) : "",
    steps: String(settings.stepsGoal),
    sleepH: String(Math.floor(settings.sleepGoalMin / 60)),
    sleepM: String(settings.sleepGoalMin % 60),
  });
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));

  return (
    <Tile data-ui="settings.goals-section" aria-labelledby="goals-title">
      <TileHeader id="goals-title" title="Goals" />
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const errs = {
            waist: num(f.waist, { label: "waist goal", min: 20, max: 60, required: false }),
            steps: num(f.steps, { label: "steps goal", min: 1000, max: 40000, integer: true }),
            sleepH: num(f.sleepH, { label: "sleep hours", min: 4, max: 12, integer: true }),
            sleepM: num(f.sleepM, { label: "sleep minutes", min: 0, max: 59, integer: true }),
          };
          setErrors(errs);
          if (Object.values(errs).some(Boolean)) return;
          updateSettings({ waistGoalIn: f.waist.trim() === "" ? null : Number(f.waist), stepsGoal: Number(f.steps), sleepGoalMin: Number(f.sleepH) * 60 + Number(f.sleepM) });
          toast(`Goals saved.${suffix}`);
        }}
      >
        <div className="grid grid-cols-2 gap-3">
          <Field id="g-waist" label="Waist goal" suffix="in" inputMode="decimal" value={f.waist} onChange={set("waist")} error={errors.waist} hint="Set after your first measurement" />
          <Field id="g-steps" label="Steps goal" inputMode="numeric" value={f.steps} onChange={set("steps")} error={errors.steps} hint="Placeholder; pick your own" />
          <Field id="g-sleep-h" label="Sleep goal" suffix="h" inputMode="numeric" value={f.sleepH} onChange={set("sleepH")} error={errors.sleepH} />
          <Field id="g-sleep-m" label="and" suffix="min" inputMode="numeric" value={f.sleepM} onChange={set("sleepM")} error={errors.sleepM} />
        </div>
        <button type="submit" className="btn btn-secondary mt-4" data-ui="settings.goals-save-btn">Save goals</button>
      </form>
      <h3 className="t-sub mt-6">Check-in targets</h3>
      <table className="mt-2 w-full text-[length:var(--text-sm)]">
        <tbody>
          {CHECKIN_TARGETS.map((t) => (
            <tr key={t.id} className="border-t border-line">
              <th scope="row" className="py-2 text-left font-normal text-ink-2">{t.label}</th>
              <td className="py-2 text-ink">{t.weightRange}</td>
              <td className="py-2 text-right text-ink">{t.bfRange} body fat</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="field-hint mt-2">From your plan. They are redrawn at each check-in; editing them here comes with the database in Phase 1.</p>
    </Tile>
  );
}

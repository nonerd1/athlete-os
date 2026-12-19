"use client";

import { useMemo, useState } from "react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { useStore } from "@/lib/store";
import { calibrate } from "@/lib/calibration";
import { formatDelta, formatInt } from "@/lib/units";

export function CalibrationCard({ className }: { className?: string }) {
  const { data, settings, today, updateSettings } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [confirm, setConfirm] = useState(false);
  const c = useMemo(() => calibrate(data.meals, data.nutritionDays, data.weights, today), [data, today]);
  const applied = c.ready && settings.targets.kcal === c.suggestedTarget && !settings.targets.kcalIsPlaceholder;

  return (
    <Tile data-ui="nutrition.calibration-card" aria-labelledby="calib-title" className={className}>
      <TileHeader id="calib-title" title="Maintenance estimate" meta={<span className="pill">Estimate</span>} />
      {c.ready ? (
        <>
          <p className="t-stat tabular-nums">
            {formatInt(c.maintenance)}
            <span className="ml-1 text-[length:var(--text-base)] font-normal text-ink-2">kcal/day</span>
          </p>
          <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">
            From {c.fullDays} fully logged days: average {formatInt(c.avgIntake)} kcal, trend weight {formatDelta(c.trendChangeLb)} lb over {c.spanDays} days.
          </p>
          <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-line pt-3">
            <span className="text-ink-2">Suggested target (−250)</span>
            <span className="font-semibold tabular-nums text-ink">{formatInt(c.suggestedTarget)} kcal</span>
          </div>
          <button type="button" className="btn btn-primary mt-4" disabled={applied} onClick={() => setConfirm(true)} data-ui="nutrition.calibration-apply-btn">
            {applied ? "Applied" : "Apply to targets"}
          </button>
        </>
      ) : (
        <>
          <p className="t-sub">Needs {c.needed} fully logged days</p>
          <p className="mt-1 text-[length:var(--text-sm)] text-ink-2">{c.fullDays} of {c.needed} so far in the last 4 weeks, plus regular weigh-ins.</p>
          <div className="mt-3 h-2 overflow-hidden rounded-[4px] bg-[var(--ring-track)]" role="meter" aria-label="Fully logged days" aria-valuemin={0} aria-valuemax={c.needed} aria-valuenow={c.fullDays}>
            <div className="h-full rounded-[4px] bg-[var(--chart-1)]" style={{ width: `${Math.min(1, c.fullDays / c.needed) * 100}%` }} />
          </div>
          <button type="button" className="btn btn-secondary mt-4" disabled data-ui="nutrition.calibration-apply-btn">
            Apply to targets
          </button>
        </>
      )}
      <p className="field-hint mt-3">Average intake minus the calories the trend-weight change accounts for (3,500 kcal per lb). An estimate, not a measurement.</p>
      {c.ready ? (
        <ConfirmDialog
          open={confirm}
          onOpenChange={setConfirm}
          title={`Set calories to ${formatInt(c.suggestedTarget)} kcal?`}
          body={`Your calorie target changes from ${formatInt(settings.targets.kcal)} to ${formatInt(c.suggestedTarget)} kcal. Protein and the fat floor stay the same.`}
          confirmLabel="Apply"
          onConfirm={() => {
            updateSettings({ targets: { ...settings.targets, kcal: c.suggestedTarget, kcalIsPlaceholder: false } });
            toast(`Calorie target set to ${formatInt(c.suggestedTarget)} kcal.${suffix}`);
          }}
          dataUi="nutrition.calibration-confirm"
        />
      ) : null}
    </Tile>
  );
}

"use client";

import { useState } from "react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { Field } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { useDemoSuffix } from "@/components/quickadd/forms";
import { useStore } from "@/lib/store";
import { addDays, formatWithWeekday, weekdayIndex } from "@/lib/dates";

/** Week 1 starts on the first Monday on or after the start date. */
export const firstMonday = (d: string) => addDays(d, (7 - weekdayIndex(d)) % 7);

export function PlanSettings() {
  const { settings, updateSettings } = useStore();
  const toast = useToast();
  const suffix = useDemoSuffix();
  const [start, setStart] = useState(settings.planStart);
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(start);
  return (
    <Tile data-ui="settings.plan-section" aria-labelledby="plan-title">
      <TileHeader id="plan-title" title="Plan dates" />
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (!valid) return;
          updateSettings({ planStart: start, weekOneStart: firstMonday(start) });
          toast(`Plan starts ${formatWithWeekday(start)}; week 1 starts ${formatWithWeekday(firstMonday(start))}.${suffix}`);
        }}
      >
        <Field
          id="settings-start"
          data-ui="settings.start-date-input"
          label="Plan start"
          type="date"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          error={valid ? null : "Pick a date."}
          hint={valid ? `Week 1 starts ${formatWithWeekday(firstMonday(start))}. Days before that are kickoff days.` : undefined}
        />
        <button type="submit" className="btn btn-secondary mt-4" disabled={start === settings.planStart || !valid} data-ui="settings.start-date-save-btn">
          Save start date
        </button>
      </form>
    </Tile>
  );
}

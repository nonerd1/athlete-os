"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { useStore } from "@/lib/store";
import { daysOfWeek, formatShort, WEEKDAY_KEYS, WEEKDAY_SHORT } from "@/lib/dates";
import { templateForDate } from "@/lib/volume";
import { DayCard } from "./DayCard";
import { TemplateEditor } from "./TemplateEditor";

export function WeekGrid() {
  const { data, today } = useStore();
  const [editing, setEditing] = useState(false);
  const days = daysOfWeek(today);
  return (
    <section data-ui="train.week" aria-labelledby="train-week-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="train-week-title" className="t-sub">
          {formatShort(days[0])} – {formatShort(days[6])}
        </h2>
        <button type="button" className="btn btn-secondary" onClick={() => setEditing(true)} data-ui="train.week.edit-template-btn">
          <Pencil size={16} aria-hidden /> Edit template
        </button>
      </div>
      <ol data-ui="train.week.grid" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {days.map((d, i) => (
          <DayCard
            key={d}
            date={d}
            dayKey={WEEKDAY_KEYS[i]}
            dayLabel={WEEKDAY_SHORT[i]}
            template={templateForDate(data.templates, d)}
            workout={data.workouts.find((w) => w.date === d && w.kind === "session") ?? null}
            test={data.workouts.find((w) => w.date === d && w.kind === "1rm_test") ?? null}
            today={today}
          />
        ))}
      </ol>
      <TemplateEditor open={editing} onOpenChange={setEditing} />
    </section>
  );
}

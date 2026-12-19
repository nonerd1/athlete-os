"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, formatWithWeekday, type ISODate } from "@/lib/dates";

export function DateNav({ date, today, onChange }: { date: ISODate; today: ISODate; onChange: (d: ISODate) => void }) {
  const isToday = date === today;
  return (
    <nav data-ui="nutrition.date-nav" aria-label="Choose a day" className="flex items-center gap-1">
      <button type="button" className="btn btn-ghost btn-icon" onClick={() => onChange(addDays(date, -1))} aria-label="Previous day" data-ui="nutrition.date-nav.prev-btn">
        <ChevronLeft size={20} aria-hidden />
      </button>
      <p className="min-w-[8.5rem] text-center font-semibold tabular-nums text-ink" aria-live="polite">
        {isToday ? "Today" : formatWithWeekday(date)}
      </p>
      <button type="button" className="btn btn-ghost btn-icon" onClick={() => onChange(addDays(date, 1))} disabled={isToday} aria-label="Next day" data-ui="nutrition.date-nav.next-btn">
        <ChevronRight size={20} aria-hidden />
      </button>
      {!isToday ? (
        <button type="button" className="btn btn-secondary btn-sm ml-1" onClick={() => onChange(today)} data-ui="nutrition.date-nav.today-btn">
          Today
        </button>
      ) : null}
    </nav>
  );
}

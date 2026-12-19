"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Headline } from "@/components/ui/Headline";
import { PageTabs } from "@/components/ui/PageTabs";
import { useStore } from "@/lib/store";
import { planWeek } from "@/lib/dates";
import { trainHeadline } from "@/lib/headline";
import { templateForDate, weekVolume } from "@/lib/volume";
import { WeekGrid } from "./WeekGrid";
import { WorkoutLog } from "./WorkoutLog";

const TABS = [
  { id: "week" as const, label: "This Week" },
  { id: "log" as const, label: "Log" },
];

export function TrainPage() {
  const { data, settings, today } = useStore();
  const headline = useMemo(() => {
    const v = weekVolume(data.templates, data.workouts, today);
    const t = templateForDate(data.templates, today);
    return trainHeadline({
      week: planWeek(today, settings.weekOneStart, settings.planStart),
      sessionsDone: v.sessionsDone,
      sessionsPlanned: v.sessionsPlanned,
      setsDone: v.done,
      setsPlannedWeek: v.plannedWeek,
      todayName: t?.name ?? null,
      todayLogged: data.workouts.some((w) => w.date === today && w.kind === "session"),
    });
  }, [data, settings, today]);

  return (
    <div className="flex flex-col gap-6">
      <Headline
        data={headline}
        dataUi="train.week.headline"
        actions={
          <Link href="/train?tab=log&new=1" className="btn btn-primary" data-ui="train.log.new-btn">
            Log a workout
          </Link>
        }
      />
      <PageTabs tabs={TABS} dataUi="train.tabs" label="Train sections">
        {(tab) => (tab === "week" ? <WeekGrid /> : <WorkoutLog />)}
      </PageTabs>
    </div>
  );
}

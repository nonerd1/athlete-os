"use client";

import { useMemo } from "react";
import { Headline } from "@/components/ui/Headline";
import { PageTabs } from "@/components/ui/PageTabs";
import { useStore } from "@/lib/store";
import { planWeek, TOTAL_PLAN_WEEKS } from "@/lib/dates";
import { planHeadline } from "@/lib/headline";
import { currentPhase, daysUntil } from "@/lib/plan-model";
import { paceStatus, weeklyRate } from "@/lib/trend";
import { YearTab } from "./YearTab";
import { ProgressTab } from "./ProgressTab";

const TABS = [
  { id: "year" as const, label: "Year" },
  { id: "progress" as const, label: "Progress" },
];

export function PlanPage() {
  const { data, settings, today } = useStore();
  const headline = useMemo(() => {
    const rate = weeklyRate(data.weights, today);
    return planHeadline({
      week: planWeek(today, settings.weekOneStart, settings.planStart),
      totalWeeks: TOTAL_PLAN_WEEKS,
      pace: rate == null ? null : paceStatus(rate),
      phaseName: currentPhase(today)?.name ?? null,
      daysToDeadline: daysUntil(today),
    });
  }, [data.weights, settings, today]);
  return (
    <div className="flex flex-col gap-6">
      <Headline data={headline} dataUi="plan.year.headline" />
      <PageTabs tabs={TABS} dataUi="plan.tabs" label="Plan sections">
        {(tab) => (tab === "year" ? <YearTab /> : <ProgressTab />)}
      </PageTabs>
    </div>
  );
}

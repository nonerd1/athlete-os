"use client";

import { ChartCard } from "@/components/charts/ChartCard";
import { useStore } from "@/lib/store";
import { BEACH_DEADLINE, PLAN_END, PLAN_START } from "@/lib/dates";
import { CHECKIN_TARGETS, glidePath, PHASES } from "@/lib/plan-model";
import { trendWeight } from "@/lib/trend";
import { formatDelta, formatLb } from "@/lib/units";
import { YearTimeline } from "./YearTimeline";
import { PhaseCard } from "./PhaseCard";
import { CheckinCard } from "./CheckinCard";
import { glideSeries, weightSeries } from "./series";

export function YearTab() {
  const { data, settings, today } = useStore();
  const trend = trendWeight(data.weights, today);
  const plan = glidePath(today);
  const w = weightSeries(data, today);
  return (
    <div data-ui="plan.year" className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <YearTimeline today={today} />
      <h2 className="t-sub col-span-full mt-2">Phases</h2>
      {PHASES.map((p) => (
        <PhaseCard key={p.id} phase={p} today={today} />
      ))}
      <h2 className="t-sub col-span-full mt-2">Check-ins</h2>
      {CHECKIN_TARGETS.map((t) => (
        <CheckinCard key={t.id} target={t} checkin={data.checkins.find((c) => c.id === t.id)} today={today} waistGoal={settings.waistGoalIn} />
      ))}
      <ChartCard
        className="col-span-full"
        dataUi="plan.year.glidepath-chart"
        title="Glide path"
        summary={
          trend != null && plan != null
            ? `Trend weight ${formatLb(trend)}, plan for today ${formatLb(plan)} (${formatDelta(trend - plan)} lb). The plan path is illustrative and gets redrawn at each check-in.`
            : "Planned weight for the year. Your trend weight appears once you log weigh-ins."
        }
        empty={data.weights.length === 0 ? { title: "No weigh-ins yet", body: "Log your weight each morning. The 7-day trend line is drawn against the plan." } : null}
        chart={{
          from: PLAN_START,
          to: PLAN_END,
          unit: "lb",
          height: 260,
          markers: [{ date: today, label: "Now" }, { date: BEACH_DEADLINE, label: "Jun 30" }],
          series: [
            { id: "plan", label: "Plan (illustrative)", color: "var(--chart-reference)", kind: "dashed", points: glideSeries(PLAN_START, PLAN_END) },
            { id: "trend", label: "Trend weight (7-day)", color: "var(--chart-1)", kind: "line", points: w.trend },
          ],
        }}
      />
    </div>
  );
}

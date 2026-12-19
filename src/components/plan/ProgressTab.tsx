"use client";

import { ChartCard } from "@/components/charts/ChartCard";
import { useQuickAdd } from "@/components/quickadd/QuickAddContext";
import { useStore } from "@/lib/store";
import { addDays, BEACH_DEADLINE, PLAN_START } from "@/lib/dates";
import { latestWeight, trendWeight, weeklyRate } from "@/lib/trend";
import { formatDelta, formatIn, formatLb, formatLiftLb, formatPct } from "@/lib/units";
import { MAIN_LIFTS, type MeasureMethod } from "@/lib/types";
import { BaselineCard } from "./BaselineCard";
import { glideSeries, liftSeries, weightSeries } from "./series";

const METHOD_LABEL: Record<MeasureMethod, string> = { "smart scale": "Smart scale", tape: "Tape", other: "Other" };
const METHOD_COLOR: Record<MeasureMethod, string> = { "smart scale": "var(--chart-1)", tape: "var(--chart-2)", other: "var(--chart-3)" };

export function ProgressTab() {
  const { data, today } = useStore();
  const quick = useQuickAdd();
  // Show the run-up to the June 30 deadline; after that, the whole year so far.
  const to = today > BEACH_DEADLINE ? addDays(today, 14) : BEACH_DEADLINE;
  const w = weightSeries(data, today);
  const trend = trendWeight(data.weights, today);
  const rate = weeklyRate(data.weights, today);
  const last = latestWeight(data.weights, today);
  const waist = data.measurements.filter((m) => m.waistIn != null);
  const bf = data.measurements.filter((m) => m.bfPct != null);
  const methods = [...new Set(bf.map((m) => m.method))];
  const logMeasure = (
    <button type="button" className="btn btn-secondary btn-sm" onClick={() => quick.open("measure")}>
      Log measurement
    </button>
  );

  return (
    <div data-ui="plan.progress" className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ChartCard
        className="lg:col-span-2"
        dataUi="plan.progress.weight-chart"
        title="Weight"
        meta={<button type="button" className="btn btn-secondary btn-sm" onClick={() => quick.open("weight")} data-ui="plan.progress.log-weight-btn">Log weight</button>}
        summary={trend != null ? `Trend ${formatLb(trend)}${rate != null ? `, ${formatDelta(rate)} lb a week` : ""}. Last weigh-in ${last ? formatLb(last.lb) : "—"}. Daily weigh-ins bounce with water; the 7-day trend is the number to watch.` : ""}
        empty={data.weights.length === 0 ? { title: "No weigh-ins yet", body: "Weigh in each morning after the bathroom, before food. The chart shows daily dots, the 7-day trend and the plan line." } : null}
        chart={{
          from: PLAN_START,
          to,
          unit: "lb",
          height: 280,
          markers: [{ date: BEACH_DEADLINE, label: "Jun 30" }],
          series: [
            { id: "daily", label: "Daily weigh-in", color: "var(--chart-1)", kind: "dots", points: w.daily },
            { id: "trend", label: "7-day trend", color: "var(--chart-2)", kind: "line", points: w.trend },
            { id: "plan", label: "Plan (illustrative)", color: "var(--chart-reference)", kind: "dashed", points: glideSeries(PLAN_START, to) },
          ],
        }}
      />
      <ChartCard
        dataUi="plan.progress.waist-chart"
        title="Waist"
        meta={logMeasure}
        summary={waist.length ? `Latest ${formatIn(waist[waist.length - 1].waistIn!)}, ${formatDelta(waist[waist.length - 1].waistIn! - waist[0].waistIn!)} in since ${waist.length > 1 ? "the first measurement" : "start"}.` : ""}
        empty={waist.length === 0 ? { title: "No waist measurements yet", body: "Measure at the navel, relaxed, once a week. It is the best fat-loss check that ignores water weight." } : null}
        chart={{ from: PLAN_START, to: today, unit: "in", series: [{ id: "waist", label: "Waist", color: "var(--chart-1)", kind: "line", points: waist.map((m) => ({ date: m.date, value: m.waistIn })) }], yPad: 0.5 }}
      />
      <ChartCard
        dataUi="plan.progress.bf-chart"
        title="Body fat"
        meta={<span className="pill">Estimate</span>}
        summary={bf.length ? `Latest ${formatPct(bf[bf.length - 1].bfPct!)} (${METHOD_LABEL[bf[bf.length - 1].method]}). Each method gets its own line because they read differently; compare a method with itself.` : ""}
        empty={bf.length === 0 ? { title: "No body-fat readings yet", body: "Smart-scale readings are estimates. Log them under Waist/BF; each method is shown as its own line.", action: logMeasure } : null}
        chart={{
          from: PLAN_START,
          to: today,
          unit: "%",
          yPad: 0.5,
          series: methods.map((m) => ({ id: m.replace(" ", "-"), label: METHOD_LABEL[m], color: METHOD_COLOR[m], kind: "line" as const, points: bf.filter((x) => x.method === m).map((x) => ({ date: x.date, value: x.bfPct })) })),
        }}
      />
      <div data-ui="plan.progress.lift-charts" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
        <h2 className="t-sub col-span-full mt-2">Main lifts</h2>
        {MAIN_LIFTS.map((l) => {
          const s = liftSeries(data, l.id);
          const lastEst = [...s.est].reverse().find((p) => p.value != null)?.value ?? null;
          const test = s.tests[s.tests.length - 1]?.value ?? null;
          return (
            <ChartCard
              key={l.id}
              dataUi={`plan.progress.lift-chart-${l.id}`}
              title={l.label}
              summary={`${test != null ? `Tested ${formatLiftLb(test)}` : "Not tested yet"}${lastEst != null ? ` · estimate now ${formatLiftLb(lastEst)}` : ""}`}
              empty={s.est.length === 0 && s.tests.length === 0 ? { title: "No sets yet", body: "Log sessions with this lift to see the estimated max." } : null}
              chart={{
                from: PLAN_START,
                to: today,
                unit: "lb",
                height: 160,
                yPad: 5,
                series: [
                  { id: "est", label: "Estimated 1RM", color: "var(--chart-1)", kind: "line", points: s.est },
                  { id: "test", label: "1RM test", color: "var(--chart-2)", kind: "dots", points: s.tests },
                ],
              }}
            />
          );
        })}
        <p className="field-hint col-span-full">Estimated 1RM uses the Epley formula on your best set of 12 reps or fewer. Dots are real 1RM tests.</p>
      </div>
      <BaselineCard className="lg:col-span-2" />
    </div>
  );
}

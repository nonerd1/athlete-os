"use client";

import { CartesianGrid, ComposedChart, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { addDays, diffDays, formatShort, formatWithWeekday, type ISODate } from "@/lib/dates";
import { formatOne } from "@/lib/units";

export interface TimeSeries {
  id: string;
  label: string;
  /** CSS color from tokens, e.g. "var(--chart-1)". */
  color: string;
  /** line: 2 px line · dots: markers only · dashed: 1.5 px dashed reference/plan line */
  kind: "line" | "dots" | "dashed";
  points: { date: ISODate; value: number | null }[];
}

export interface TimeChartProps {
  series: TimeSeries[];
  from: ISODate;
  to: ISODate;
  unit: string;
  height?: number;
  markers?: { date: ISODate; label: string }[];
  yPad?: number;
}

const MONTH_STARTS = (from: ISODate, to: ISODate) => {
  const out: number[] = [];
  let [y, m] = from.split("-").map(Number);
  for (let i = 0; i < 14; i++) {
    const d = `${y}-${String(m).padStart(2, "0")}-01`;
    const off = diffDays(from, d);
    if (off >= 0 && diffDays(d, to) >= 0) out.push(off);
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return out;
};

/** Round axis bounds to a 1/2/5 step so ticks read as plain numbers. */
export function niceScale(min: number, max: number, target = 4) {
  const raw = Math.max((max - min) / target, 0.5);
  const steps = [0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100];
  const step = steps.find((x) => x >= raw) ?? 100;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + 1e-9; v += step) ticks.push(Math.round(v * 10) / 10);
  return { lo, hi, ticks };
}

/** One axis, thin marks, recessive grid. Lazy-loaded (Recharts is the biggest dependency). */
export default function TimeChart({ series, from, to, unit, height = 220, markers = [], yPad = 1 }: TimeChartProps) {
  const span = diffDays(from, to);
  const rows = new Map<number, Record<string, number | null>>();
  for (const s of series) {
    for (const p of s.points) {
      if (p.value == null) continue;
      const x = diffDays(from, p.date);
      if (x < 0 || x > span) continue;
      const row = rows.get(x) ?? { x };
      row[s.id] = p.value;
      rows.set(x, row);
    }
  }
  const data = [...rows.values()].sort((a, b) => (a.x as number) - (b.x as number));
  const all = data.flatMap((r) => series.map((s) => r[s.id]).filter((v): v is number => v != null));
  const { lo, hi, ticks } = niceScale(all.length ? Math.min(...all) - yPad : 0, all.length ? Math.max(...all) + yPad : 1);

  return (
    <div style={{ height }} aria-hidden>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} strokeDasharray="0" stroke="var(--chart-grid)" />
          <XAxis
            type="number"
            dataKey="x"
            domain={[0, span]}
            ticks={MONTH_STARTS(from, to)}
            tickFormatter={(x: number) => formatShort(addDays(from, x)).split(" ")[0]}
            tickLine={false}
            axisLine={{ stroke: "var(--chart-grid)" }}
            fontSize={12}
          />
          <YAxis domain={[lo, hi]} ticks={ticks} width={40} tickLine={false} axisLine={false} fontSize={12} />
          {markers.map((m) => (
            <ReferenceLine key={m.date} x={diffDays(from, m.date)} stroke="var(--ink-3)" strokeDasharray="3 3" label={{ value: m.label, position: "insideTopRight", fill: "var(--ink-2)", fontSize: 12 }} />
          ))}
          <Tooltip
            cursor={{ stroke: "var(--ink-3)", strokeWidth: 1 }}
            isAnimationActive={false}
            content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <div className="chart-tooltip">
                  <p className="font-semibold text-ink">{formatWithWeekday(addDays(from, Number(label)))}</p>
                  {payload.map((p) => {
                    const s = series.find((x) => x.id === p.dataKey);
                    if (!s || p.value == null) return null;
                    return (
                      <p key={s.id} className="flex items-center gap-2 text-ink-2">
                        <span aria-hidden className="inline-block size-2 rounded-full" style={{ background: s.color }} />
                        {s.label}: <span className="font-semibold text-ink">{formatOne(Number(p.value))} {unit}</span>
                      </p>
                    );
                  })}
                </div>
              );
            }}
          />
          {series.map((s) => (
            <Line
              key={s.id}
              dataKey={s.id}
              type="linear"
              connectNulls={s.kind !== "dots"}
              stroke={s.kind === "dots" ? "none" : s.color}
              strokeWidth={s.kind === "dashed" ? 1.5 : 2}
              strokeDasharray={s.kind === "dashed" ? "5 4" : undefined}
              dot={s.kind === "dots" ? { r: 4, fill: s.color, stroke: "var(--surface-solid, var(--ground))", strokeWidth: 2 } : false}
              activeDot={s.kind === "dashed" ? false : { r: 5, fill: s.color, stroke: "var(--surface-solid, var(--ground))", strokeWidth: 2 }}
              isAnimationActive={false}
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

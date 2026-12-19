"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatWithWeekday } from "@/lib/dates";
import { formatOne } from "@/lib/units";
import type { TimeChartProps } from "./TimeChart";

const TimeChart = dynamic(() => import("./TimeChart"), {
  ssr: false,
  loading: () => <div className="skeleton h-[220px] w-full" />,
});

/**
 * A chart tile: title, plain-language summary, legend (2+ series), the chart,
 * and a table view for screen readers and exact values.
 */
export function ChartCard({ dataUi, title, summary, meta, chart, empty, className, footer }: {
  dataUi: string;
  title: string;
  summary: string;
  meta?: ReactNode;
  chart: TimeChartProps;
  empty?: { title: string; body: string; action?: ReactNode } | null;
  className?: string;
  footer?: ReactNode;
}) {
  const id = `${dataUi}-title`;
  const shown = chart.series.filter((s) => s.points.some((p) => p.value != null));
  const tableRows = shown.flatMap((s) => s.points.filter((p) => p.value != null && s.kind !== "dashed").map((p) => ({ s, p })));
  return (
    <Tile data-ui={dataUi} aria-labelledby={id} className={className}>
      <TileHeader id={id} title={title} meta={meta} />
      {empty ? (
        <EmptyState {...empty} />
      ) : (
        <>
          <p className="mb-3 text-[length:var(--text-sm)] text-ink-2">{summary}</p>
          {shown.length > 1 ? (
            <ul className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-[length:var(--text-xs)] text-ink-2" aria-label="Legend">
              {shown.map((s) => (
                <li key={s.id} className="flex items-center gap-2">
                  <span aria-hidden className={s.kind === "dashed" ? "inline-block w-4 border-t-[1.5px] border-dashed" : s.kind === "dots" ? "inline-block size-2 rounded-full" : "inline-block h-[2px] w-4"} style={s.kind === "dashed" ? { borderColor: s.color } : { background: s.color }} />
                  {s.label}
                </li>
              ))}
            </ul>
          ) : null}
          <TimeChart {...chart} />
          <details className="mt-2 text-[length:var(--text-sm)]">
            <summary className="cursor-pointer text-ink-2 hover:text-ink">Show as table</summary>
            <div className="mt-2 max-h-56 overflow-y-auto">
              <table className="w-full text-left tabular-nums">
                <thead className="text-ink-3">
                  <tr><th className="py-1 font-normal">Date</th><th className="py-1 font-normal">Series</th><th className="py-1 text-right font-normal">Value</th></tr>
                </thead>
                <tbody>
                  {tableRows.slice(-120).reverse().map(({ s, p }) => (
                    <tr key={s.id + p.date} className="border-t border-line">
                      <td className="py-1">{formatWithWeekday(p.date)}</td>
                      <td className="py-1 text-ink-2">{s.label}</td>
                      <td className="py-1 text-right">{formatOne(p.value!)} {chart.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}
      {footer}
    </Tile>
  );
}

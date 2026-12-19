"use client";

import { useRef } from "react";
import { Download, Upload } from "lucide-react";
import { Tile, TileHeader } from "@/components/ui/Tile";
import { useToast } from "@/components/ui/Toast";
import { useStore } from "@/lib/store";
import { addDays, formatShort, type ISODate } from "@/lib/dates";
import { checkImport, dailyCsv, toJson } from "@/lib/export";

const DAYS = 90;

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function DataSettings({ className }: { className?: string }) {
  const { data, today, isDemo } = useStore();
  const toast = useToast();
  const file = useRef<HTMLInputElement>(null);
  const dates = Array.from({ length: DAYS }, (_, i) => addDays(today, i - (DAYS - 1)));
  const has = (list: { date: ISODate }[]) => {
    const s = new Set(list.map((x) => x.date));
    return dates.map((d) => s.has(d));
  };
  const sources = [
    { id: "whoop", name: "Whoop", how: "Manual entry (Quick add → Whoop day)", cover: has(data.recovery) },
    { id: "scale", name: "Smart scale", how: "Manual entry (Quick add → Weight)", cover: has(data.weights) },
    { id: "steps", name: "Steps", how: "Manual entry (Quick add → Steps)", cover: has(data.steps) },
    { id: "meals", name: "Meals", how: "Logged on Nutrition", cover: has(data.meals) },
  ];
  const stamp = today;
  const prefix = isDemo ? "athlete-os-demo" : "athlete-os";

  return (
    <Tile data-ui="settings.data-section" aria-labelledby="data-title" className={className}>
      <TileHeader id="data-title" title="Data" />
      <ul className="flex flex-col divide-y divide-[var(--line)]">
        {sources.map((s) => {
          const n = s.cover.filter(Boolean).length;
          return (
            <li key={s.id} className="grid gap-2 py-3 md:grid-cols-[15rem_1fr_6rem] md:items-center" data-ui={`settings.data-section.source-${s.id}`}>
              <div>
                <p className="font-semibold text-ink">{s.name}</p>
                <p className="text-[length:var(--text-xs)] text-ink-2">{s.how}</p>
              </div>
              <div className="flex h-4 gap-px" role="img" aria-label={`${s.name}: ${n} of the last ${DAYS} days logged`}>
                {s.cover.map((on, i) => (
                  <span key={i} className="flex-1 rounded-[1px]" style={{ background: on ? "var(--chart-1)" : "var(--chart-muted)" }} title={`${formatShort(dates[i])}: ${on ? "logged" : "not logged"}`} />
                ))}
              </div>
              <p className="text-[length:var(--text-sm)] tabular-nums text-ink-2 md:text-right">{n} / {DAYS} days</p>
            </li>
          );
        })}
      </ul>
      <p className="field-hint mt-1">Coverage for the last {DAYS} days, oldest on the left.</p>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <button type="button" className="btn btn-secondary" disabled aria-describedby="whoop-soon" data-ui="settings.whoop-connect-btn">
          Connect Whoop
        </button>
        <span id="whoop-soon" className="pill">Coming in Phase 2</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
        <button
          type="button"
          className="btn btn-secondary"
          data-ui="settings.export-btn"
          onClick={() => {
            download(`${prefix}-${stamp}.json`, toJson(data), "application/json");
            toast(`Exported ${isDemo ? "demo " : ""}data as JSON.`);
          }}
        >
          <Download size={16} aria-hidden /> Export JSON
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          data-ui="settings.export-csv-btn"
          onClick={() => {
            download(`${prefix}-daily-${stamp}.csv`, dailyCsv(data), "text/csv");
            toast(`Exported daily numbers as CSV.`);
          }}
        >
          <Download size={16} aria-hidden /> Export CSV
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => file.current?.click()} data-ui="settings.import-btn">
          <Upload size={16} aria-hidden /> Import JSON
        </button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (!f) return;
            const r = checkImport(await f.text());
            if (!r.ok) toast(`Not imported: ${r.error}`);
            else toast(`File checked: ${r.counts.weights ?? 0} weigh-ins, ${r.counts.workouts ?? 0} workouts, ${r.counts.meals ?? 0} meals. Saving imports starts in Phase 1.`);
          }}
        />
      </div>
      <p className="field-hint mt-2">Exports stay on this device. Keep one as a backup now and then.</p>
    </Tile>
  );
}

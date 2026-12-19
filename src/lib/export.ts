import { dateRange, type ISODate } from "./dates";
import type { Dataset } from "./types";

export const EXPORT_VERSION = 1;

export function toJson(data: Dataset): string {
  return JSON.stringify({ app: "athlete-os", version: EXPORT_VERSION, data }, null, 2);
}

const csvCell = (v: string | number | null | undefined) => {
  if (v == null) return "";
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** One row per day: the daily numbers in a spreadsheet-friendly shape. */
export function dailyCsv(data: Dataset): string {
  const dates = [...data.weights, ...data.recovery, ...data.steps, ...data.meals].map((x) => x.date).sort();
  if (dates.length === 0) return "date\n";
  const header = ["date", "weight_lb", "recovery_pct", "hrv_ms", "rhr_bpm", "sleep_min", "strain", "steps", "kcal", "protein_g", "carbs_g", "fat_g", "fully_logged"];
  const rows = dateRange(dates[0], dates[dates.length - 1]).map((d: ISODate) => {
    const w = data.weights.find((x) => x.date === d);
    const r = data.recovery.find((x) => x.date === d);
    const st = data.steps.find((x) => x.date === d);
    const meals = data.meals.filter((m) => m.date === d);
    const sum = (k: "kcal" | "proteinG" | "carbsG" | "fatG") => (meals.length ? meals.reduce((s, m) => s + m[k], 0) : null);
    const full = data.nutritionDays.find((n) => n.date === d)?.fullyLogged;
    return [d, w?.lb, r?.recoveryPct, r?.hrvMs, r?.rhrBpm, r?.sleepMinutes, r?.strain, st?.steps, sum("kcal"), sum("proteinG"), sum("carbsG"), sum("fatG"), full ? "yes" : ""].map(csvCell).join(",");
  });
  return [header.join(","), ...rows].join("\n") + "\n";
}

const KEYS: (keyof Dataset)[] = ["weights", "measurements", "recovery", "steps", "meals", "savedFoods", "nutritionDays", "exercises", "templates", "workouts", "checkins"];

export type ImportCheck = { ok: true; counts: Partial<Record<keyof Dataset, number>> } | { ok: false; error: string };

/** Checks an export file's shape before anything is written. */
export function checkImport(text: string): ImportCheck {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: "This file is not valid JSON." };
  }
  const p = parsed as { app?: unknown; version?: unknown; data?: Record<string, unknown> };
  if (p?.app !== "athlete-os" || typeof p.data !== "object" || p.data == null) return { ok: false, error: "This is not an Athlete OS export." };
  if (typeof p.version !== "number" || p.version > EXPORT_VERSION) return { ok: false, error: "This export comes from a newer version." };
  const counts: Partial<Record<keyof Dataset, number>> = {};
  for (const k of KEYS) {
    const v = p.data[k];
    if (v === undefined) continue;
    if (!Array.isArray(v)) return { ok: false, error: `"${k}" should be a list.` };
    if (v.some((x) => typeof x !== "object" || x == null)) return { ok: false, error: `"${k}" has an entry that is not a record.` };
    counts[k] = v.length;
  }
  return { ok: true, counts };
}

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultSettings, loadDataset, todayFor } from "./data-source";
import type { ISODate } from "./dates";
import type {
  Checkin,
  Dataset,
  Meal,
  MeasurementEntry,
  NutritionDay,
  RecoveryDay,
  SavedFood,
  Settings,
  StepsEntry,
  Template,
  ThemeName,
  WeightEntry,
  Workout,
} from "./types";

export const THEME_STORAGE_KEY = "athlete-os-theme";
export const DEMO_STORAGE_KEY = "athlete-os-demo";

interface Store {
  data: Dataset;
  settings: Settings;
  today: ISODate;
  isDemo: boolean;
  upsertWeight(e: WeightEntry): void;
  deleteWeight(date: ISODate): void;
  addMeasurement(e: MeasurementEntry): void;
  upsertRecovery(e: RecoveryDay): void;
  upsertSteps(e: StepsEntry): void;
  saveMeal(m: Meal): void;
  deleteMeal(id: string): void;
  saveFood(f: SavedFood): void;
  setDayLogged(d: NutritionDay): void;
  saveWorkout(w: Workout): void;
  deleteWorkout(id: string): void;
  saveTemplate(t: Template): void;
  recordCheckin(id: Checkin["id"], actual: NonNullable<Checkin["actual"]>): void;
  updateSettings(patch: Partial<Settings>): void;
  setTheme(t: ThemeName): void;
  setDemoMode(on: boolean): void;
}

const StoreContext = createContext<Store | null>(null);

function readTheme(): ThemeName {
  if (typeof document === "undefined") return "glass";
  const t = document.documentElement.dataset.theme as ThemeName | undefined;
  return t ?? "glass";
}

function readDemo(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(DEMO_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

/** Replace the element whose key matches, or append. */
function upsert<T>(list: T[], item: T, key: (x: T) => string): T[] {
  const k = key(item);
  const i = list.findIndex((x) => key(x) === k);
  if (i === -1) return [...list, item];
  const copy = list.slice();
  copy[i] = item;
  return copy;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  // Server and first client render use the defaults (demo on, Glass); the saved
  // choices are applied right after mount so hydration always matches.
  const [isDemo, setIsDemo] = useState(true);
  const [data, setData] = useState<Dataset>(() => loadDataset(true));
  const [settings, setSettings] = useState<Settings>(() => defaultSettings("glass", true));
  const today = todayFor(isDemo);

  useEffect(() => {
    const theme = readTheme();
    const demo = readDemo();
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from localStorage after hydration */
    if (theme !== "glass") setSettings((s) => ({ ...s, theme }));
    if (!demo) {
      setIsDemo(false);
      setData(loadDataset(false));
      setSettings((s) => ({ ...defaultSettings(s.theme, false) }));
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const patch = useCallback((fn: (d: Dataset) => Partial<Dataset>) => setData((d) => ({ ...d, ...fn(d) })), []);

  const setTheme = useCallback((t: ThemeName) => {
    document.documentElement.dataset.theme = t;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, t);
    } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    const color = getComputedStyle(document.documentElement).getPropertyValue("--theme-color").trim();
    if (meta && color) meta.setAttribute("content", color);
    setSettings((s) => ({ ...s, theme: t }));
  }, []);

  const setDemoMode = useCallback((on: boolean) => {
    try {
      window.localStorage.setItem(DEMO_STORAGE_KEY, on ? "on" : "off");
    } catch {}
    setIsDemo(on);
    setData(loadDataset(on));
    setSettings((s) => ({ ...defaultSettings(s.theme, on) }));
  }, []);

  const store = useMemo<Store>(
    () => ({
      data,
      settings,
      today,
      isDemo,
      upsertWeight: (e) => patch((d) => ({ weights: upsert(d.weights, e, (x) => x.date).sort((a, b) => a.date.localeCompare(b.date)) })),
      deleteWeight: (date) => patch((d) => ({ weights: d.weights.filter((w) => w.date !== date) })),
      addMeasurement: (e) => patch((d) => ({ measurements: upsert(d.measurements, e, (x) => x.id).sort((a, b) => a.date.localeCompare(b.date)) })),
      upsertRecovery: (e) => patch((d) => ({ recovery: upsert(d.recovery, e, (x) => x.date).sort((a, b) => a.date.localeCompare(b.date)) })),
      upsertSteps: (e) => patch((d) => ({ steps: upsert(d.steps, e, (x) => x.date).sort((a, b) => a.date.localeCompare(b.date)) })),
      saveMeal: (m) => patch((d) => ({ meals: upsert(d.meals, m, (x) => x.id) })),
      deleteMeal: (id) => patch((d) => ({ meals: d.meals.filter((m) => m.id !== id) })),
      saveFood: (f) => patch((d) => ({ savedFoods: upsert(d.savedFoods, f, (x) => x.name.toLowerCase()) })),
      setDayLogged: (n) => patch((d) => ({ nutritionDays: upsert(d.nutritionDays, n, (x) => x.date) })),
      saveWorkout: (w) => patch((d) => ({ workouts: upsert(d.workouts, w, (x) => x.id).sort((a, b) => a.date.localeCompare(b.date)) })),
      deleteWorkout: (id) => patch((d) => ({ workouts: d.workouts.filter((w) => w.id !== id) })),
      saveTemplate: (t) => patch((d) => ({ templates: upsert(d.templates, t, (x) => x.id) })),
      recordCheckin: (id, actual) => patch((d) => ({ checkins: d.checkins.map((c) => (c.id === id ? { ...c, actual } : c)) })),
      updateSettings: (p) => setSettings((s) => ({ ...s, ...p })),
      setTheme,
      setDemoMode,
    }),
    [data, settings, today, isDemo, patch, setTheme, setDemoMode],
  );

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const s = useContext(StoreContext);
  if (!s) throw new Error("useStore must be used inside <StoreProvider>");
  return s;
}

export function newId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Where data comes from. Phase 0: demo mode uses the generator; "real" mode is an
 * empty in-memory dataset (so empty states can be reviewed). Phase 1 replaces
 * the real branch with the database through the API routes.
 */
import { generateDemoDataset } from "@/data/demo/generate";
import { EXERCISES, TEMPLATES } from "@/data/templates";
import { DEMO_TODAY, isoToday, PLAN_START, WEEK_ONE_START, type ISODate } from "./dates";
import type { Dataset, Settings, ThemeName } from "./types";

export function emptyDataset(): Dataset {
  return {
    weights: [],
    measurements: [],
    recovery: [],
    steps: [],
    meals: [],
    savedFoods: [],
    nutritionDays: [],
    exercises: EXERCISES,
    templates: TEMPLATES,
    workouts: [],
    checkins: [
      { id: "mar31", date: "2027-03-31", actual: null },
      { id: "jun30", date: "2027-06-30", actual: null },
      { id: "sep30", date: "2027-09-30", actual: null },
      { id: "dec31", date: "2027-12-31", actual: null },
    ],
  };
}

export function loadDataset(demo: boolean): Dataset {
  return demo ? generateDemoDataset() : emptyDataset();
}

export function todayFor(demo: boolean): ISODate {
  return demo ? DEMO_TODAY : isoToday();
}

/**
 * Defaults. Calories are a PLACEHOLDER until calibrated (WEBSITE_PLAN.md 3.7).
 * Protein 160 g comes from the plan. Steps and sleep goals are placeholders the
 * owner sets in Settings.
 */
export function defaultSettings(theme: ThemeName = "glass", demo = true): Settings {
  return {
    theme,
    planStart: PLAN_START,
    weekOneStart: WEEK_ONE_START,
    targets: { kcal: 2200, proteinG: 160, fatFloorG: 60, kcalIsPlaceholder: true },
    stepsGoal: 8000,
    sleepGoalMin: 480,
    waistGoalIn: null,
    demoMode: demo,
  };
}

import type { ISODate, WeekdayKey } from "./dates";

export type ThemeName = "glass" | "calm" | "editorial" | "night";
export const THEMES: { id: ThemeName; label: string }[] = [
  { id: "glass", label: "Glass" },
  { id: "calm", label: "Calm" },
  { id: "editorial", label: "Editorial" },
  { id: "night", label: "Night" },
];

export interface WeightEntry {
  date: ISODate;
  lb: number;
}

export type MeasureMethod = "smart scale" | "tape" | "other";
export interface MeasurementEntry {
  id: string;
  date: ISODate;
  waistIn: number | null;
  bfPct: number | null;
  method: MeasureMethod;
}

export interface RecoveryDay {
  date: ISODate;
  recoveryPct: number | null;
  hrvMs: number | null;
  rhrBpm: number | null;
  sleepMinutes: number | null;
  strain: number | null;
}

export interface StepsEntry {
  date: ISODate;
  steps: number;
}

export type MealType = "breakfast" | "lunch" | "dinner" | "snacks";
export const MEAL_TYPES: { id: MealType; label: string }[] = [
  { id: "breakfast", label: "Breakfast" },
  { id: "lunch", label: "Lunch" },
  { id: "dinner", label: "Dinner" },
  { id: "snacks", label: "Snacks" },
];

export interface Macros {
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface Meal extends Macros {
  id: string;
  date: ISODate;
  mealType: MealType;
  name: string;
}

export interface SavedFood extends Macros {
  id: string;
  name: string;
}

export interface NutritionDay {
  date: ISODate;
  fullyLogged: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  /** Plank-style holds are logged in seconds. */
  unit?: "reps" | "sec";
  /** Main lifts tested for 1RM. */
  mainLift?: MainLift;
}

export type MainLift = "bench" | "squat" | "deadlift" | "ohp";
export const MAIN_LIFTS: { id: MainLift; label: string }[] = [
  { id: "bench", label: "Bench press" },
  { id: "squat", label: "Squat" },
  { id: "deadlift", label: "Deadlift" },
  { id: "ohp", label: "Overhead press" },
];

export interface TemplateExercise {
  exerciseId: string;
  sets: number;
  repLow: number;
  repHigh: number;
}

export interface Template {
  id: string;
  name: string;
  weekday: WeekdayKey;
  exercises: TemplateExercise[];
}

export interface WorkoutSet {
  exerciseId: string;
  setNo: number;
  weightLb: number;
  reps: number;
  rir: number | null;
}

export type WorkoutKind = "session" | "1rm_test";
export interface Workout {
  id: string;
  date: ISODate;
  templateId: string | null;
  kind: WorkoutKind;
  name: string;
  durationMin: number | null;
  strain: number | null;
  notes: string;
  sets: WorkoutSet[];
}

export interface Targets {
  kcal: number;
  proteinG: number;
  fatFloorG: number;
  /** True until the owner applies a calibrated number. */
  kcalIsPlaceholder: boolean;
}

export interface Checkin {
  id: "mar31" | "jun30" | "sep30" | "dec31";
  date: ISODate;
  /** Actuals recorded at the check-in (null until recorded). */
  actual: { weightLb: number | null; bfPct: number | null; waistIn: number | null } | null;
}

export interface Settings {
  theme: ThemeName;
  planStart: ISODate;
  weekOneStart: ISODate;
  targets: Targets;
  stepsGoal: number;
  sleepGoalMin: number;
  /** Waist goal, set after the first measurement (null until then). */
  waistGoalIn: number | null;
  demoMode: boolean;
}

export interface Dataset {
  weights: WeightEntry[];
  measurements: MeasurementEntry[];
  recovery: RecoveryDay[];
  steps: StepsEntry[];
  meals: Meal[];
  savedFoods: SavedFood[];
  nutritionDays: NutritionDay[];
  exercises: Exercise[];
  templates: Template[];
  workouts: Workout[];
  checkins: Checkin[];
}

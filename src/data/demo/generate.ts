/**
 * DEMO DATASET — synthetic numbers for designing the screens. Never written to
 * a database. Anchored to the demo clock (Tue Mar 9, 2027, week 10).
 * Every screen shows a "Demo data" pill while this data is in use.
 */
import { addDays, dateRange, DEMO_TODAY, PLAN_START, WEEKDAY_KEYS, weekdayIndex, type ISODate } from "@/lib/dates";
import { clamp, round } from "@/lib/stats";
import type {
  Checkin,
  Dataset,
  Meal,
  MealType,
  MeasurementEntry,
  NutritionDay,
  RecoveryDay,
  SavedFood,
  StepsEntry,
  WeightEntry,
  Workout,
  WorkoutSet,
} from "@/lib/types";
import { EXERCISES, TEMPLATES } from "../templates";

/** mulberry32: small, fast, deterministic. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r: () => number): number {
  // Box–Muller
  const u = Math.max(r(), 1e-9);
  const v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

const DAYS = dateRange(PLAN_START, DEMO_TODAY); // 68 days
const MISSED_WEIGH_INS = new Set(["2027-01-17", "2027-02-06", "2027-02-21"]);
const WHOOP_OFF_DAYS = new Set(["2027-01-23", "2027-02-27"]);
const STEPS_MISSED = new Set(["2027-02-14"]);
const BAD_SLEEP_DAY = "2027-02-20";
const MISSED_SESSIONS = new Set(["2027-01-22", "2027-02-11", "2027-02-19", "2027-03-04"]);

function weights(r: () => number): WeightEntry[] {
  const out: WeightEntry[] = [];
  DAYS.forEach((date, t) => {
    if (MISSED_WEIGH_INS.has(date)) return;
    if (t === 0) return void out.push({ date, lb: 180 });
    const base = 180 - 4.2 * (t / (DAYS.length - 1));
    // Weekend meals show up on Monday's scale.
    const monday = weekdayIndex(date) === 0 ? 0.5 : 0;
    out.push({ date, lb: round(base + gauss(r) * 0.4 + monday, 1) });
  });
  return out;
}

function measurements(r: () => number): MeasurementEntry[] {
  const out: MeasurementEntry[] = [];
  const dates = ["2027-01-02", ...DAYS.filter((d) => weekdayIndex(d) === 0)];
  dates.forEach((date, i) => {
    const t = i / (dates.length - 1);
    out.push({ id: `w-${date}`, date, waistIn: round(38.0 - 1.1 * t + gauss(r) * 0.12, 1), bfPct: null, method: "tape" });
    out.push({ id: `bf-${date}`, date, waistIn: null, bfPct: round(24.3 - 1.8 * t + gauss(r) * 0.35, 1), method: "smart scale" });
  });
  return out;
}

function isTrainingDay(date: ISODate) {
  return TEMPLATES.some((t) => t.weekday === WEEKDAY_KEYS[weekdayIndex(date)]) && !MISSED_SESSIONS.has(date) && date >= "2027-01-04";
}

function recovery(r: () => number): RecoveryDay[] {
  const out: RecoveryDay[] = [];
  DAYS.forEach((date, t) => {
    if (WHOOP_OFF_DAYS.has(date)) return;
    if (date === DEMO_TODAY) {
      out.push({ date, recoveryPct: 72, hrvMs: 66, rhrBpm: 56, sleepMinutes: 468, strain: 3.1 });
      return;
    }
    const hrvBase = 57 + 6 * (t / DAYS.length);
    let sleep = Math.round(445 + gauss(r) * 32);
    let hrv = Math.round(hrvBase + gauss(r) * 6);
    if (date === BAD_SLEEP_DAY) {
      sleep = 275;
      hrv = Math.round(hrvBase - 15);
    }
    const rhr = Math.round(60 - 3 * (t / DAYS.length) + gauss(r) * 1.6 + (date === BAD_SLEEP_DAY ? 5 : 0));
    const pct = Math.round(clamp(63 + (hrv - hrvBase) * 2 + (sleep - 450) / 6 + gauss(r) * 6, 4, 98));
    const strain = round(isTrainingDay(date) ? 11 + r() * 4.5 : 5 + r() * 4, 1);
    out.push({ date, recoveryPct: pct, hrvMs: hrv, rhrBpm: rhr, sleepMinutes: sleep, strain });
  });
  return out;
}

function steps(r: () => number): StepsEntry[] {
  return DAYS.filter((d) => !STEPS_MISSED.has(d)).map((date) => {
    if (date === DEMO_TODAY) return { date, steps: 6240 };
    const rest = !isTrainingDay(date);
    return { date, steps: Math.round((8200 + (rest ? 1600 : 0) + gauss(r) * 2100) / 10) * 10 };
  });
}

/** Synthetic food library for the demo. */
const FOODS: Record<MealType, { name: string; kcal: number; p: number; c: number; f: number }[]> = {
  breakfast: [
    { name: "Greek yogurt, berries, granola", kcal: 390, p: 32, c: 48, f: 8 },
    { name: "3 eggs, 2 slices toast", kcal: 440, p: 26, c: 30, f: 22 },
    { name: "Overnight oats with whey", kcal: 460, p: 38, c: 56, f: 9 },
  ],
  lunch: [
    { name: "Chicken rice bowl", kcal: 660, p: 52, c: 72, f: 15 },
    { name: "Turkey sandwich, apple", kcal: 590, p: 38, c: 70, f: 16 },
    { name: "Tuna salad wrap", kcal: 500, p: 40, c: 38, f: 19 },
  ],
  dinner: [
    { name: "Salmon, potatoes, broccoli", kcal: 690, p: 45, c: 56, f: 28 },
    { name: "Lean beef tacos (3)", kcal: 730, p: 48, c: 62, f: 30 },
    { name: "Chicken stir-fry with rice", kcal: 650, p: 50, c: 74, f: 14 },
    { name: "Pasta with turkey meat sauce", kcal: 770, p: 46, c: 94, f: 20 },
  ],
  snacks: [
    { name: "Protein shake", kcal: 160, p: 30, c: 4, f: 2 },
    { name: "Apple and peanut butter", kcal: 290, p: 8, c: 30, f: 16 },
    { name: "Cottage cheese cup", kcal: 180, p: 24, c: 8, f: 5 },
    { name: "Protein bar", kcal: 220, p: 20, c: 24, f: 8 },
  ],
};

const MEAL_DAYS = dateRange("2027-02-17", DEMO_TODAY); // three weeks
const PARTIAL_DAYS = new Set(["2027-02-22", "2027-03-02"]);

function meals(r: () => number): { meals: Meal[]; nutritionDays: NutritionDay[] } {
  const out: Meal[] = [];
  const days: NutritionDay[] = [];
  const pick = <T,>(arr: T[]) => arr[Math.floor(r() * arr.length)];
  const push = (date: ISODate, mealType: MealType, food: (typeof FOODS)[MealType][number], n: number) =>
    out.push({ id: `m-${date}-${mealType}-${n}`, date, mealType, name: food.name, kcal: food.kcal, proteinG: food.p, carbsG: food.c, fatG: food.f });

  for (const date of MEAL_DAYS) {
    if (date === DEMO_TODAY) {
      push(date, "breakfast", FOODS.breakfast[2], 0);
      push(date, "lunch", FOODS.lunch[0], 0);
      push(date, "snacks", FOODS.snacks[0], 0);
      days.push({ date, fullyLogged: false });
      continue;
    }
    push(date, "breakfast", pick(FOODS.breakfast), 0);
    push(date, "lunch", pick(FOODS.lunch), 0);
    if (date !== "2027-03-02") push(date, "dinner", pick(FOODS.dinner), 0);
    if (date !== "2027-02-22") {
      push(date, "snacks", FOODS.snacks[0], 0);
      push(date, "snacks", pick(FOODS.snacks.slice(1)), 1);
    }
    days.push({ date, fullyLogged: !PARTIAL_DAYS.has(date) });
  }
  return { meals: out, nutritionDays: days };
}

const SAVED_FOODS: SavedFood[] = [
  { id: "sf-shake", name: "Protein shake", kcal: 160, proteinG: 30, carbsG: 4, fatG: 2 },
  { id: "sf-yogurt", name: "Greek yogurt, berries, granola", kcal: 390, proteinG: 32, carbsG: 48, fatG: 8 },
  { id: "sf-bowl", name: "Chicken rice bowl", kcal: 660, proteinG: 52, carbsG: 72, fatG: 15 },
  { id: "sf-cottage", name: "Cottage cheese cup", kcal: 180, proteinG: 24, carbsG: 8, fatG: 5 },
];

/** Synthetic starting weights (lb) and increments for double progression. 0 = bodyweight. */
const START: Record<string, { w: number; inc: number }> = {
  bench: { w: 115, inc: 5 }, row: { w: 95, inc: 5 }, ohp: { w: 70, inc: 5 }, pulldown: { w: 90, inc: 10 },
  lateral: { w: 15, inc: 5 }, pushdown: { w: 40, inc: 5 }, curl: { w: 25, inc: 5 }, squat: { w: 140, inc: 10 },
  rdl: { w: 115, inc: 10 }, legpress: { w: 180, inc: 20 }, legcurl: { w: 70, inc: 10 }, calf: { w: 90, inc: 10 },
  plank: { w: 0, inc: 0 }, incline: { w: 40, inc: 5 }, pullup: { w: 0, inc: 0 }, dbpress: { w: 30, inc: 5 },
  seatedrow: { w: 90, inc: 10 }, facepull: { w: 30, inc: 5 }, tricepext: { w: 30, inc: 5 }, deadlift: { w: 175, inc: 10 },
  splitsquat: { w: 25, inc: 5 }, hipthrust: { w: 135, inc: 10 }, legext: { w: 70, inc: 10 }, abs: { w: 50, inc: 10 },
};

function workouts(r: () => number, rec: RecoveryDay[]): Workout[] {
  const out: Workout[] = [];
  const state = new Map(Object.entries(START).map(([id, s]) => [id, { w: s.w, reps: id === "plank" ? 30 : 8 }]));
  const strainOf = (d: ISODate) => rec.find((x) => x.date === d)?.strain ?? null;

  // True 1RM tests in weeks 1-2, two lifts per session.
  const tests: [ISODate, [string, number][]][] = [
    ["2027-01-06", [["squat", 185], ["bench", 155]]],
    ["2027-01-13", [["deadlift", 235], ["ohp", 95]]],
  ];

  for (const date of dateRange("2027-01-04", addDays(DEMO_TODAY, -1))) {
    const test = tests.find(([d]) => d === date);
    if (test) {
      out.push({
        id: `wk-${date}-test`, date, templateId: null, kind: "1rm_test", name: "1RM test", durationMin: 70,
        strain: strainOf(date), notes: "Demo: true 1RM test, two lifts.",
        sets: test[1].map(([exerciseId, w]) => ({ exerciseId, setNo: 1, weightLb: w, reps: 1, rir: 0 })),
      });
    }
    const t = TEMPLATES.find((x) => x.weekday === WEEKDAY_KEYS[weekdayIndex(date)]);
    if (!t || MISSED_SESSIONS.has(date)) continue;

    const sets: WorkoutSet[] = [];
    for (const te of t.exercises) {
      const s = state.get(te.exerciseId)!;
      const isHold = te.exerciseId === "plank";
      const repsSeq = isHold
        ? [s.reps, s.reps, Math.max(te.repLow, s.reps - 5)]
        : [s.reps, Math.max(te.repLow, s.reps - (r() < 0.5 ? 0 : 1)), Math.max(te.repLow, s.reps - 1 - (r() < 0.3 ? 1 : 0))];
      repsSeq.slice(0, te.sets).forEach((reps, i) =>
        sets.push({ exerciseId: te.exerciseId, setNo: i + 1, weightLb: s.w, reps, rir: r() < 0.25 ? null : i === te.sets - 1 ? 1 : 2 }),
      );
      // Double progression: add reps until the top of the range, then add weight.
      const inc = START[te.exerciseId].inc;
      if (isHold) s.reps = Math.min(te.repHigh, s.reps + 5);
      else if (s.reps >= te.repHigh && inc > 0) { s.w += inc; s.reps = te.repLow + 2; }
      else s.reps = Math.min(te.repHigh, s.reps + (r() < 0.35 ? 2 : 1));
    }
    out.push({
      id: `wk-${date}`, date, templateId: t.id, kind: "session", name: t.name,
      durationMin: Math.round(62 + r() * 22), strain: strainOf(date), notes: "", sets,
    });
  }
  return out;
}

const CHECKINS: Checkin[] = [
  { id: "mar31", date: "2027-03-31", actual: null },
  { id: "jun30", date: "2027-06-30", actual: null },
  { id: "sep30", date: "2027-09-30", actual: null },
  { id: "dec31", date: "2027-12-31", actual: null },
];

export function generateDemoDataset(seed = 2027): Dataset {
  const r = rng(seed);
  const rec = recovery(r);
  const m = meals(r);
  return {
    weights: weights(r),
    measurements: measurements(r),
    recovery: rec,
    steps: steps(r),
    meals: m.meals,
    savedFoods: SAVED_FOODS,
    nutritionDays: m.nutritionDays,
    exercises: EXERCISES,
    templates: TEMPLATES,
    workouts: workouts(r, rec),
    checkins: CHECKINS,
  };
}

import type { Exercise, Template } from "@/lib/types";

/**
 * STARTER TEMPLATE — a placeholder from WEBSITE_PLAN.md 7.2, not personalized
 * coaching. The owner reviews and edits it (Train → This Week → Edit template).
 * Set counts are placeholders too: 3 working sets per exercise, all in the
 * plan's 6-12 rep range. Plank is a 30-60 s hold (placeholder).
 */
export const EXERCISES: Exercise[] = [
  { id: "bench", name: "Bench press", muscleGroup: "chest", mainLift: "bench" },
  { id: "row", name: "Barbell or cable row", muscleGroup: "back" },
  { id: "ohp", name: "Overhead press", muscleGroup: "shoulders", mainLift: "ohp" },
  { id: "pulldown", name: "Lat pulldown", muscleGroup: "back" },
  { id: "lateral", name: "Lateral raise", muscleGroup: "shoulders" },
  { id: "pushdown", name: "Triceps pushdown", muscleGroup: "arms" },
  { id: "curl", name: "Biceps curl", muscleGroup: "arms" },
  { id: "squat", name: "Squat", muscleGroup: "legs", mainLift: "squat" },
  { id: "rdl", name: "Romanian deadlift", muscleGroup: "legs" },
  { id: "legpress", name: "Leg press", muscleGroup: "legs" },
  { id: "legcurl", name: "Leg curl", muscleGroup: "legs" },
  { id: "calf", name: "Standing calf raise", muscleGroup: "calves" },
  { id: "plank", name: "Plank", muscleGroup: "core", unit: "sec" },
  { id: "incline", name: "Incline dumbbell press", muscleGroup: "chest" },
  { id: "pullup", name: "Pull-up or assisted pull-up", muscleGroup: "back" },
  { id: "dbpress", name: "Dumbbell shoulder press", muscleGroup: "shoulders" },
  { id: "seatedrow", name: "Seated row", muscleGroup: "back" },
  { id: "facepull", name: "Face pull", muscleGroup: "shoulders" },
  { id: "tricepext", name: "Triceps extension", muscleGroup: "arms" },
  { id: "deadlift", name: "Deadlift (or trap-bar)", muscleGroup: "legs", mainLift: "deadlift" },
  { id: "splitsquat", name: "Split squat", muscleGroup: "legs" },
  { id: "hipthrust", name: "Hip thrust", muscleGroup: "legs" },
  { id: "legext", name: "Leg extension", muscleGroup: "legs" },
  { id: "abs", name: "Abdominal work", muscleGroup: "core" },
];

const ex = (exerciseId: string, sets = 3, repLow = 6, repHigh = 12) => ({ exerciseId, sets, repLow, repHigh });

export const TEMPLATES: Template[] = [
  {
    id: "upper-a",
    name: "Upper A",
    weekday: "mon",
    exercises: [ex("bench"), ex("row"), ex("ohp"), ex("pulldown"), ex("lateral"), ex("pushdown"), ex("curl")],
  },
  {
    id: "lower-a",
    name: "Lower A",
    weekday: "tue",
    exercises: [ex("squat"), ex("rdl"), ex("legpress"), ex("legcurl"), ex("calf"), ex("plank", 3, 30, 60)],
  },
  {
    id: "upper-b",
    name: "Upper B",
    weekday: "thu",
    exercises: [ex("incline"), ex("pullup"), ex("dbpress"), ex("seatedrow"), ex("facepull"), ex("curl"), ex("tricepext")],
  },
  {
    id: "lower-b",
    name: "Lower B",
    weekday: "fri",
    exercises: [ex("deadlift"), ex("splitsquat"), ex("hipthrust"), ex("legext"), ex("calf"), ex("abs")],
  },
];

/** Planned rest days, from the same starter template. */
export const REST_DAY_NOTES: Record<string, string> = {
  wed: "Rest + steps goal",
  sat: "Rest · optional walk",
  sun: "Rest · optional light activity",
};

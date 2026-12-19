import { recoveryBand, formatSleep, type RecoveryBand } from "./recovery";
import { formatInt } from "./units";
import type { PaceStatus } from "./trend";

/**
 * Plain-language headlines. Each page opens with a two-part sentence; the
 * first part carries the state word, the second the number that proves it.
 */
export interface Headline {
  lead: string;
  number: string;
  tone: "positive" | "neutral" | "warning" | "negative";
  band?: RecoveryBand;
  subline: string[];
}

export interface TodayInput {
  recoveryPct: number | null;
  hrvMs: number | null;
  hrvAverage: number | null;
  sleepMinutes: number | null;
  sessionName: string | null;
  sessionLogged: boolean;
}

const BAND_SENTENCE: Record<RecoveryBand, string> = {
  green: "Recovery is strong.",
  yellow: "Recovery is on track.",
  red: "Recovery is low.",
};

const BAND_TONE: Record<RecoveryBand, Headline["tone"]> = { green: "positive", yellow: "neutral", red: "negative" };

export function todayHeadline(i: TodayInput): Headline {
  const subline: string[] = [];
  if (i.hrvMs != null) {
    subline.push(i.hrvAverage != null ? `HRV ${i.hrvMs} ms vs your ${Math.round(i.hrvAverage)} ms average` : `HRV ${i.hrvMs} ms`);
  }
  if (i.sleepMinutes != null) subline.push(`${formatSleep(i.sleepMinutes)} sleep`);
  if (i.sessionName) subline.push(i.sessionLogged ? `${i.sessionName} logged` : `${i.sessionName} today`);
  else subline.push("Rest day");

  if (i.recoveryPct == null) {
    return { lead: "No Whoop numbers yet today.", number: "Log them to see your recovery.", tone: "neutral", subline };
  }
  const band = recoveryBand(i.recoveryPct);
  return { lead: BAND_SENTENCE[band], number: `Whoop recovery is ${i.recoveryPct}%.`, tone: BAND_TONE[band], band, subline };
}

export interface NutritionInput {
  proteinG: number;
  proteinTarget: number;
  kcal: number;
  kcalTarget: number;
  mealCount: number;
  fullyLogged: boolean;
  isToday: boolean;
}

export function nutritionHeadline(i: NutritionInput): Headline {
  const p = Math.round(i.proteinG);
  const subline = [
    `${formatInt(Math.round(i.kcal))} of ${formatInt(i.kcalTarget)} kcal`,
    `${i.mealCount} ${i.mealCount === 1 ? "entry" : "entries"}`,
    i.fullyLogged ? "Day fully logged" : i.isToday ? "Still logging" : "Not marked fully logged",
  ];
  if (i.mealCount === 0) {
    return { lead: i.isToday ? "Nothing logged yet today." : "Nothing logged this day.", number: `Protein target is ${i.proteinTarget} g.`, tone: "neutral", subline };
  }
  if (p >= i.proteinTarget) {
    return { lead: "Protein hit.", number: `${p} of ${i.proteinTarget} g.`, tone: "positive", subline };
  }
  return { lead: "Protein is behind.", number: `${p} of ${i.proteinTarget} g.`, tone: i.isToday ? "neutral" : "warning", subline };
}

export interface PlanInput {
  week: number | null;
  totalWeeks: number;
  pace: PaceStatus | null;
  phaseName: string | null;
  daysToDeadline: number;
}

const PACE_SENTENCE: Record<PaceStatus, { text: string; tone: Headline["tone"] }> = {
  "on pace": { text: "Lean-out on pace.", tone: "positive" },
  "faster than plan": { text: "Losing faster than plan.", tone: "warning" },
  "slower than plan": { text: "Losing slower than plan.", tone: "warning" },
  gaining: { text: "Trend weight is rising.", tone: "warning" },
};

export function planHeadline(i: PlanInput): Headline {
  const lead = i.week == null ? "The plan starts Jan 1." : i.week === 0 ? "Kickoff days." : `Week ${i.week} of ${i.totalWeeks}.`;
  const pace = i.pace ? PACE_SENTENCE[i.pace] : { text: "Pace shows after a week of weigh-ins.", tone: "neutral" as const };
  const subline = [i.phaseName ?? "", i.daysToDeadline >= 0 ? `${i.daysToDeadline} days to the June 30 check-in` : "June 30 check-in passed"].filter(Boolean);
  return { lead, number: pace.text, tone: pace.tone, subline };
}

export interface TrainInput {
  week: number | null;
  sessionsDone: number;
  sessionsPlanned: number;
  setsDone: number;
  setsPlannedWeek: number;
  todayName: string | null;
  todayLogged: boolean;
}

export function trainHeadline(i: TrainInput): Headline {
  const lead = i.week && i.week > 0 ? `Week ${i.week}.` : "This week.";
  const number = `${i.sessionsDone} of ${i.sessionsPlanned} sessions logged.`;
  const subline = [
    `${i.setsDone} of ${i.setsPlannedWeek} planned sets`,
    i.todayName ? (i.todayLogged ? `${i.todayName} logged today` : `${i.todayName} today`) : "Rest day today",
  ];
  return { lead, number, tone: i.sessionsDone >= i.sessionsPlanned ? "positive" : "neutral", subline };
}

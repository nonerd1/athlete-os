import { BEACH_DEADLINE, diffDays, type ISODate } from "./dates";
import { round } from "./stats";
import type { Checkin } from "./types";

/** Quarterly roadmap from ATHLETE_OS_PLAN.md section 3. */
export interface Phase {
  id: "q1" | "q2" | "q3" | "q4";
  name: string;
  start: ISODate;
  end: ISODate;
  focus: string;
  target: string;
}

export const PHASES: Phase[] = [
  { id: "q1", name: "Learn & calibrate", start: "2027-01-01", end: "2027-03-31", focus: "Learn the lifts, test baselines, calibrate calories, start a small deficit", target: "Baselines recorded, calories calibrated, waist measured" },
  { id: "q2", name: "Beach-season push", start: "2027-04-01", end: "2027-06-30", focus: "Same slow pace, harder lifting", target: "~167-169 lb at ~15-16% body fat" },
  { id: "q3", name: "Finish the lean-out", start: "2027-07-01", end: "2027-09-30", focus: "Finish the lean-out, then hold", target: "~165 lb at ~14% body fat" },
  { id: "q4", name: "Lean gain", start: "2027-10-01", end: "2027-12-31", focus: "Small surplus, keep body fat in the mid-teens", target: "~170 lb, body fat mid-teens" },
];

/** Check-in targets. Waist and lift targets are set after the week-1 measurements. */
export interface CheckinTarget {
  id: Checkin["id"];
  date: ISODate;
  label: string;
  weightLb: number | null;
  weightRange: string | null;
  bfPct: number | null;
  bfRange: string | null;
  note: string;
}

export const CHECKIN_TARGETS: CheckinTarget[] = [
  { id: "mar31", date: "2027-03-31", label: "Mar 31", weightLb: 174, weightRange: "~174 lb", bfPct: 20, bfRange: "~20%", note: "Baselines recorded, calories calibrated, waist measured" },
  { id: "jun30", date: "2027-06-30", label: "Jun 30", weightLb: 168, weightRange: "~167-169 lb", bfPct: 15.5, bfRange: "~15-16%", note: "Beach-season deadline: abs starting to show" },
  { id: "sep30", date: "2027-09-30", label: "Sep 30", weightLb: 165, weightRange: "~165 lb", bfPct: 14, bfRange: "~14%", note: "Sharpest look of the year" },
  { id: "dec31", date: "2027-12-31", label: "Dec 31", weightLb: 170, weightRange: "~170 lb", bfPct: null, bfRange: "mid-teens", note: "Sets the 2028 plan" },
];

/** Illustrative glide path (WEBSITE_PLAN.md 7.4), linearly interpolated between points. */
export const GLIDE_POINTS: { date: ISODate; lb: number }[] = [
  { date: "2027-01-01", lb: 180 },
  { date: "2027-03-31", lb: 174 },
  { date: "2027-06-30", lb: 168 },
  { date: "2027-09-30", lb: 165 },
  { date: "2027-12-31", lb: 170 },
];

export function glidePath(date: ISODate): number | null {
  const pts = GLIDE_POINTS;
  if (diffDays(pts[0].date, date) < 0 || diffDays(date, pts[pts.length - 1].date) < 0) return null;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const span = diffDays(a.date, b.date);
    const t = diffDays(a.date, date);
    if (t >= 0 && t <= span) return round(a.lb + ((b.lb - a.lb) * t) / span, 1);
  }
  return null;
}

export function currentPhase(date: ISODate): Phase | null {
  return PHASES.find((p) => diffDays(p.start, date) >= 0 && diffDays(date, p.end) >= 0) ?? null;
}

export function daysUntil(date: ISODate, target: ISODate = BEACH_DEADLINE): number {
  return diffDays(date, target);
}

export type CheckinStatus = "done" | "due" | "upcoming" | "missed";

/** "Due" opens 7 days before the date and stays open 7 days after. */
export function checkinStatus(target: ISODate, today: ISODate, recorded: boolean): CheckinStatus {
  if (recorded) return "done";
  const d = diffDays(today, target);
  if (d > 7) return "upcoming";
  if (d >= -7) return "due";
  return "missed";
}

/** Position of a date along the year, 0..1. */
export function yearFraction(date: ISODate): number {
  return Math.min(1, Math.max(0, diffDays("2027-01-01", date) / 364));
}

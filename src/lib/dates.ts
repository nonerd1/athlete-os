/**
 * Calendar helpers. Every date in the app is a local calendar date string
 * "YYYY-MM-DD" (no time zone drift). Sleep counts on the day you wake up.
 */

export type ISODate = string;

/** Plan facts from ATHLETE_OS_PLAN.md. */
export const PLAN_START: ISODate = "2027-01-01"; // Fri, kickoff day 1
export const WEEK_ONE_START: ISODate = "2027-01-04"; // Mon, week 1
export const PLAN_END: ISODate = "2027-12-31";
export const BEACH_DEADLINE: ISODate = "2027-06-30";

/** Fixed "today" while demo mode is on (WEBSITE_PLAN.md 3.6). */
export const DEMO_TODAY: ISODate = "2027-03-09";

const MS_PER_DAY = 86_400_000;

function toUTC(date: ISODate): number {
  const [y, m, d] = date.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function fromUTC(ms: number): ISODate {
  return new Date(ms).toISOString().slice(0, 10);
}

export function addDays(date: ISODate, days: number): ISODate {
  return fromUTC(toUTC(date) + days * MS_PER_DAY);
}

/** Whole days from `from` to `to` (positive when `to` is later). */
export function diffDays(from: ISODate, to: ISODate): number {
  return Math.round((toUTC(to) - toUTC(from)) / MS_PER_DAY);
}

/** 0 = Monday … 6 = Sunday. */
export function weekdayIndex(date: ISODate): number {
  const js = new Date(toUTC(date)).getUTCDay(); // 0 = Sunday
  return (js + 6) % 7;
}

export const WEEKDAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type WeekdayKey = (typeof WEEKDAY_KEYS)[number];
export const WEEKDAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** Monday of the week containing `date`. */
export function startOfWeek(date: ISODate): ISODate {
  return addDays(date, -weekdayIndex(date));
}

export function daysOfWeek(date: ISODate): ISODate[] {
  const monday = startOfWeek(date);
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
}

/**
 * Plan week number. Week 1 starts on WEEK_ONE_START. Days before it but on or
 * after the plan start are kickoff days (week 0). Before the plan: null.
 */
export function planWeek(date: ISODate, weekOneStart: ISODate = WEEK_ONE_START, planStart: ISODate = PLAN_START): number | null {
  if (diffDays(planStart, date) < 0) return null;
  const d = diffDays(weekOneStart, date);
  if (d < 0) return 0;
  return Math.floor(d / 7) + 1;
}

export const TOTAL_PLAN_WEEKS = 52;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS_LONG = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function formatShort(date: ISODate): string {
  const [, m, d] = date.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

export function formatWithWeekday(date: ISODate): string {
  return `${WEEKDAY_SHORT[weekdayIndex(date)]}, ${formatShort(date)}`;
}

export function formatLong(date: ISODate): string {
  return `${DAYS_LONG[weekdayIndex(date)]}, ${formatShort(date)}`;
}

export function monthIndex(date: ISODate): number {
  return Number(date.slice(5, 7)) - 1;
}

export function isoToday(): ISODate {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Inclusive list of dates from `from` to `to`. */
export function dateRange(from: ISODate, to: ISODate): ISODate[] {
  const n = diffDays(from, to);
  return Array.from({ length: Math.max(0, n + 1) }, (_, i) => addDays(from, i));
}

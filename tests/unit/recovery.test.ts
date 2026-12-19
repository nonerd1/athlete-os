import { describe, expect, it } from "vitest";
import { recoveryBand, trailingMedian, formatSleep } from "@/lib/recovery";
import type { RecoveryDay } from "@/lib/types";

const day = (date: string, hrvMs: number | null): RecoveryDay => ({ date, recoveryPct: 50, hrvMs, rhrBpm: 58, sleepMinutes: 450, strain: 8 });

describe("recovery", () => {
  it("uses Whoop's bands", () => {
    expect(recoveryBand(100)).toBe("green");
    expect(recoveryBand(67)).toBe("green");
    expect(recoveryBand(66)).toBe("yellow");
    expect(recoveryBand(34)).toBe("yellow");
    expect(recoveryBand(33)).toBe("red");
    expect(recoveryBand(0)).toBe("red");
  });
  it("needs 7 logged days before showing an HRV average, and excludes today", () => {
    const six = Array.from({ length: 6 }, (_, i) => day(`2027-03-0${i + 1}`, 60));
    expect(trailingMedian(six, "2027-03-09", (d) => d.hrvMs).value).toBeNull();
    const seven = [...six, day("2027-03-07", 70), day("2027-03-09", 999)];
    const r = trailingMedian(seven, "2027-03-09", (d) => d.hrvMs);
    expect(r.count).toBe(7);
    expect(r.value).toBe(60);
  });
  it("formats sleep", () => {
    expect(formatSleep(468)).toBe("7h 48m");
    expect(formatSleep(305)).toBe("5h 05m");
  });
});

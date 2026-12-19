import { describe, expect, it } from "vitest";
import { checkImport, dailyCsv, toJson } from "@/lib/export";
import { emptyDataset } from "@/lib/data-source";
import { generateDemoDataset } from "@/data/demo/generate";

describe("export / import check", () => {
  it("round-trips the demo dataset through the import check", () => {
    const data = generateDemoDataset();
    const r = checkImport(toJson(data));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.counts.weights).toBe(data.weights.length);
  });
  it("rejects files that are not exports", () => {
    expect(checkImport("nope").ok).toBe(false);
    expect(checkImport(JSON.stringify({ app: "x", version: 1, data: {} })).ok).toBe(false);
    expect(checkImport(JSON.stringify({ app: "athlete-os", version: 1, data: { weights: {} } })).ok).toBe(false);
  });
  it("writes one CSV row per day", () => {
    const csv = dailyCsv({ ...emptyDataset(), weights: [{ date: "2027-01-01", lb: 180 }, { date: "2027-01-03", lb: 179.4 }] });
    expect(csv.trim().split("\n")).toEqual([
      "date,weight_lb,recovery_pct,hrv_ms,rhr_bpm,sleep_min,strain,steps,kcal,protein_g,carbs_g,fat_g,fully_logged",
      "2027-01-01,180,,,,,,,,,,,",
      "2027-01-02,,,,,,,,,,,,",
      "2027-01-03,179.4,,,,,,,,,,,",
    ]);
  });
});

import { Tile, TileHeader } from "@/components/ui/Tile";

export function UnitsInfo() {
  const rows = [
    ["Weight", "pounds (lb)"],
    ["Distance", "miles (mi)"],
    ["Body measurements", "inches (in)"],
    ["Energy", "kilocalories (kcal)"],
  ];
  return (
    <Tile data-ui="settings.units-info" aria-labelledby="units-title">
      <TileHeader id="units-title" title="Units" meta={<span className="pill">Fixed</span>} />
      <dl className="divide-y divide-[var(--line)]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3 py-2 text-[length:var(--text-sm)]">
            <dt className="text-ink-2">{k}</dt>
            <dd className="text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="field-hint mt-2">Miles from steps use about 2,000 steps per mile and are labeled as estimates.</p>
    </Tile>
  );
}

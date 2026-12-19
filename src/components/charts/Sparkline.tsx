/**
 * Small line of recent history (single series, so no legend). Gaps in the data
 * break the line rather than being bridged. The last point gets an end dot.
 */
export function Sparkline({ values, width = 240, height = 48, label, reference }: {
  values: (number | null)[];
  width?: number;
  height?: number;
  label: string;
  reference?: number | null;
}) {
  const nums = values.filter((v): v is number => v != null);
  if (nums.length < 2) return <p className="text-[length:var(--text-xs)] text-ink-3">Not enough history yet</p>;
  const all = reference != null ? [...nums, reference] : nums;
  const min = Math.min(...all);
  const max = Math.max(...all);
  const pad = 5;
  const x = (i: number) => pad + (i * (width - pad * 2)) / (values.length - 1);
  const y = (v: number) => (max === min ? height / 2 : pad + ((max - v) * (height - pad * 2)) / (max - min));

  const segments: string[] = [];
  let current = "";
  values.forEach((v, i) => {
    if (v == null) {
      if (current) segments.push(current);
      current = "";
      return;
    }
    current += `${current ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
  });
  if (current) segments.push(current);
  const lastIndex = values.map((v, i) => (v == null ? -1 : i)).filter((i) => i >= 0).pop()!;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label={label}>
      {reference != null && (
        <line x1={0} x2={width} y1={y(reference)} y2={y(reference)} stroke="var(--chart-reference)" strokeWidth={1.5} strokeDasharray="6 4" opacity={0.6} vectorEffect="non-scaling-stroke" />
      )}
      {segments.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="var(--chart-1)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      ))}
      <circle cx={x(lastIndex)} cy={y(values[lastIndex]!)} r={4} fill="var(--chart-1)" stroke="var(--surface-solid, var(--ground))" strokeWidth={2} />
    </svg>
  );
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import { clsx } from "clsx";

/**
 * Progress ring, filled once on load (≤ 600 ms, skipped with reduced motion
 * through the global CSS rule). `color` is a CSS color expression from tokens.
 */
export function Ring({ value, max = 100, size = 168, stroke = 14, color, label, children, glow, dataUi }: {
  value: number | null;
  max?: number;
  size?: number;
  stroke?: number;
  color: string;
  label: string;
  children?: ReactNode;
  glow?: boolean;
  dataUi?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const frac = value == null ? 0 : Math.max(0, Math.min(1, value / max));
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(frac));
    return () => cancelAnimationFrame(id);
  }, [frac]);

  return (
    <div
      className="relative inline-grid place-items-center"
      style={{ width: size, height: size, ["--ring-color" as string]: color }}
      role="img"
      aria-label={label}
      data-ui={dataUi}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={clsx(glow && "ring-glow")} aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--ring-track)" strokeWidth={stroke} />
        {value != null && (
          <circle
            className="ring-arc"
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - shown)}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

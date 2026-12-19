"use client";

import { Popover } from "radix-ui";
import { Info } from "lucide-react";
import { Headline } from "@/components/ui/Headline";
import { Ring } from "@/components/charts/Ring";
import { useQuickAdd } from "@/components/quickadd/QuickAddContext";
import { BAND_LABEL, recoveryBand } from "@/lib/recovery";
import type { TodaySummary } from "@/lib/summary";

export function TodayHeadline({ s }: { s: TodaySummary }) {
  const { open } = useQuickAdd();
  const pct = s.recovery?.recoveryPct ?? null;
  const band = pct == null ? null : recoveryBand(pct);
  return (
    <Headline
      dataUi="today.headline"
      data={s.headline}
      colorLead
      actions={
        <button type="button" className={pct == null ? "btn btn-primary" : "btn btn-secondary"} onClick={() => open("whoop")} data-ui="today.log-whoop-btn">
          {pct == null ? "Log today's Whoop numbers" : "Update Whoop numbers"}
        </button>
      }
      aside={
        <div className="flex flex-col items-center gap-3">
          <Ring
            dataUi="today.recovery-ring"
            value={pct}
            color={band ? `var(--band-${band})` : "var(--ring-track)"}
            label={pct == null ? "Whoop recovery not logged today" : `Whoop recovery ${pct} percent, ${BAND_LABEL[band!]}`}
            glow
            size={176}
            stroke={14}
          >
            <div>
              <p className="t-stat !text-[length:var(--text-2xl)] md:!text-[2.75rem]">
                {pct == null ? "—" : pct}
                {pct != null && <span className="ml-0.5 align-top text-[length:var(--text-md)] text-ink-2">%</span>}
              </p>
              <p className="t-label mt-1">Recovery</p>
            </div>
          </Ring>
          <div className="flex items-center gap-1">
            {band && (
              <span className="pill">
                <span aria-hidden className="size-2 rounded-full" style={{ background: `var(--band-${band})` }} />
                {BAND_LABEL[band]}
              </span>
            )}
            <Popover.Root>
              <Popover.Trigger className="btn btn-ghost btn-sm" data-ui="today.recovery-info-btn">
                <Info size={16} aria-hidden />
                What is this?
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content sideOffset={8} className="sheet-pop z-50 max-w-[20rem] rounded-[var(--radius-lg)] border border-line-strong p-4 text-[length:var(--text-sm)] text-ink-2" style={{ background: "var(--sheet)", boxShadow: "var(--shadow-sheet)" }}>
                  <p className="t-sub mb-1 text-ink">Whoop recovery</p>
                  <p>This is the Recovery % from your Whoop app, typed in each morning. Athlete OS does not calculate its own score.</p>
                  <p className="mt-2">Colors follow Whoop: green 67–100, yellow 34–66, red 0–33.</p>
                  <Popover.Arrow style={{ fill: "var(--sheet)" }} />
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
          </div>
        </div>
      }
    />
  );
}

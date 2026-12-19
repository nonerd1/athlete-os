import type { ReactNode } from "react";
import { clsx } from "clsx";
import type { Headline as HeadlineData } from "@/lib/headline";

/**
 * The plain-language sentence that opens every page. The first part states the
 * situation, the second gives the number. On Today the state word is colored by
 * the recovery band (the signature move); elsewhere it stays in ink.
 */
export function Headline({ data, dataUi, aside, actions, colorLead = false }: {
  data: HeadlineData;
  dataUi: string;
  aside?: ReactNode;
  actions?: ReactNode;
  colorLead?: boolean;
}) {
  return (
    <section
      data-ui={dataUi}
      aria-labelledby={`${dataUi}-title`}
      className="glass-panel tile flex flex-col gap-6 !p-6 md:flex-row md:items-center md:justify-between md:!p-8"
    >
      <div className="min-w-0 max-w-[40rem]">
        <h1 id={`${dataUi}-title`} className="t-display">
          <span
            className={clsx(colorLead && data.band && "headline-lead")}
            style={colorLead && data.band ? ({ "--lead-color": `var(--band-${data.band})` } as React.CSSProperties) : undefined}
          >
            {data.lead}
          </span>{" "}
          <span className="text-ink">{data.number}</span>
        </h1>
        {data.subline.length > 0 && (
          <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[length:var(--text-base)] text-ink-2">
            {data.subline.map((s, i) => (
              <span key={s} className="inline-flex items-center gap-3">
                {s}
                {i < data.subline.length - 1 && <span aria-hidden className="text-ink-3">/</span>}
              </span>
            ))}
          </p>
        )}
        {actions ? <div className="mt-6 flex flex-wrap gap-2">{actions}</div> : null}
      </div>
      {aside ? <div className="shrink-0 self-center md:self-auto">{aside}</div> : null}
    </section>
  );
}

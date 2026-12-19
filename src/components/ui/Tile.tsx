import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { clsx } from "clsx";

/** The one token-driven card used everywhere (glass, calm, editorial, night come from the theme). */
export function Tile({ className, children, ...rest }: ComponentPropsWithoutRef<"section">) {
  return (
    <section className={clsx("tile", className)} {...rest}>
      {children}
    </section>
  );
}

/** Card title row: label on the left, optional status/meta on the right. */
export function TileHeader({ title, meta, id }: { title: string; meta?: ReactNode; id?: string }) {
  return (
    <header className="mb-4 flex min-h-6 items-center justify-between gap-3">
      <h2 className="t-label" id={id}>
        {title}
      </h2>
      {meta ? <div className="flex shrink-0 items-center gap-2">{meta}</div> : null}
    </header>
  );
}

import type { ReactNode } from "react";

/** Empty states teach what to do next. */
export function EmptyState({ title, body, action }: { title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2 py-2">
      <p className="t-sub">{title}</p>
      <p className="max-w-[46ch] text-[length:var(--text-sm)] text-ink-2">{body}</p>
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

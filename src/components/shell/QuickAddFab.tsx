"use client";

import { Plus } from "lucide-react";
import { useQuickAdd } from "@/components/quickadd/QuickAddContext";

export function QuickAddFab() {
  const { open } = useQuickAdd();
  return (
    <button
      type="button"
      onClick={() => open()}
      data-ui="shell.fab"
      aria-label="Add a number"
      className="btn btn-primary fixed right-4 z-40 size-14 !p-0 shadow-[var(--shadow-sheet)] md:right-8"
      style={{ bottom: "calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 1rem)" }}
    >
      <Plus size={24} aria-hidden />
    </button>
  );
}

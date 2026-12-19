"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

export type QuickTab = "meal" | "weight" | "measure" | "steps" | "whoop" | "workout";
interface QuickAddApi { open: (tab?: QuickTab) => void }

const Ctx = createContext<QuickAddApi>({ open: () => {} });
const StateCtx = createContext<{ isOpen: boolean; tab: QuickTab; setOpen: (o: boolean) => void; setTab: (t: QuickTab) => void } | null>(null);

export function QuickAddProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [tab, setTab] = useState<QuickTab>("meal");
  const open = useCallback((t?: QuickTab) => {
    if (t) setTab(t);
    setOpen(true);
  }, []);
  return (
    <Ctx.Provider value={{ open }}>
      <StateCtx.Provider value={{ isOpen, tab, setOpen, setTab }}>{children}</StateCtx.Provider>
    </Ctx.Provider>
  );
}

export const useQuickAdd = () => useContext(Ctx);
export function useQuickAddState() {
  const s = useContext(StateCtx);
  if (!s) throw new Error("QuickAddProvider missing");
  return s;
}

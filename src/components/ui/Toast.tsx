"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

interface ToastItem { id: number; message: string }
const ToastContext = createContext<(message: string) => void>(() => {});

let nextId = 1;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const show = useCallback((message: string) => {
    const id = nextId++;
    setItems((x) => [...x, { id, message }]);
    window.setTimeout(() => setItems((x) => x.filter((t) => t.id !== id)), 3200);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        aria-live="polite"
        role="status"
        className="pointer-events-none fixed inset-x-0 z-[60] flex flex-col items-center gap-2 px-4"
        style={{ bottom: "calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 5.5rem)" }}
      >
        {items.map((t) => (
          <div key={t.id} className="toast pointer-events-auto max-w-[28rem]" data-ui="shell.toast">
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

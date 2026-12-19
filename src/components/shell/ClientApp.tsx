"use client";

import type { ReactNode } from "react";
import { StoreProvider } from "@/lib/store";
import { ToastProvider } from "@/components/ui/Toast";
import { QuickAddProvider } from "@/components/quickadd/QuickAddContext";
import { QuickAddSheet } from "@/components/quickadd/QuickAddSheet";
import { Sidebar } from "./Sidebar";
import { TabBar } from "./TabBar";
import { Header } from "./Header";
import { QuickAddFab } from "./QuickAddFab";

/** App frame: store, toasts, quick-add, navigation. Server-rendered with demo defaults. */
export function ClientApp({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <ToastProvider>
        <QuickAddProvider>
          <Sidebar />
          <div className="app-main">
            <div className="mx-auto w-full max-w-[var(--content-max)] px-4 md:px-8">
              <Header />
              <main id="main" className="pt-2">{children}</main>
            </div>
          </div>
          <TabBar />
          <QuickAddFab />
          <QuickAddSheet />
        </QuickAddProvider>
      </ToastProvider>
    </StoreProvider>
  );
}

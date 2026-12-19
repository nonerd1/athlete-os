"use client";

import { Tabs } from "radix-ui";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Sub-tabs whose state lives in the URL (`?tab=`), so a link can open a tab
 * and the back button works. Other query keys are dropped on switch.
 */
export function PageTabs<T extends string>({ tabs, dataUi, label, children }: {
  tabs: { id: T; label: string }[];
  dataUi: string;
  label: string;
  children: (active: T) => ReactNode;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const raw = params.get("tab");
  const active = (tabs.find((t) => t.id === raw)?.id ?? tabs[0].id) as T;
  return (
    <Tabs.Root value={active} onValueChange={(v) => router.replace(`${pathname}?tab=${v}`, { scroll: false })}>
      <Tabs.List className="segmented" aria-label={label} data-ui={dataUi}>
        {tabs.map((t) => (
          <Tabs.Trigger key={t.id} value={t.id} className="segmented-item" data-ui={`${dataUi}.${t.id}`}>
            {t.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <Tabs.Content value={active} className="mt-4 outline-none" tabIndex={-1}>
        {children(active)}
      </Tabs.Content>
    </Tabs.Root>
  );
}

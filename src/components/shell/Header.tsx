"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatLong, formatShort, planWeek } from "@/lib/dates";
import { NAV, SETTINGS_NAV, isActive } from "./nav";
import { DemoPill } from "./DemoPill";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Header() {
  const pathname = usePathname();
  const { today, settings } = useStore();
  const page = [...NAV, SETTINGS_NAV].find((n) => isActive(pathname, n.href));
  const week = planWeek(today, settings.weekOneStart, settings.planStart);
  const weekText = week == null ? "Before the plan" : week === 0 ? "Kickoff" : `Week ${week}`;

  return (
    <header data-ui="shell.header" className="flex min-h-[var(--header-h)] items-center justify-between gap-3 pb-2 pt-[max(env(safe-area-inset-top),0.75rem)]">
      <div className="min-w-0">
        <p className="truncate text-[length:var(--text-sm)] text-ink-2">
          <span className="font-semibold text-ink max-sm:hidden">{page?.label ?? "Athlete OS"}</span>
          <span className="mx-2 text-ink-3 max-sm:hidden" aria-hidden>·</span>
          <time dateTime={today}><span className="sm:hidden">{formatShort(today)}</span><span className="max-sm:hidden">{formatLong(today)}</span></time>
          <span className="mx-2 text-ink-3" aria-hidden>·</span>
          {weekText}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <DemoPill />
        <div className="hidden lg:block">
          <ThemeSwitcher />
        </div>
        <Link href="/settings" className="btn btn-ghost btn-icon md:hidden" aria-label="Settings" data-ui="shell.header.settings-btn">
          <Settings size={20} aria-hidden />
        </Link>
      </div>
    </header>
  );
}

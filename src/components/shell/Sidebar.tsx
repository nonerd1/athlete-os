"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { NAV, SETTINGS_NAV, isActive, type NavItem } from "./nav";

function SideLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActive(pathname, item.href);
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      data-ui={`shell.sidebar.link-${item.id}`}
      aria-current={active ? "page" : undefined}
      title={item.label}
      className={clsx(
        "side-link flex min-h-[var(--tap)] items-center gap-3 rounded-[var(--radius-md)] px-3 text-[length:var(--text-base)] font-semibold transition-colors duration-[var(--dur-fast)]",
        active ? "bg-accent text-accent-ink" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
      )}
    >
      <Icon size={20} aria-hidden className="shrink-0" />
      <span className="side-label">{item.label}</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  return (
    <nav
      data-ui="shell.sidebar"
      aria-label="Main"
      className="glass-panel app-sidebar fixed inset-y-0 left-0 z-30 hidden flex-col border-r border-line md:flex"
      style={{ background: "var(--nav)" }}
    >
      <div className="side-brand flex h-[var(--header-h)] items-center gap-3 px-5">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
          <circle cx="12" cy="12" r="9" fill="none" stroke="var(--ring-track)" strokeWidth="3" />
          <circle cx="12" cy="12" r="9" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeDasharray="42 57" transform="rotate(-90 12 12)" />
        </svg>
        <span className="side-label t-sub">Athlete OS</span>
      </div>
      <div className="flex flex-1 flex-col gap-1 px-3 pt-4">
        {NAV.map((item) => (
          <SideLink key={item.id} item={item} pathname={pathname} />
        ))}
      </div>
      <div className="border-t border-line px-3 py-3">
        <SideLink item={SETTINGS_NAV} pathname={pathname} />
      </div>
    </nav>
  );
}

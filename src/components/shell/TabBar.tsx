"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { NAV, isActive } from "./nav";

export function TabBar() {
  const pathname = usePathname();
  return (
    <nav
      data-ui="shell.tabbar"
      aria-label="Main"
      className="glass-panel fixed inset-x-0 bottom-0 z-30 border-t border-line md:hidden"
      style={{ background: "var(--nav)", paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid h-[var(--tabbar-h)] grid-cols-4">
        {NAV.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                data-ui={`shell.tabbar.link-${item.id}`}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "flex h-full flex-col items-center justify-center gap-1 text-[length:var(--text-xs)] font-semibold transition-colors duration-[var(--dur-fast)]",
                  active ? "text-ink" : "text-ink-3 hover:text-ink-2",
                )}
              >
                <span className={clsx("grid h-7 w-12 place-items-center rounded-[var(--radius-pill)]", active && "bg-accent text-accent-ink")}>
                  <Icon size={20} aria-hidden />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

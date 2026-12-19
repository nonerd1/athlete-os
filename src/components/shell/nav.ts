import { CalendarRange, Dumbbell, Gauge, Settings, UtensilsCrossed, type LucideIcon } from "lucide-react";

export interface NavItem { id: "today" | "train" | "nutrition" | "plan" | "settings"; href: string; label: string; icon: LucideIcon }

export const NAV: NavItem[] = [
  { id: "today", href: "/", label: "Today", icon: Gauge },
  { id: "train", href: "/train", label: "Train", icon: Dumbbell },
  { id: "nutrition", href: "/nutrition", label: "Nutrition", icon: UtensilsCrossed },
  { id: "plan", href: "/plan", label: "Plan", icon: CalendarRange },
];

export const SETTINGS_NAV: NavItem = { id: "settings", href: "/settings", label: "Settings", icon: Settings };

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

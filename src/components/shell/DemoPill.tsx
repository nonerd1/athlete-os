"use client";

import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { useStore } from "@/lib/store";

export function DemoPill() {
  const { isDemo } = useStore();
  if (!isDemo) return null;
  return (
    <Link href="/settings#demo" className="pill pill-warning min-h-8 hover:opacity-90" data-ui="shell.header.demo-pill" title="Demo data is on. Change it in Settings.">
      <FlaskConical size={14} aria-hidden />
      Demo data
    </Link>
  );
}

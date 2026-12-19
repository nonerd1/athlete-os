import { Suspense } from "react";
import { Background } from "@/components/shell/Background";
import { ClientApp } from "@/components/shell/ClientApp";
import { ShellSkeleton } from "@/components/shell/ShellSkeleton";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:btn focus:btn-primary">
        Skip to content
      </a>
      <Background />
      <Suspense fallback={<ShellSkeleton />}>
        <ClientApp>{children}</ClientApp>
      </Suspense>
    </>
  );
}

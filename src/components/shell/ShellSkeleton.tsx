import { Skeleton } from "@/components/ui/Skeleton";

/** Server-rendered placeholder while the browser-only app starts. */
export function ShellSkeleton() {
  return (
    <div className="app-main" aria-busy="true" aria-label="Loading">
      <div className="mx-auto w-full max-w-[var(--content-max)] px-4 pt-4 md:px-8">
        <Skeleton className="mb-6 h-5 w-64" />
        <div className="tile mb-4 grid gap-4 !p-8">
          <Skeleton className="h-12 w-4/5" />
          <Skeleton className="h-12 w-3/5" />
          <Skeleton className="h-4 w-2/5" />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
          <Skeleton className="h-40" />
        </div>
      </div>
    </div>
  );
}

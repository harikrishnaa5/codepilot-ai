import { cn } from "@/lib/utils";
import type { BaseComponentProps } from "@/types";

interface SectionSkeletonProps extends BaseComponentProps {
  rows?: number;
}

export function SectionSkeleton({ className, rows = 3 }: SectionSkeletonProps) {
  return (
    <div
      className={cn("animate-pulse space-y-4 py-16 sm:py-20", className)}
      aria-hidden="true"
    >
      <div className="mx-auto h-8 w-64 rounded-lg bg-muted" />
      <div className="mx-auto h-4 w-96 max-w-full rounded bg-muted/70" />
      <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-48 rounded-xl bg-muted/50" />
        ))}
      </div>
    </div>
  );
}

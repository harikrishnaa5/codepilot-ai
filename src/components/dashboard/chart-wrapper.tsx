"use client";

import { cn } from "@/lib/utils";
import type { ChartWrapperProps } from "@/types";

export function ChartWrapper({
  title,
  description,
  className,
  children,
}: ChartWrapperProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-lg border border-border/40 bg-background/50 p-4",
        className,
      )}
    >
      <div className="mb-4 shrink-0">
        <h4 className="text-sm font-semibold">{title}</h4>
        {description && (
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="min-h-[180px] flex-1">{children}</div>
    </div>
  );
}

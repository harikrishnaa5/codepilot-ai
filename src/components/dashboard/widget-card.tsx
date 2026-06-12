"use client";

import {
  Clock,
  FileText,
  GitPullRequest,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { WidgetCardProps } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  "git-pull-request": GitPullRequest,
  "shield-check": ShieldCheck,
  "file-text": FileText,
  clock: Clock,
};

const trendStyles = {
  up: {
    icon: TrendingUp,
    className: "text-emerald-600 dark:text-emerald-400",
  },
  down: {
    icon: TrendingDown,
    className: "text-emerald-600 dark:text-emerald-400",
  },
  neutral: {
    icon: TrendingUp,
    className: "text-muted-foreground",
  },
} as const;

export function WidgetCard({ metric, className }: WidgetCardProps) {
  const Icon = iconMap[metric.icon];
  const trend = trendStyles[metric.trend];
  const TrendIcon = trend.icon;

  return (
    <div
      className={cn(
        "rounded-lg border border-border/40 bg-muted/20 p-4 transition-colors hover:bg-muted/30",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-muted-foreground">{metric.label}</p>
        {Icon && (
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
            <Icon className="size-3.5" />
          </span>
        )}
      </div>
      <p className="mt-2 text-2xl font-bold tracking-tight">{metric.value}</p>
      <p className={cn("mt-1 flex items-center gap-1 text-xs font-medium", trend.className)}>
        <TrendIcon className="size-3" />
        {metric.change}
      </p>
    </div>
  );
}

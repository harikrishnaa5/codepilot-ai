"use client";

import {
  FileText,
  GitPullRequest,
  Search,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { FeatureCardProps } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  "git-pull-request": GitPullRequest,
  "file-text": FileText,
  users: Users,
  search: Search,
};

export function FeatureCard({ feature, className }: FeatureCardProps) {
  const Icon = iconMap[feature.icon];
  const isLarge = feature.bentoSize === "large";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-all duration-300",
        "hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex flex-1 flex-col">
        {Icon && (
          <span
            className={cn(
              "flex shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary",
              isLarge ? "size-12" : "size-10",
            )}
          >
            <Icon className={cn(isLarge ? "size-6" : "size-5")} />
          </span>
        )}

        <h3
          className={cn(
            "mt-4 font-semibold tracking-tight",
            isLarge ? "text-xl sm:text-2xl" : "text-lg",
          )}
        >
          {feature.title}
        </h3>

        <p
          className={cn(
            "mt-2 text-muted-foreground",
            isLarge ? "text-sm sm:text-base" : "text-sm",
          )}
        >
          {feature.description}
        </p>

        {feature.highlights && feature.highlights.length > 0 && (
          <ul
            className={cn(
              "mt-auto flex flex-wrap gap-2 pt-4",
              isLarge && "sm:pt-6",
            )}
          >
            {feature.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border border-border/60 bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

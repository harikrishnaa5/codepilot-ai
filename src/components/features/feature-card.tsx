import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { FeatureCardProps } from "@/types";

export function FeatureCard({ feature, className }: FeatureCardProps) {
  const Icon = getIcon(feature.icon);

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
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>

        <h3 className="mt-4 text-lg font-semibold tracking-tight">{feature.title}</h3>

        <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>

        {feature.highlights && feature.highlights.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-4">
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

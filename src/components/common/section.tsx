import { cn } from "@/lib/utils";
import type { SectionProps } from "@/types";

const variantClasses: Record<NonNullable<SectionProps["variant"]>, string> = {
  default: "",
  muted: "bg-muted/40",
  gradient:
    "bg-gradient-to-b from-primary/5 via-transparent to-transparent dark:from-primary/10",
};

export function Section({
  as: Component = "section",
  id,
  variant = "default",
  labelledBy,
  className,
  children,
}: SectionProps) {
  return (
    <Component
      id={id}
      aria-labelledby={labelledBy ?? (id ? `${id}-heading` : undefined)}
      className={cn("relative py-16 sm:py-20 lg:py-24", variantClasses[variant], className)}
    >
      {children}
    </Component>
  );
}

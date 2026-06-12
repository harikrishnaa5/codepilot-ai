import { Animate } from "@/components/common/animate";
import { cn } from "@/lib/utils";
import type { SectionHeaderProps } from "@/types";

export function SectionHeader({
  title,
  description,
  align = "center",
  as: Heading = "h2",
  headingId,
  className,
  children,
}: SectionHeaderProps) {
  return (
    <Animate
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Heading
        id={headingId}
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-muted-foreground">{description}</p>
      )}
      {children}
    </Animate>
  );
}

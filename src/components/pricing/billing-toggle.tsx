"use client";

import { cn } from "@/lib/utils";
import type { BaseComponentProps, BillingInterval } from "@/types";

interface BillingToggleProps extends BaseComponentProps {
  interval: BillingInterval;
  onChange: (interval: BillingInterval) => void;
  discountPercent?: number;
}

export function BillingToggle({
  interval,
  onChange,
  discountPercent = 20,
  className,
}: BillingToggleProps) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3", className)}
      role="group"
      aria-label="Billing interval"
    >
      <button
        type="button"
        onClick={() => onChange("monthly")}
        className={cn(
          "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
          interval === "monthly"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
        aria-pressed={interval === "monthly"}
      >
        Monthly
      </button>
      <button
        type="button"
        onClick={() => onChange("yearly")}
        className={cn(
          "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
          interval === "yearly"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground",
        )}
        aria-pressed={interval === "yearly"}
      >
        Yearly
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-[10px] font-semibold",
            interval === "yearly"
              ? "bg-primary-foreground/20 text-primary-foreground"
              : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
          )}
        >
          Save {discountPercent}%
        </span>
      </button>
    </div>
  );
}

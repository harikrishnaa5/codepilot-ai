import { Check, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { BillingInterval, PricingCardProps } from "@/types";

function formatPrice(plan: PricingCardProps["plan"], interval: BillingInterval): string {
  if (plan.priceLabel) return plan.priceLabel;

  const price = interval === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
  if (price === null) return "Custom";
  if (price === 0) return "Free";

  return `$${price}`;
}

function getPriceSuffix(plan: PricingCardProps["plan"], interval: BillingInterval): string {
  if (plan.priceLabel || plan.monthlyPrice === null) return "";
  if (plan.monthlyPrice === 0) return "";
  return interval === "monthly" ? "/month" : "/month, billed yearly";
}

function getCtaHref(planId: string): string {
  if (planId === "enterprise") return "#cta";
  return "#pricing";
}

export function PricingCard({ plan, interval, className }: PricingCardProps) {
  const price = formatPrice(plan, interval);
  const suffix = getPriceSuffix(plan, interval);

  return (
    <Card
      hover={!plan.recommended}
      className={cn(
        "relative flex h-full flex-col transition-all duration-300",
        plan.recommended &&
          "border-primary/40 shadow-lg shadow-primary/10 ring-1 ring-primary/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15",
        className,
      )}
    >
      {plan.recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-violet-600 px-3 py-1 text-xs font-semibold text-primary-foreground shadow-md">
            <Sparkles className="size-3" aria-hidden="true" />
            Recommended
          </span>
        </div>
      )}

      <CardHeader className={cn(plan.recommended && "pt-8")}>
        <CardTitle className="text-xl">{plan.name}</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold tracking-tight">{price}</span>
          {suffix && (
            <span className="ml-1 text-sm text-muted-foreground">{suffix}</span>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <ul className="space-y-3" aria-label={`${plan.name} plan features`}>
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm">
              <Check
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button variant={plan.ctaVariant} className="w-full" size="lg" asChild>
          <Link href={getCtaHref(plan.id)}>{plan.cta}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

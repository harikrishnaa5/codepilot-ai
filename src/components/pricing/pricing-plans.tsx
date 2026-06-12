"use client";

import { useState } from "react";
import {
  Animate,
  AnimateItem,
  AnimateStagger,
} from "@/components/common";
import { BillingToggle, PricingCard } from "@/components/pricing";
import {
  PRICING_PLANS,
  YEARLY_DISCOUNT_PERCENT,
} from "@/constants/pricing";
import type { BillingInterval } from "@/types";

export function PricingPlans() {
  const [interval, setInterval] = useState<BillingInterval>("monthly");

  return (
    <>
      <Animate delay={0.05} className="mt-10">
        <BillingToggle
          interval={interval}
          onChange={setInterval}
          discountPercent={YEARLY_DISCOUNT_PERCENT}
        />
      </Animate>

      <AnimateStagger className="mt-8 grid gap-6 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => (
          <AnimateItem key={plan.id}>
            <PricingCard plan={plan} interval={interval} />
          </AnimateItem>
        ))}
      </AnimateStagger>
    </>
  );
}

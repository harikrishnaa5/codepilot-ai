import type { BillingInterval, PricingPlan } from "@/types";

export const PRICING_SECTION = {
  id: "pricing",
  title: "Simple, transparent pricing",
  description: "Start free. Scale as your team grows. No hidden fees.",
} as const;

export const BILLING_INTERVALS: BillingInterval[] = ["monthly", "yearly"];

export const YEARLY_DISCOUNT_PERCENT = 20;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For solo developers exploring AI-assisted coding.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    priceLabel: "Free forever",
    cta: "Get started",
    ctaVariant: "outline",
    features: [
      "Up to 50 AI reviews/month",
      "Basic documentation generation",
      "Single repository",
      "Community support",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For individuals and small teams shipping fast.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    cta: "Start free trial",
    ctaVariant: "gradient",
    recommended: true,
    features: [
      "Unlimited AI code reviews",
      "Full documentation suite",
      "Up to 10 repositories",
      "Team insights dashboard",
      "Smart search across codebase",
      "Priority email support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For organizations with advanced security needs.",
    monthlyPrice: null,
    yearlyPrice: null,
    priceLabel: "Custom",
    cta: "Book demo",
    ctaVariant: "outline",
    features: [
      "Unlimited everything",
      "SSO & SAML authentication",
      "Custom AI model fine-tuning",
      "Dedicated account manager",
      "SLA & compliance reporting",
      "On-premise deployment option",
    ],
  },
];

import type { Testimonial } from "@/types";

export const TESTIMONIALS_SECTION = {
  id: "testimonials",
  title: "Loved by engineering teams",
  description:
    "See why developers and engineering leaders choose CodePilot AI to ship better code, faster.",
} as const;

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "sarah-chen",
    quote:
      "CodePilot cut our PR review time in half. The AI catches edge cases our team used to miss, and the documentation generator saved us weeks of work.",
    author: "Sarah Chen",
    role: "Staff Engineer",
    company: "Vercel",
    avatar: { initials: "SC", color: "from-violet-500 to-indigo-500" },
  },
  {
    id: "marcus-johnson",
    quote:
      "We evaluated three AI coding tools. CodePilot was the only one that understood our monorepo structure and gave actionable, context-aware feedback.",
    author: "Marcus Johnson",
    role: "Engineering Manager",
    company: "Stripe",
    avatar: { initials: "MJ", color: "from-emerald-500 to-teal-500" },
  },
  {
    id: "priya-sharma",
    quote:
      "The team insights dashboard changed how we run sprint planning. We finally have visibility into code quality trends across all our services.",
    author: "Priya Sharma",
    role: "VP of Engineering",
    company: "Notion",
    avatar: { initials: "PS", color: "from-orange-500 to-rose-500" },
  },
  {
    id: "alex-rivera",
    quote:
      "Smart search alone is worth the subscription. I find functions across 200+ repos in seconds with natural language queries.",
    author: "Alex Rivera",
    role: "Senior Developer",
    company: "GitHub",
    avatar: { initials: "AR", color: "from-blue-500 to-cyan-500" },
  },
  {
    id: "emily-watson",
    quote:
      "Onboarding new engineers used to take months. With auto-generated docs and AI reviews, our juniors are productive in weeks.",
    author: "Emily Watson",
    role: "Tech Lead",
    company: "Linear",
    avatar: { initials: "EW", color: "from-pink-500 to-purple-500" },
  },
  {
    id: "david-kim",
    quote:
      "Enterprise SSO and compliance reporting sealed the deal for our security team. CodePilot fits seamlessly into our workflow.",
    author: "David Kim",
    role: "Director of Platform",
    company: "Datadog",
    avatar: { initials: "DK", color: "from-amber-500 to-orange-500" },
  },
];

import type { FAQItem } from "@/types";

export const FAQ_SECTION = {
  id: "faq",
  title: "Frequently asked questions",
  description: "Everything you need to know about CodePilot AI.",
} as const;

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "how-it-works",
    question: "How does CodePilot AI integrate with my workflow?",
    answer:
      "CodePilot connects to your Git provider (GitHub, GitLab, Bitbucket) and IDE via our extensions. It analyzes pull requests, generates documentation, and provides insights without disrupting your existing tools.",
  },
  {
    id: "data-security",
    question: "Is my code data secure?",
    answer:
      "Yes. All code is encrypted in transit and at rest. We never train models on your proprietary code without explicit consent. Enterprise plans include SOC 2 compliance, SSO, and on-premise deployment options.",
  },
  {
    id: "free-trial",
    question: "What's included in the free trial?",
    answer:
      "The Pro plan includes a 14-day free trial with full access to unlimited AI reviews, documentation generation, team insights, and smart search. No credit card required to start.",
  },
  {
    id: "team-size",
    question: "Can I use CodePilot with a large team?",
    answer:
      "Absolutely. The Pro plan supports up to 10 repositories and unlimited team members. For larger organizations, our Enterprise plan offers custom limits, dedicated support, and advanced security features.",
  },
  {
    id: "cancel-anytime",
    question: "Can I cancel or change plans anytime?",
    answer:
      "Yes. You can upgrade, downgrade, or cancel your subscription at any time from your dashboard. Changes take effect at the start of your next billing cycle.",
  },
  {
    id: "ai-accuracy",
    question: "How accurate are the AI code reviews?",
    answer:
      "CodePilot uses context-aware models trained on best practices across dozens of languages. In benchmarks, it catches 94% of common issues with a false-positive rate under 8%. You can customize rules to match your team's standards.",
  },
];

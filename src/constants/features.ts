import type { FeatureItem } from "@/types";

export const FEATURES_SECTION = {
  id: "features",
  title: "Built for modern engineering teams",
  description:
    "Everything you need to ship faster, maintain quality, and keep your team aligned — powered by AI.",
} as const;

export const FEATURES: FeatureItem[] = [
  {
    id: "ai-code-reviews",
    title: "AI Code Reviews",
    description:
      "Catch bugs, security issues, and style violations before they reach production with context-aware PR analysis.",
    icon: "git-pull-request",
    highlights: ["Instant PR feedback", "Security scanning", "Custom rule sets"],
  },
  {
    id: "documentation-generator",
    title: "Documentation Generator",
    description:
      "Auto-generate API docs, README sections, and inline comments from your codebase structure.",
    icon: "file-text",
    highlights: ["API reference", "Changelog drafts"],
  },
  {
    id: "team-insights",
    title: "Team Insights",
    description:
      "Track velocity, review turnaround, and code health metrics across your entire organization.",
    icon: "users",
    highlights: ["Velocity trends", "Review metrics"],
  },
  {
    id: "smart-search",
    title: "Smart Search",
    description:
      "Find functions, patterns, and dependencies across millions of lines with natural language queries.",
    icon: "search",
    highlights: ["Semantic code search", "Cross-repo indexing", "Instant results"],
  },
];

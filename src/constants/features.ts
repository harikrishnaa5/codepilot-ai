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
    bentoSize: "large",
    highlights: ["Instant PR feedback", "Security scanning", "Custom rule sets"],
  },
  {
    id: "documentation-generator",
    title: "Documentation Generator",
    description:
      "Auto-generate API docs, README sections, and inline comments from your codebase structure.",
    icon: "file-text",
    bentoSize: "medium",
    highlights: ["API reference", "Changelog drafts"],
  },
  {
    id: "team-insights",
    title: "Team Insights",
    description:
      "Track velocity, review turnaround, and code health metrics across your entire organization.",
    icon: "users",
    bentoSize: "medium",
    highlights: ["Velocity trends", "Review metrics"],
  },
  {
    id: "smart-search",
    title: "Smart Search",
    description:
      "Find functions, patterns, and dependencies across millions of lines with natural language queries.",
    icon: "search",
    bentoSize: "wide",
    highlights: ["Semantic code search", "Cross-repo indexing", "Instant results"],
  },
];

export const BENTO_GRID_CLASSES: Record<FeatureItem["bentoSize"], string> = {
  large: "md:col-span-2 md:row-span-2 lg:col-span-3 lg:row-span-2",
  medium: "md:col-span-1 lg:col-span-3",
  wide: "md:col-span-2 lg:col-span-6",
  tall: "md:col-span-1 md:row-span-2 lg:col-span-2 lg:row-span-2",
};

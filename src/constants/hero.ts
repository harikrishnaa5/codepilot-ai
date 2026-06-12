export const HERO_CONTENT = {
  badge: "AI-Powered Development Assistant",
  headline: "Build Better Software with AI",
  headlineAccent: "AI",
  subheadline:
    "Accelerate development with intelligent code reviews, documentation generation, and AI-powered insights.",
} as const;

export const HERO_BUTTONS = [
  {
    id: "trial",
    label: "Start Free Trial",
    href: "#pricing",
    variant: "primary" as const,
    icon: "arrow-right",
  },
  {
    id: "demo",
    label: "Watch Demo",
    href: "#demo",
    variant: "secondary" as const,
    icon: "play",
  },
] as const;

export const HERO_STATS = [
  { id: "teams", label: "Teams onboarded", value: "2,400+" },
  { id: "reviews", label: "Code reviews", value: "1.2M+" },
  { id: "uptime", label: "Platform uptime", value: "99.9%" },
] as const;

export const FLOATING_CARDS = [
  {
    id: "quality",
    title: "Code Quality",
    value: "98%",
    description: "Average score improvement",
    icon: "shield-check",
    position: "top-left" as const,
    animationDelay: 0,
  },
  {
    id: "docs",
    title: "Docs Generated",
    value: "12.4k",
    description: "This month",
    icon: "file-text",
    position: "top-right" as const,
    animationDelay: 0.15,
  },
  {
    id: "productivity",
    title: "Productivity",
    value: "+47%",
    description: "Team velocity gain",
    icon: "trending-up",
    position: "bottom-left" as const,
    animationDelay: 0.3,
  },
  {
    id: "reviews",
    title: "PR Reviews",
    value: "342",
    description: "Automated today",
    icon: "git-pull-request",
    position: "bottom-right" as const,
    animationDelay: 0.45,
  },
] as const;

export const HERO_DASHBOARD = {
  title: "CodePilot Dashboard",
  status: "All systems operational",
  metrics: [
    { label: "Active Projects", value: "24" },
    { label: "Issues Resolved", value: "156" },
    { label: "Coverage", value: "94.2%" },
  ],
  activity: [
    { action: "Documentation generated", target: "api/auth.ts", time: "2m ago" },
    { action: "Code review completed", target: "PR #847", time: "5m ago" },
    { action: "Refactor suggested", target: "utils/parser.ts", time: "12m ago" },
  ],
} as const;

export const FLOATING_CARD_POSITIONS = {
  "top-left":
    "top-[6%] left-[0%] sm:top-[10%] sm:left-[2%] lg:left-[6%] xl:left-[10%]",
  "top-right":
    "top-[4%] right-[0%] sm:top-[8%] sm:right-[2%] lg:right-[6%] xl:right-[10%]",
  "bottom-left":
    "bottom-[8%] left-[0%] sm:bottom-[12%] sm:left-[2%] lg:left-[6%] xl:left-[10%]",
  "bottom-right":
    "bottom-[6%] right-[0%] sm:bottom-[10%] sm:right-[2%] lg:right-[6%] xl:right-[10%]",
} as const;

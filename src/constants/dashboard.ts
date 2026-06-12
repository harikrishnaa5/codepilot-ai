import type {
  ChartSeries,
  DashboardMetric,
  DashboardNavItem,
} from "@/types";

export const DASHBOARD_PREVIEW_SECTION = {
  id: "dashboard",
  title: "Your command center",
  description:
    "Monitor code quality, team velocity, and AI-assisted workflows from a single unified dashboard.",
} as const;

export const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = [
  { id: "overview", label: "Overview", icon: "layout-dashboard", active: true },
  { id: "reviews", label: "Reviews", icon: "git-pull-request" },
  { id: "docs", label: "Documentation", icon: "file-text" },
  { id: "insights", label: "Insights", icon: "bar-chart-3" },
  { id: "search", label: "Search", icon: "search" },
  { id: "settings", label: "Settings", icon: "settings" },
];

export const DASHBOARD_METRICS: DashboardMetric[] = [
  {
    id: "prs-reviewed",
    label: "PRs Reviewed",
    value: "1,284",
    change: "+12.5%",
    trend: "up",
    icon: "git-pull-request",
  },
  {
    id: "issues-caught",
    label: "Issues Caught",
    value: "342",
    change: "+8.2%",
    trend: "up",
    icon: "shield-check",
  },
  {
    id: "docs-generated",
    label: "Docs Generated",
    value: "89",
    change: "+24.1%",
    trend: "up",
    icon: "file-text",
  },
  {
    id: "avg-review-time",
    label: "Avg Review Time",
    value: "4.2m",
    change: "-18.3%",
    trend: "down",
    icon: "clock",
  },
];

export const REVIEW_ACTIVITY_DATA: ChartSeries[] = [
  { name: "Mon", reviews: 42, issues: 12 },
  { name: "Tue", reviews: 58, issues: 18 },
  { name: "Wed", reviews: 45, issues: 14 },
  { name: "Thu", reviews: 72, issues: 22 },
  { name: "Fri", reviews: 65, issues: 19 },
  { name: "Sat", reviews: 28, issues: 8 },
  { name: "Sun", reviews: 22, issues: 6 },
];

export const CODE_QUALITY_DATA: ChartSeries[] = [
  { name: "Week 1", score: 78 },
  { name: "Week 2", score: 82 },
  { name: "Week 3", score: 85 },
  { name: "Week 4", score: 91 },
  { name: "Week 5", score: 88 },
  { name: "Week 6", score: 94 },
];

export const CHART_COLORS = {
  primary: "oklch(0.488 0.243 264)",
  secondary: "oklch(0.623 0.214 259)",
  accent: "oklch(0.55 0.2 280)",
  muted: "oklch(0.556 0.02 265 / 40%)",
  grid: "oklch(0.922 0.01 265 / 50%)",
  gridDark: "oklch(1 0 0 / 8%)",
} as const;

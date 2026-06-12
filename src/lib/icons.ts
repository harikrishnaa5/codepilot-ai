import {
  ArrowRight,
  BarChart3,
  Clock,
  FileText,
  GitPullRequest,
  LayoutDashboard,
  Play,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export const ICONS = {
  "arrow-right": ArrowRight,
  "bar-chart-3": BarChart3,
  clock: Clock,
  "file-text": FileText,
  "git-pull-request": GitPullRequest,
  "layout-dashboard": LayoutDashboard,
  play: Play,
  search: Search,
  settings: Settings,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
  users: Users,
} as const;

export type IconName = keyof typeof ICONS;

export function getIcon(name: IconName): LucideIcon {
  return ICONS[name];
}

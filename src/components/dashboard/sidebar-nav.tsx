"use client";

import {
  BarChart3,
  FileText,
  GitPullRequest,
  LayoutDashboard,
  Search,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { BaseComponentProps, DashboardNavItem } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  "git-pull-request": GitPullRequest,
  "file-text": FileText,
  "bar-chart-3": BarChart3,
  search: Search,
  settings: Settings,
};

interface SidebarNavProps extends BaseComponentProps {
  items: DashboardNavItem[];
  collapsed?: boolean;
}

export function SidebarNav({ items, collapsed = false, className }: SidebarNavProps) {
  return (
    <nav className={cn("flex flex-col gap-1", className)} aria-label="Dashboard navigation">
      {items.map((item) => {
        const Icon = iconMap[item.icon];

        return (
          <button
            key={item.id}
            type="button"
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
              item.active
                ? "bg-primary/10 text-primary"
                : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              collapsed && "justify-center px-2",
            )}
            aria-current={item.active ? "page" : undefined}
          >
            {Icon && <Icon className="size-4 shrink-0" />}
            {!collapsed && <span className="truncate">{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}

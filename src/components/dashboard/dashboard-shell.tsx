"use client";

import {
  BarChart3,
  Bell,
  Bot,
  FileText,
  GitPullRequest,
  LayoutDashboard,
  Search,
  type LucideIcon,
} from "lucide-react";
import { DASHBOARD_METRICS, DASHBOARD_NAV_ITEMS } from "@/constants/dashboard";
import { cn } from "@/lib/utils";
import type { BaseComponentProps } from "@/types";
import { ActivityChart, QualityChart } from "./analytics-charts";
import { SidebarNav } from "./sidebar-nav";
import { WidgetCard } from "./widget-card";

const mobileIconMap: Record<string, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  "git-pull-request": GitPullRequest,
  "file-text": FileText,
  "bar-chart-3": BarChart3,
};

interface DashboardShellProps extends BaseComponentProps {
  showHeader?: boolean;
}

export function DashboardShell({ className, showHeader = true }: DashboardShellProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/60 bg-card shadow-xl shadow-primary/5",
        className,
      )}
    >
      <div className="flex min-h-[480px] flex-col lg:min-h-[520px] lg:flex-row">
        <aside className="hidden w-52 shrink-0 border-b border-border/40 bg-muted/20 p-4 lg:block lg:border-b-0 lg:border-r">
          <div className="mb-6 flex items-center gap-2 px-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Bot className="size-4" />
            </span>
            <span className="text-sm font-semibold">CodePilot</span>
          </div>
          <SidebarNav items={DASHBOARD_NAV_ITEMS} />
        </aside>

        <div className="flex flex-1 flex-col">
          {showHeader && <DashboardHeader />}

          <div className="flex-1 space-y-4 p-4 sm:p-6">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {DASHBOARD_METRICS.map((metric) => (
                <WidgetCard key={metric.id} metric={metric} />
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <ActivityChart />
              <QualityChart />
            </div>
          </div>
        </div>
      </div>

      <MobileNavBar />
    </div>
  );
}

function DashboardHeader() {
  return (
    <header className="flex items-center justify-between border-b border-border/40 px-4 py-3 sm:px-6">
      <div>
        <h3 className="text-sm font-semibold sm:text-base">Overview</h3>
        <p className="text-xs text-muted-foreground">Last updated just now</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex size-8 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
          aria-label="Search dashboard"
        >
          <Search className="size-4" />
        </button>
        <button
          type="button"
          className="relative flex size-8 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-primary" />
        </button>
      </div>
    </header>
  );
}

function MobileNavBar() {
  const mobileItems = DASHBOARD_NAV_ITEMS.slice(0, 4);

  return (
    <nav
      className="flex border-t border-border/40 bg-muted/20 lg:hidden"
      aria-label="Mobile dashboard navigation"
    >
      {mobileItems.map((item) => {
        const Icon = mobileIconMap[item.icon] ?? Search;

        return (
          <button
            key={item.id}
            type="button"
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-3 text-[10px] font-medium",
              item.active ? "text-primary" : "text-muted-foreground",
            )}
          >
            <Icon className="size-4" />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

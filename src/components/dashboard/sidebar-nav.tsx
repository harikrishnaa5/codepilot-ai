"use client";

import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { BaseComponentProps, DashboardNavItem } from "@/types";

interface SidebarNavProps extends BaseComponentProps {
  items: DashboardNavItem[];
  collapsed?: boolean;
}

export function SidebarNav({ items, collapsed = false, className }: SidebarNavProps) {
  return (
    <nav className={cn("flex flex-col gap-1", className)} aria-label="Dashboard navigation">
      {items.map((item) => {
        const Icon = getIcon(item.icon);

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
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}

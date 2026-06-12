"use client";

import {
  Activity,
  FileText,
  GitPullRequest,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { FLOATING_CARDS, FLOATING_CARD_POSITIONS, HERO_DASHBOARD } from "@/constants/hero";
import { defaultTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { FloatingCardsProps } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  "shield-check": ShieldCheck,
  "file-text": FileText,
  "trending-up": TrendingUp,
  "git-pull-request": GitPullRequest,
};

const floatAnimations = [
  "animate-float",
  "animate-float-delayed",
  "animate-float-slow",
  "animate-float",
] as const;

export function FloatingCards({ className }: FloatingCardsProps) {
  return (
    <>
      <div
        className={cn(
          "pointer-events-none absolute inset-0 hidden md:block",
          className,
        )}
      >
        {FLOATING_CARDS.map((card, index) => (
          <FloatingCardItem
            key={card.id}
            card={card}
            className={cn(
              "absolute w-[180px] lg:w-[200px]",
              FLOATING_CARD_POSITIONS[card.position],
              floatAnimations[index % floatAnimations.length],
            )}
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">
        {FLOATING_CARDS.map((card) => (
          <FloatingCardItem key={card.id} card={card} />
        ))}
      </div>
    </>
  );
}

interface FloatingCardItemProps {
  card: (typeof FLOATING_CARDS)[number];
  className?: string;
}

function FloatingCardItem({ card, className }: FloatingCardItemProps) {
  const Icon = iconMap[card.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        ...defaultTransition,
        delay: 0.6 + card.animationDelay,
        duration: 0.6,
      }}
      className={className}
    >
      <div className="glass-card p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
            <p className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              {card.value}
            </p>
          </div>
          {Icon && (
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-4" />
            </span>
          )}
        </div>
        {card.description && (
          <p className="mt-2 text-xs text-muted-foreground">{card.description}</p>
        )}
      </div>
    </motion.div>
  );
}

interface DashboardPreviewProps {
  className?: string;
}

export function DashboardPreview({ className }: DashboardPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ ...defaultTransition, delay: 0.5, duration: 0.7 }}
      className={cn("relative mx-auto w-full max-w-3xl", className)}
    >
      <div className="glass-card overflow-hidden p-1">
        <div className="rounded-lg border border-border/40 bg-card/80 p-4 sm:p-6">
          <DashboardHeader />
          <DashboardMetrics />
          <DashboardActivity />
        </div>
      </div>

      <div className="absolute -inset-px -z-10 rounded-xl bg-gradient-to-b from-primary/20 via-transparent to-transparent opacity-60 blur-sm" />
    </motion.div>
  );
}

function DashboardHeader() {
  return (
    <div className="flex items-center justify-between border-b border-border/50 pb-4">
      <div className="flex items-center gap-3">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
          <Activity className="size-4 text-primary" />
        </span>
        <div>
          <p className="text-sm font-semibold">{HERO_DASHBOARD.title}</p>
          <p className="text-xs text-muted-foreground">Real-time insights</p>
        </div>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
        Live
      </span>
    </div>
  );
}

function DashboardMetrics() {
  return (
    <div className="mt-4 grid grid-cols-3 gap-3">
      {HERO_DASHBOARD.metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-lg border border-border/40 bg-muted/30 px-3 py-3 text-center"
        >
          <p className="text-lg font-bold sm:text-xl">{metric.value}</p>
          <p className="mt-0.5 text-[10px] text-muted-foreground sm:text-xs">
            {metric.label}
          </p>
        </div>
      ))}
    </div>
  );
}

function DashboardActivity() {
  return (
    <div className="mt-4 space-y-2">
      <p className="text-xs font-medium text-muted-foreground">Recent Activity</p>
      {HERO_DASHBOARD.activity.map((item) => (
        <div
          key={item.target}
          className="flex items-center justify-between rounded-lg border border-border/30 bg-background/50 px-3 py-2.5"
        >
          <div className="min-w-0">
            <p className="truncate text-xs font-medium sm:text-sm">{item.action}</p>
            <p className="truncate text-xs text-muted-foreground">{item.target}</p>
          </div>
          <span className="ml-3 shrink-0 text-[10px] text-muted-foreground sm:text-xs">
            {item.time}
          </span>
        </div>
      ))}
    </div>
  );
}

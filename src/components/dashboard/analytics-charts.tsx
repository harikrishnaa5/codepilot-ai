"use client";

import { useTheme } from "next-themes";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CHART_COLORS,
  CODE_QUALITY_DATA,
  REVIEW_ACTIVITY_DATA,
} from "@/constants/dashboard";
import { useMounted } from "@/hooks/use-mounted";
import type { ChartSeries } from "@/types";
import { ChartWrapper } from "./chart-wrapper";

function useChartTheme() {
  const mounted = useMounted();
  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  return {
    grid: isDark ? CHART_COLORS.gridDark : CHART_COLORS.grid,
    tick: isDark ? "oklch(0.708 0.02 265)" : "oklch(0.556 0.02 265)",
    tooltipBg: isDark ? "oklch(0.17 0.025 265)" : "oklch(1 0 0)",
    tooltipBorder: isDark ? "oklch(1 0 0 / 10%)" : "oklch(0.922 0.01 265)",
  };
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  const theme = useChartTheme();

  if (!active || !payload?.length) return null;

  return (
    <div
      className="rounded-lg border px-3 py-2 text-xs shadow-lg"
      style={{
        backgroundColor: theme.tooltipBg,
        borderColor: theme.tooltipBorder,
      }}
    >
      <p className="mb-1 font-medium">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }}>
          {entry.name}: {entry.value}
        </p>
      ))}
    </div>
  );
}

interface ActivityChartProps {
  data?: ChartSeries[];
}

export function ActivityChart({ data = REVIEW_ACTIVITY_DATA }: ActivityChartProps) {
  const theme = useChartTheme();

  return (
    <ChartWrapper
      title="Review Activity"
      description="PRs reviewed and issues caught this week"
    >
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: theme.tick, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: theme.tick, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: CHART_COLORS.muted }} />
          <Bar
            dataKey="reviews"
            name="Reviews"
            fill={CHART_COLORS.primary}
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
          <Bar
            dataKey="issues"
            name="Issues"
            fill={CHART_COLORS.secondary}
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

interface QualityChartProps {
  data?: ChartSeries[];
}

export function QualityChart({ data = CODE_QUALITY_DATA }: QualityChartProps) {
  const theme = useChartTheme();

  return (
    <ChartWrapper
      title="Code Quality Score"
      description="Weekly quality trend across your repositories"
    >
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="qualityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={CHART_COLORS.primary} stopOpacity={0.3} />
              <stop offset="100%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.grid} vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: theme.tick, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[60, 100]}
            tick={{ fill: theme.tick, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<ChartTooltip />} />
          <Area
            type="monotone"
            dataKey="score"
            name="Score"
            stroke={CHART_COLORS.primary}
            strokeWidth={2}
            fill="url(#qualityGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
}

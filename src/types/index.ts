import type { ReactNode } from "react";
import type { IconName } from "@/lib/icons";

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLink[];
}

export type AnimationVariant =
  | "fadeIn"
  | "fadeInUp"
  | "fadeInDown"
  | "fadeInLeft"
  | "fadeInRight"
  | "scaleIn"
  | "slideInUp";

export interface AnimationProps {
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

export interface SectionProps extends BaseComponentProps {
  id?: string;
  as?: "section" | "div";
  variant?: "default" | "muted" | "gradient";
  labelledBy?: string;
}

export interface ContainerProps extends BaseComponentProps {
  as?: "div" | "main" | "article";
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export type HeroButtonVariant = "primary" | "secondary";

export interface HeroButton {
  id: string;
  label: string;
  href: string;
  variant: HeroButtonVariant;
  icon?: IconName;
}

export type FloatingCardPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export interface FloatingCardData {
  id: string;
  title: string;
  value: string;
  description?: string;
  icon: IconName;
  position: FloatingCardPosition;
  animationDelay: number;
}

export interface HeroButtonsProps {
  className?: string;
}

export interface BackgroundEffectsProps {
  className?: string;
}

export interface FloatingCardsProps {
  className?: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  highlights?: string[];
}

export interface FeatureCardProps extends BaseComponentProps {
  feature: FeatureItem;
}

export interface DemoPrompt {
  id: string;
  label: string;
  prompt: string;
  response: string;
}

export type MetricTrend = "up" | "down" | "neutral";

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: IconName;
  active?: boolean;
}

export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: MetricTrend;
  icon: IconName;
}

export interface ChartSeries {
  name: string;
  [key: string]: string | number;
}

export interface ChartWrapperProps extends BaseComponentProps {
  title: string;
  description?: string;
}

export interface WidgetCardProps extends BaseComponentProps {
  metric: DashboardMetric;
}

export type BillingInterval = "monthly" | "yearly";

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  priceLabel?: string;
  cta: string;
  ctaVariant: "default" | "outline" | "gradient";
  recommended?: boolean;
  features: string[];
}

export interface PricingCardProps extends BaseComponentProps {
  plan: PricingPlan;
  interval: BillingInterval;
}

export interface TestimonialAvatar {
  initials: string;
  color: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: TestimonialAvatar;
}

export interface TestimonialCardProps extends BaseComponentProps {
  testimonial: Testimonial;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SectionHeaderProps extends BaseComponentProps {
  title: string;
  description?: string;
  align?: "center" | "left";
  as?: "h2" | "h3";
  headingId?: string;
}

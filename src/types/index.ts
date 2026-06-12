import type { ReactNode } from "react";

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
  icon?: string;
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
  icon: string;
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

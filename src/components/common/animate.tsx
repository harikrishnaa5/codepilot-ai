"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { defaultTransition, getAnimationVariant, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { AnimationProps } from "@/types";

interface AnimateProps extends AnimationProps, Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
}

export function Animate({
  variant = "fadeInUp",
  delay = 0,
  duration,
  once = true,
  className,
  children,
  ...props
}: AnimateProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={getAnimationVariant(variant)}
      transition={{
        ...defaultTransition,
        delay,
        ...(duration !== undefined && { duration }),
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface AnimateStaggerProps extends Omit<HTMLMotionProps<"div">, "children"> {
  className?: string;
  children: ReactNode;
  once?: boolean;
}

export function AnimateStagger({
  className,
  children,
  once = true,
  ...props
}: AnimateStaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      variants={staggerContainer}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface AnimateItemProps extends AnimationProps, Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
}

export function AnimateItem({
  variant = "fadeInUp",
  delay = 0,
  duration,
  className,
  children,
  ...props
}: AnimateItemProps) {
  return (
    <motion.div
      variants={getAnimationVariant(variant)}
      transition={{
        ...defaultTransition,
        delay,
        ...(duration !== undefined && { duration }),
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

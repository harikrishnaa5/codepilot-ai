"use client";

import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HERO_BUTTONS } from "@/constants/hero";
import { defaultTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";
import type { HeroButtonsProps } from "@/types";

const iconMap = {
  "arrow-right": ArrowRight,
  play: Play,
} as const;

export function HeroButtons({ className }: HeroButtonsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...defaultTransition, delay: 0.35 }}
      className={cn(
        "flex flex-col items-center justify-center gap-4 sm:flex-row",
        className,
      )}
    >
      {HERO_BUTTONS.map((button) => {
        const Icon = button.icon ? iconMap[button.icon as keyof typeof iconMap] : null;
        const isPrimary = button.variant === "primary";

        return (
          <Button
            key={button.id}
            variant={isPrimary ? "gradient" : "outline"}
            size="lg"
            className={cn(
              "w-full sm:w-auto",
              !isPrimary && "glass border-border/60 bg-background/50 hover:bg-background/80",
            )}
            asChild
          >
            <Link href={button.href}>
              {!isPrimary && Icon && <Icon className="size-4 fill-current" />}
              {button.label}
              {isPrimary && Icon && <Icon className="size-4" />}
            </Link>
          </Button>
        );
      })}
    </motion.div>
  );
}

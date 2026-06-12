"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HERO_BUTTONS } from "@/constants/hero";
import { defaultTransition } from "@/lib/animations";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import type { HeroButtonsProps } from "@/types";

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
        const Icon = button.icon ? getIcon(button.icon) : null;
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
              {!isPrimary && Icon && <Icon className="size-4 fill-current" aria-hidden="true" />}
              {button.label}
              {isPrimary && Icon && <Icon className="size-4" aria-hidden="true" />}
            </Link>
          </Button>
        );
      })}
    </motion.div>
  );
}

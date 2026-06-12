"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { BackgroundEffectsProps } from "@/types";

const orbs = [
  {
    className:
      "left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 bg-gradient-to-b from-primary/20 via-violet-500/10 to-transparent",
    animation: "animate-gradient-shift",
  },
  {
    className:
      "right-[-10%] top-[20%] h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-3xl",
    animation: "animate-float-slow",
  },
  {
    className:
      "bottom-[10%] left-[-5%] h-[350px] w-[350px] rounded-full bg-violet-500/10 blur-3xl",
    animation: "animate-float-delayed",
  },
] as const;

export function BackgroundEffects({ className }: BackgroundEffectsProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      <div className="hero-gradient-bg absolute inset-0" />
      <div className="hero-grid absolute inset-0 opacity-60" />

      {orbs.map((orb) => (
        <motion.div
          key={orb.className}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={cn("absolute rounded-full blur-3xl", orb.className, orb.animation)}
        />
      ))}

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

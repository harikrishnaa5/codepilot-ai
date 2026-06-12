"use client";

import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/common/container";
import { Section } from "@/components/common/section";
import { HERO_CONTENT, HERO_STATS } from "@/constants/hero";
import { defaultTransition } from "@/lib/animations";
import { BackgroundEffects } from "./background-effects";
import { DashboardPreview, FloatingCards } from "./floating-cards";
import { HeroButtons } from "./hero-buttons";

function Headline() {
  const { headline, headlineAccent } = HERO_CONTENT;
  const parts = headline.split(headlineAccent);

  return (
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
      {parts[0]}
      <span className="text-gradient">{headlineAccent}</span>
      {parts[1]}
    </h1>
  );
}

export function HeroSection() {
  return (
    <Section
      id="hero"
      variant="gradient"
      className="relative overflow-hidden pb-8 pt-24 sm:pb-12 sm:pt-28 lg:pt-32"
    >
      <BackgroundEffects />

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...defaultTransition, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary backdrop-blur-sm">
              <Sparkles className="size-3.5" />
              {HERO_CONTENT.badge}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...defaultTransition, delay: 0.2 }}
            className="mt-6"
          >
            <Headline />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...defaultTransition, delay: 0.3 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl"
          >
            {HERO_CONTENT.subheadline}
          </motion.p>

          <HeroButtons className="mt-10" />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...defaultTransition, delay: 0.45 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-12"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.id} className="text-center">
                <p className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative mx-auto mt-16 sm:mt-20 lg:mt-24">
          <div className="relative hidden md:block">
            <FloatingCards />
            <DashboardPreview />
          </div>

          <div className="md:hidden">
            <DashboardPreview />
            <FloatingCards />
          </div>
        </div>
      </Container>
    </Section>
  );
}

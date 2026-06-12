"use client";

import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Animate, Container, Section } from "@/components/common";
import { Button } from "@/components/ui/button";
import { CTA_SECTION } from "@/constants/cta";
import { defaultTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function CTASection() {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const handleNavigate = (actionId: string) => {
    setLoadingAction(actionId);
    window.setTimeout(() => setLoadingAction(null), 600);
  };

  return (
    <Section id={CTA_SECTION.id} variant="gradient" className="overflow-hidden">
      <Container size="md">
        <Animate>
          <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-violet-500/5 to-indigo-500/10 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 hero-grid opacity-40"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={defaultTransition}
              className="relative"
            >
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                {CTA_SECTION.headline}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
                {CTA_SECTION.subheadline}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <Button
                  variant="gradient"
                  size="lg"
                  className={cn(
                    "min-w-[180px] transition-transform",
                    loadingAction === "primary" && "scale-[0.98] opacity-80",
                  )}
                  asChild
                  aria-busy={loadingAction === "primary"}
                >
                  <Link
                    href={CTA_SECTION.primaryCta.href}
                    onClick={() => handleNavigate("primary")}
                  >
                    {CTA_SECTION.primaryCta.label}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className={cn(
                    "min-w-[180px] border-primary/20 bg-background/50 backdrop-blur-sm transition-transform hover:bg-background/80",
                    loadingAction === "secondary" && "scale-[0.98] opacity-80",
                  )}
                  asChild
                  aria-busy={loadingAction === "secondary"}
                >
                  <Link
                    href={CTA_SECTION.secondaryCta.href}
                    onClick={() => handleNavigate("secondary")}
                  >
                    <Calendar className="size-4" />
                    {CTA_SECTION.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </Animate>
      </Container>
    </Section>
  );
}

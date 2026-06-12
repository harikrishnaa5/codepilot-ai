import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import { Animate, Container, Section } from "@/components/common";
import { Button } from "@/components/ui/button";
import { CTA_SECTION } from "@/constants/cta";
import { sectionHeadingId } from "@/lib/section-utils";

export function CTASection() {
  const headingId = sectionHeadingId(CTA_SECTION.id);

  return (
    <Section id={CTA_SECTION.id} variant="gradient" className="overflow-hidden" labelledBy={headingId}>
      <Container size="md">
        <Animate>
          <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-violet-500/5 to-indigo-500/10 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute inset-0 hero-grid opacity-40"
              aria-hidden="true"
            />

            <div className="relative">
              <h2
                id={headingId}
                className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
              >
                {CTA_SECTION.headline}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
                {CTA_SECTION.subheadline}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <Button variant="gradient" size="lg" className="min-w-[180px]" asChild>
                  <Link href={CTA_SECTION.primaryCta.href}>
                    {CTA_SECTION.primaryCta.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="min-w-[180px] border-primary/20 bg-background/50 backdrop-blur-sm hover:bg-background/80"
                  asChild
                >
                  <Link href={CTA_SECTION.secondaryCta.href}>
                    <Calendar className="size-4" aria-hidden="true" />
                    {CTA_SECTION.secondaryCta.label}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Animate>
      </Container>
    </Section>
  );
}

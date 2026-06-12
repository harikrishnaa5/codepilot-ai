import { AnimateItem, AnimateStagger, Container, Section, SectionHeader } from "@/components/common";
import { FeatureCard } from "@/components/features";
import { FEATURES, FEATURES_SECTION } from "@/constants/features";
import { sectionHeadingId } from "@/lib/section-utils";

export function FeaturesSection() {
  const headingId = sectionHeadingId(FEATURES_SECTION.id);

  return (
    <Section id={FEATURES_SECTION.id} variant="muted" labelledBy={headingId}>
      <Container>
        <SectionHeader
          headingId={headingId}
          title={FEATURES_SECTION.title}
          description={FEATURES_SECTION.description}
        />

        <AnimateStagger className="mx-auto mt-12 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <AnimateItem key={feature.id}>
              <FeatureCard feature={feature} className="h-full" />
            </AnimateItem>
          ))}
        </AnimateStagger>
      </Container>
    </Section>
  );
}

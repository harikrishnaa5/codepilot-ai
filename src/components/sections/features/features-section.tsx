import { AnimateItem, AnimateStagger, Container, Section, SectionHeader } from "@/components/common";
import { FeatureCard } from "@/components/features";
import { BENTO_GRID_CLASSES, FEATURES, FEATURES_SECTION } from "@/constants/features";

export function FeaturesSection() {
  return (
    <Section id={FEATURES_SECTION.id} variant="muted">
      <Container>
        <SectionHeader
          title={FEATURES_SECTION.title}
          description={FEATURES_SECTION.description}
        />

        <AnimateStagger className="mx-auto mt-12 grid w-full max-w-6xl auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {FEATURES.map((feature) => (
            <AnimateItem
              key={feature.id}
              className={BENTO_GRID_CLASSES[feature.bentoSize]}
            >
              <FeatureCard feature={feature} className="h-full" />
            </AnimateItem>
          ))}
        </AnimateStagger>
      </Container>
    </Section>
  );
}

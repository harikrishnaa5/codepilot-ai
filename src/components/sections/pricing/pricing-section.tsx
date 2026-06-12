import { Container, Section, SectionHeader } from "@/components/common";
import { PricingPlans } from "@/components/pricing";
import { PRICING_SECTION } from "@/constants/pricing";
import { sectionHeadingId } from "@/lib/section-utils";

export function PricingSection() {
  const headingId = sectionHeadingId(PRICING_SECTION.id);

  return (
    <Section id={PRICING_SECTION.id} labelledBy={headingId}>
      <Container>
        <SectionHeader
          headingId={headingId}
          title={PRICING_SECTION.title}
          description={PRICING_SECTION.description}
        />
        <PricingPlans />
      </Container>
    </Section>
  );
}

import { AnimateItem, AnimateStagger, Container, Section, SectionHeader } from "@/components/common";
import { TestimonialCard } from "@/components/testimonials";
import { TESTIMONIALS, TESTIMONIALS_SECTION } from "@/constants/testimonials";
import { sectionHeadingId } from "@/lib/section-utils";

export function TestimonialsSection() {
  const headingId = sectionHeadingId(TESTIMONIALS_SECTION.id);

  return (
    <Section id={TESTIMONIALS_SECTION.id} variant="muted" labelledBy={headingId}>
      <Container>
        <SectionHeader
          headingId={headingId}
          title={TESTIMONIALS_SECTION.title}
          description={TESTIMONIALS_SECTION.description}
        />

        <AnimateStagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <AnimateItem key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </AnimateItem>
          ))}
        </AnimateStagger>
      </Container>
    </Section>
  );
}

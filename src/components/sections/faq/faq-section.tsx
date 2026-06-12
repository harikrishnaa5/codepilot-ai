import { Animate, Container, Section, SectionHeader } from "@/components/common";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS, FAQ_SECTION } from "@/constants/faq";

export function FAQSection() {
  return (
    <Section id={FAQ_SECTION.id}>
      <Container size="md">
        <SectionHeader
          title={FAQ_SECTION.title}
          description={FAQ_SECTION.description}
        />

        <Animate delay={0.1} className="mx-auto mt-12 max-w-2xl">
          <Accordion
            type="single"
            collapsible
            defaultValue={FAQ_ITEMS[0]?.id}
            className="rounded-xl border border-border/60 bg-card px-6"
          >
            {FAQ_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Animate>
      </Container>
    </Section>
  );
}

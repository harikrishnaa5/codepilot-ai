import { Animate, Container, Section, SectionHeader } from "@/components/common";
import { DashboardShell } from "@/components/dashboard";
import { DASHBOARD_PREVIEW_SECTION } from "@/constants/dashboard";

export function DashboardPreviewSection() {
  return (
    <Section id={DASHBOARD_PREVIEW_SECTION.id} variant="muted">
      <Container size="xl">
        <SectionHeader
          title={DASHBOARD_PREVIEW_SECTION.title}
          description={DASHBOARD_PREVIEW_SECTION.description}
        />

        <Animate delay={0.15} className="relative mx-auto mt-12 max-w-5xl">
          <DashboardShell />
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-2xl bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-60 blur-2xl" />
        </Animate>
      </Container>
    </Section>
  );
}

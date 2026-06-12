import { Animate, Container, Section, SectionHeader } from "@/components/common";
import { DashboardShell } from "@/components/dashboard";
import { DASHBOARD_PREVIEW_SECTION } from "@/constants/dashboard";
import { sectionHeadingId } from "@/lib/section-utils";

export function DashboardPreviewSection() {
  const headingId = sectionHeadingId(DASHBOARD_PREVIEW_SECTION.id);

  return (
    <Section id={DASHBOARD_PREVIEW_SECTION.id} variant="muted" labelledBy={headingId}>
      <Container size="xl">
        <SectionHeader
          headingId={headingId}
          title={DASHBOARD_PREVIEW_SECTION.title}
          description={DASHBOARD_PREVIEW_SECTION.description}
        />

        <Animate delay={0.15} className="relative mx-auto mt-12 max-w-5xl">
          <div aria-label="Dashboard preview demonstration" role="region">
            <DashboardShell />
          </div>
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-2xl bg-gradient-to-b from-primary/10 via-transparent to-transparent opacity-60 blur-2xl" />
        </Animate>
      </Container>
    </Section>
  );
}

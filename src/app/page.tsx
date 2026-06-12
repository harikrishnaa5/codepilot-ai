import dynamic from "next/dynamic";
import { SectionSkeleton } from "@/components/common";
import {
  CTASection,
  FAQSection,
  FeaturesSection,
  HeroSection,
  PricingSection,
  TestimonialsSection,
} from "@/components/sections";

const InteractiveDemoSection = dynamic(
  () =>
    import("@/components/sections/interactive-demo").then((mod) => ({
      default: mod.InteractiveDemoSection,
    })),
  { loading: () => <SectionSkeleton rows={1} /> },
);

const DashboardPreviewSection = dynamic(
  () =>
    import("@/components/sections/dashboard-preview").then((mod) => ({
      default: mod.DashboardPreviewSection,
    })),
  { loading: () => <SectionSkeleton rows={1} className="bg-muted/20" /> },
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <InteractiveDemoSection />
      <DashboardPreviewSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}

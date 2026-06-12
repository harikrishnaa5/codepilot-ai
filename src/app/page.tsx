import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SectionSkeleton } from "@/components/common";
import {
  CTASection,
  FAQSection,
  FeaturesSection,
  HeroSection,
  InteractiveDemoSection,
  PricingSection,
  TestimonialsSection,
} from "@/components/sections";
import { SEO_CONFIG } from "@/constants/seo";

const DashboardPreviewSection = dynamic(
  () =>
    import("@/components/sections/dashboard-preview").then((mod) => ({
      default: mod.DashboardPreviewSection,
    })),
  { loading: () => <SectionSkeleton rows={1} className="bg-muted/20" /> },
);

export const metadata: Metadata = {
  title: SEO_CONFIG.title,
  description: SEO_CONFIG.description,
  openGraph: {
    title: SEO_CONFIG.openGraph.title,
    description: SEO_CONFIG.openGraph.description,
  },
};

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

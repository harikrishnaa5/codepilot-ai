import { SectionSkeleton } from "@/components/common";

export default function Loading() {
  return (
    <div aria-live="polite" aria-busy="true" aria-label="Loading page">
      <SectionSkeleton rows={2} />
      <SectionSkeleton rows={3} className="bg-muted/20" />
      <SectionSkeleton rows={2} />
    </div>
  );
}

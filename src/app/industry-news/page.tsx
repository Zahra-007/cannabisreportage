import type { Metadata } from "next";
import { getDeskBySlug } from "@/lib/site";
import { DeskPageView } from "@/components/editorial/DeskPageView";

const desk = getDeskBySlug("industry-news")!;

export const metadata: Metadata = {
  title: desk.label,
  description: desk.description,
  alternates: { canonical: desk.href },
  openGraph: {
    title: `${desk.label} | Cannabis Reportage`,
    description: desk.description,
    url: desk.href,
  },
};

export default function IndustryNewsPage() {
  return (
    <DeskPageView
      desk={desk}
      regionalAngle="Cross-border regulatory transitions, global supply chain readiness, and institutional oversight trends."
      coverageScope={[
        "National licensing program milestones and rollout mechanics",
        "GMP, GACP, and ISO accreditation benchmarks",
        "International trade corridors, customs, and compliance documentation",
        "Sector infrastructure, wholesale distribution, and testing capacity",
      ]}
    />
  );
}

import type { Metadata } from "next";
import { getDeskBySlug } from "@/lib/site";
import { DeskPageView } from "@/components/editorial/DeskPageView";

const desk = getDeskBySlug("hemp-industrial")!;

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

export default function HempIndustrialPage() {
  return (
    <DeskPageView
      desk={desk}
      regionalAngle="Low-THC agricultural feedstocks, midstream processing bottlenecks, and industrial material certification."
      coverageScope={[
        "Primary decortication economics and regional mill capacity",
        "Hempcrete, insulation, and bio-based building-code pathways",
        "Technical textiles, non-wovens, and polymer biocomposites",
        "Hemp grain processing, agricultural rotation, and fiber grading",
      ]}
    />
  );
}

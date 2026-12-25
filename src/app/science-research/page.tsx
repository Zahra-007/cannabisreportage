import type { Metadata } from "next";
import { getDeskBySlug } from "@/lib/site";
import { DeskPageView } from "@/components/editorial/DeskPageView";

const desk = getDeskBySlug("science-research")!;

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

export default function ScienceResearchPage() {
  return (
    <DeskPageView
      desk={desk}
      regionalAngle="Evidence-led briefings on analytical chemistry, agronomy, formulation stability, and research methodology."
      coverageScope={[
        "Inter-laboratory calibration and certified reference materials",
        "Contaminant screening, heavy metals, and microbial safety limits",
        "Extract stability protocols and packaging degradation pathways",
        "Peer-review methodology and observational study limitations",
      ]}
    />
  );
}

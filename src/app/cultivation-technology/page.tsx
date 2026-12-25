import type { Metadata } from "next";
import { getDeskBySlug } from "@/lib/site";
import { DeskPageView } from "@/components/editorial/DeskPageView";

const desk = getDeskBySlug("cultivation-technology")!;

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

export default function CultivationTechnologyPage() {
  return (
    <DeskPageView
      desk={desk}
      regionalAngle="Controlled-environment engineering, resource efficiency, environmental automation, and post-harvest quality control."
      coverageScope={[
        "HVAC dehumidification, LED spectrum tuning, and energy benchmarks",
        "Closed-loop irrigation, substrate sensors, and climate analytics",
        "Hybrid glasshouse design across differing regional latitudes",
        "Post-harvest drying curves, water activity, and cleanroom zoning",
      ]}
    />
  );
}

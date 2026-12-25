import type { Metadata } from "next";
import { getDeskBySlug } from "@/lib/site";
import { DeskPageView } from "@/components/editorial/DeskPageView";

const desk = getDeskBySlug("cannabis-business")!;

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

export default function CannabisBusinessPage() {
  return (
    <DeskPageView
      desk={desk}
      regionalAngle="Operator economics, corporate governance, capital discipline, and cross-border commercial risk."
      coverageScope={[
        "Balance-sheet fundamentals, liquidity, and debt-service discipline",
        "Institutional banking, insurance, and audited reporting standards",
        "Taxation effects on wholesale pricing and operator margins",
        "Supply-chain logistics, contract structuring, and vendor risk",
      ]}
    />
  );
}

import type { Metadata } from "next";
import { getDeskBySlug } from "@/lib/site";
import { DeskPageView } from "@/components/editorial/DeskPageView";

const desk = getDeskBySlug("laws-policy")!;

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

export default function LawsPolicyPage() {
  return (
    <DeskPageView
      desk={desk}
      regionalAngle="Comparative legal drafting, municipal zoning, taxation architecture, and international convention frameworks."
      coverageScope={[
        "Comparative national and sub-national enabling legislation",
        "Tax base design: weight, ad valorem, and potency-tiered levies",
        "Municipal zoning, licensing allocation, and enforcement oversight",
        "International treaty obligations and cross-border import rules",
      ]}
    />
  );
}

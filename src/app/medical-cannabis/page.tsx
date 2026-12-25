import type { Metadata } from "next";
import { getDeskBySlug } from "@/lib/site";
import { DeskPageView } from "@/components/editorial/DeskPageView";

const desk = getDeskBySlug("medical-cannabis")!;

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

export default function MedicalCannabisPage() {
  return (
    <DeskPageView
      desk={desk}
      regionalAngle="Neutral reporting on clinical prescribing pathways, pharmaceutical manufacturing expectations, and patient safety monitoring."
      coverageScope={[
        "Prescription, specialty registry, and pharmacy dispensing models",
        "Pharmacovigilance and longitudinal real-world evidence design",
        "Reimbursement criteria and licensed pharmaceutical dossier standards",
        "Dose consistency, stability records, and clinician guidance",
      ]}
    />
  );
}

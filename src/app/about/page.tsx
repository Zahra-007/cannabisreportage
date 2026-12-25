import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, SECTION_DESKS } from "@/lib/site";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { PreviewBanner } from "@/components/editorial/PreviewBanner";
import { NewsletterBox } from "@/components/editorial/NewsletterBox";

export const metadata: Metadata = {
  title: "About",
  description:
    "Editorial mission, readership, and independent standards of Cannabis Reportage — an international cannabis and industrial hemp publication.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${SITE_CONFIG.name}`,
    description:
      "Editorial mission, readership, and independent standards of Cannabis Reportage.",
    url: "/about",
  },
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Editorial Independence",
    description:
      "Reporting and analysis are structured separately from commercial sponsorship, corporate advocacy, or promotional retail marketing.",
  },
  {
    number: "02",
    title: "International Scope",
    description:
      "Coverage compares frameworks across Europe, North America, Asia-Pacific, Latin America, and Africa rather than viewing policy through a single domestic lens.",
  },
  {
    number: "03",
    title: "Evidence & Restraint",
    description:
      "Scientific, medical, and regulatory subjects are framed with clear attention to methodology, limitations, and primary documentation.",
  },
  {
    number: "04",
    title: "Institutional Clarity",
    description:
      "Written for executives, researchers, legal counsel, agronomists, and policymakers who require measured, structured reporting.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="bg-surface border-b border-border-hairline">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-4"
          >
            <Link href="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <span className="mx-2 text-border-strong">/</span>
            <span className="text-forest">About</span>
          </nav>

          <div className="max-w-3xl">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-forest mb-2.5">
              Publication Charter
            </p>
            <h1 className="font-editorial text-[2.3rem] sm:text-[3.1rem] font-semibold tracking-[-0.025em] leading-[1.08] text-ink">
              Independent journalism for a maturing global sector.
            </h1>
            <p className="mt-5 text-[1.05rem] leading-[1.68] text-ink-secondary">
              Cannabis Reportage is being established as an independent
              international publication dedicated to the business, science,
              regulation, medical infrastructure, and industrial applications of
              cannabis and hemp.
            </p>
          </div>

          <div className="mt-8">
            <PreviewBanner message="This About page reflects the planned editorial charter for Cannabis Reportage. Team biographies, legal imprint, and masthead contacts will be added prior to public launch." />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <SectionHeader
          eyebrow="Standards"
          title="Editorial Principles"
          variant="accent"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="border border-border-hairline bg-surface p-6"
            >
              <span className="font-editorial text-[1.8rem] font-semibold text-forest/80 tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-3 font-editorial text-[1.25rem] font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.875rem] leading-[1.6] text-ink-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Coverage Architecture"
              title="Seven Specialized Desks"
            />
            <div className="divide-y divide-border-hairline border-b border-border-hairline">
              {SECTION_DESKS.map((desk) => (
                <div
                  key={desk.href}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                >
                  <Link
                    href={desk.href}
                    className="sm:w-48 shrink-0 font-editorial text-[1.1rem] font-semibold text-ink hover:text-forest transition-colors"
                  >
                    {desk.label}
                  </Link>
                  <p className="text-[0.875rem] leading-[1.55] text-ink-muted">
                    {desk.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <SectionHeader
              eyebrow="Audience"
              title="Who We Serve"
              variant="subtle"
            />
            <div className="bg-paper-warm border border-border-hairline p-6 space-y-4 text-[0.92rem] leading-[1.62] text-ink-secondary">
              <p>
                Cannabis Reportage is designed for decision-makers operating
                across regulated cannabis and industrial hemp ecosystems:
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-forest mt-2 shrink-0" />
                  <span>Industry executives, operators, and institutional investors</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-forest mt-2 shrink-0" />
                  <span>Pharmaceutical, analytical, and agricultural researchers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-forest mt-2 shrink-0" />
                  <span>Policymakers, regulatory agencies, and legal counsel</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-forest mt-2 shrink-0" />
                  <span>Architects, manufacturers, and hemp material engineers</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-block bg-forest text-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-forest-hover transition-colors"
                >
                  Contact the Publication
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <NewsletterBox />
    </>
  );
}

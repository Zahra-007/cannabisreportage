import type { Metadata } from "next";
import Link from "next/link";
import { Mail, FileText, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { ContactForm } from "@/components/editorial/ContactForm";
import { PreviewBanner } from "@/components/editorial/PreviewBanner";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the editorial, research, policy, or commercial correspondence desks at Cannabis Reportage.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${SITE_CONFIG.name}`,
    description:
      "Reach the editorial, research, policy, or commercial correspondence desks at Cannabis Reportage.",
    url: "/contact",
  },
};

export default function ContactPage() {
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
            <span className="text-forest">Contact</span>
          </nav>

          <div className="max-w-2xl">
            <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-forest mb-2.5">
              Correspondence
            </p>
            <h1 className="font-editorial text-[2.3rem] sm:text-[3rem] font-semibold tracking-[-0.025em] leading-[1.08] text-ink">
              Contact Cannabis Reportage
            </h1>
            <p className="mt-4 text-[1rem] leading-[1.64] text-ink-secondary">
              Use the routing options below to direct editorial submissions,
              research briefings, institutional inquiries, or general
              correspondence.
            </p>
          </div>

          <div className="mt-8">
            <PreviewBanner message="Placeholder contact channels — email addresses shown below use the reserved .example domain and the form does not transmit data until backend integration is completed." />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7">
            <h2 className="font-editorial text-[1.5rem] font-semibold text-ink mb-5">
              Send an Inquiry
            </h2>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <h2 className="font-editorial text-[1.5rem] font-semibold text-ink mb-5">
              Planned Desk Routing
            </h2>

            <div className="border-t-2 border-forest bg-surface border border-border-hairline p-6">
              <div className="flex items-center gap-2 text-forest mb-2">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Editorial Desk
                </span>
              </div>
              <p className="text-[0.875rem] leading-[1.55] text-ink-secondary">
                News tips, briefing pitches, corrections, and technical
                clarifications.
              </p>
              <p className="mt-2 font-mono text-[12px] text-ink">
                {SITE_CONFIG.editorialEmail}
              </p>
            </div>

            <div className="bg-surface border border-border-hairline p-6">
              <div className="flex items-center gap-2 text-forest mb-2">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Research &amp; Policy Submissions
                </span>
              </div>
              <p className="text-[0.875rem] leading-[1.55] text-ink-secondary">
                Published studies, public consultation notices, and regulatory
                working papers.
              </p>
              <p className="mt-2 font-mono text-[12px] text-ink">
                {SITE_CONFIG.pressEmail}
              </p>
            </div>

            <div className="bg-surface border border-border-hairline p-6">
              <div className="flex items-center gap-2 text-forest mb-2">
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Institutional &amp; Partnerships
                </span>
              </div>
              <p className="text-[0.875rem] leading-[1.55] text-ink-secondary">
                Syndication questions, conference media requests, and future
                sponsorship inquiries.
              </p>
              <p className="mt-2 font-mono text-[12px] text-ink">
                {SITE_CONFIG.commercialEmail}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

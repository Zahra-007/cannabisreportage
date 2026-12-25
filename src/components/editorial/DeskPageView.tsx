import Link from "next/link";
import type { NavItem } from "@/lib/site";
import { getArticlesByDesk, type DeskSlug } from "@/data/editorial";
import { EditorialCard } from "./EditorialCard";
import { PreviewBanner } from "./PreviewBanner";
import { SectionHeader } from "./SectionHeader";
import { NewsletterBox } from "./NewsletterBox";

type DeskPageViewProps = {
  desk: NavItem;
  coverageScope: string[];
  regionalAngle: string;
};

export function DeskPageView({
  desk,
  coverageScope,
  regionalAngle,
}: DeskPageViewProps) {
  const articles = getArticlesByDesk(desk.slug as DeskSlug);
  const [lead, ...rest] = articles;

  return (
    <>
      <section className="bg-surface border-b border-border-hairline">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-4"
          >
            <Link href="/" className="hover:text-forest transition-colors">
              Home
            </Link>
            <span className="mx-2 text-border-strong">/</span>
            <span className="text-forest">{desk.label}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-editorial text-[2.25rem] sm:text-[3rem] font-semibold tracking-[-0.025em] leading-[1.08] text-ink">
                {desk.label}
              </h1>
              <p className="mt-3.5 text-[1.02rem] leading-[1.62] text-ink-secondary max-w-2xl">
                {desk.description}
              </p>
            </div>
            <div className="lg:col-span-4 border-l-2 border-forest pl-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest font-semibold">
                International Mandate
              </p>
              <p className="mt-1 text-[0.85rem] leading-[1.55] text-ink-muted">
                {regionalAngle}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <PreviewBanner />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8">
            {lead ? (
              <div className="mb-10 pb-10 border-b border-border-hairline">
                <EditorialCard article={lead} variant="lead" priority />
              </div>
            ) : null}

            {rest.length > 0 ? (
              <div>
                <SectionHeader
                  eyebrow={`${desk.label} Archive`}
                  title="Additional Desk Briefings"
                  variant="subtle"
                />
                <div className="divide-y divide-border-hairline">
                  {rest.map((article) => (
                    <EditorialCard
                      key={article.slug}
                      article={article}
                      variant="horizontal"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="border border-border-hairline bg-paper-warm p-6 text-[0.9rem] text-ink-secondary">
                Additional briefings for the {desk.label} desk will populate
                here once editorial publishing workflows and CMS integration go
                live.
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <div className="border-t-2 border-forest bg-surface border border-border-hairline p-6">
              <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-forest mb-4">
                Coverage Scope
              </h2>
              <ul className="space-y-3 text-[0.875rem] leading-[1.5] text-ink-secondary">
                {coverageScope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 bg-forest shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border-hairline bg-paper-warm p-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                Submit a Briefing Topic
              </p>
              <p className="mt-2 text-[0.85rem] leading-[1.58] text-ink-muted">
                Researchers, counsel, and industry analysts may use our contact
                page to prepare editorial correspondence once backend routing is
                activated.
              </p>
              <Link
                href="/contact"
                className="inline-block mt-4 border border-forest text-forest px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] hover:bg-forest hover:text-white transition-colors"
              >
                Contact the Desk
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <NewsletterBox />
    </>
  );
}

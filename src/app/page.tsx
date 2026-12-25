import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ARTICLES,
  REGIONAL_DESKS,
  SECTOR_WATCH_TOPICS,
  getArticlesByDesk,
  getFeaturedArticle,
  getTrendingArticles,
} from "@/data/editorial";
import { BreakingTicker } from "@/components/layout/BreakingTicker";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { EditorialCard } from "@/components/editorial/EditorialCard";
import { NewsletterBox } from "@/components/editorial/NewsletterBox";

export default function HomePage() {
  const featured = getFeaturedArticle();

  // Top rail beside the featured hero story
  const heroRail = [
    ARTICLES.find((a) => a.slug === "balance-sheet-discipline-overview"),
    ARTICLES.find((a) => a.slug === "inter-laboratory-calibration-standards"),
    ARTICLES.find((a) => a.slug === "legislative-drafting-taxation-models"),
    ARTICLES.find((a) => a.slug === "hemp-decortication-supply-chain-readiness"),
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  // Latest News 4-card editorial grid
  const latestGrid = [
    ARTICLES.find((a) => a.slug === "gmp-and-iso-quality-pathways"),
    ARTICLES.find((a) => a.slug === "controlled-environment-energy-benchmarks"),
    ARTICLES.find((a) => a.slug === "clinical-prescribing-frameworks-overview"),
    ARTICLES.find((a) => a.slug === "hempcrete-building-code-adoption"),
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  // Section collections
  const businessArticles = getArticlesByDesk("cannabis-business");
  const scienceArticles = getArticlesByDesk("science-research");
  const policyArticles = getArticlesByDesk("laws-policy");
  const hempArticles = getArticlesByDesk("hemp-industrial");
  const cultivationArticles = getArticlesByDesk("cultivation-technology");
  const medicalArticles = getArticlesByDesk("medical-cannabis");
  const trending = getTrendingArticles();

  return (
    <>
      <BreakingTicker />

      {/* 1. LEAD FEATURED STORY & TOP BRIEFS RAIL */}
      <section
        aria-label="Featured editorial coverage"
        className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-8 pb-12 md:pt-10 md:pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Primary lead story */}
          <article className="lg:col-span-8 lg:pr-8 lg:border-r lg:border-border-hairline group">
            <Link
              href={`/articles/${featured.slug}`}
              className="editorial-link block"
            >
              <div className="relative w-full aspect-[16/9] bg-paper-warm overflow-hidden border border-border-hairline mb-5">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 840px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
                <span className="bg-forest text-white px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em]">
                  {featured.format}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest">
                  {featured.deskLabel}
                </span>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  {featured.region}
                </span>
              </div>

              <h1 className="editorial-headline font-editorial text-[2rem] sm:text-[2.65rem] lg:text-[3.05rem] font-semibold leading-[1.08] tracking-[-0.025em] text-ink transition-colors">
                {featured.title}
              </h1>

              <p className="mt-4 text-[1.02rem] sm:text-[1.1rem] leading-[1.6] text-ink-secondary max-w-3xl">
                {featured.deck}
              </p>

              <div className="mt-5 pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-3 text-[11px] text-ink-muted">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-semibold text-ink-secondary">
                    {featured.byline}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.updatedLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{featured.readTime}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-forest">
                  Read briefing
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </article>

          {/* Right rail: Top Dispatches */}
          <aside
            aria-label="Top desk briefings"
            className="lg:col-span-4 flex flex-col"
          >
            <div className="border-t-2 border-ink pt-3 pb-4 flex items-center justify-between">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                Top Dispatches
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-forest">
                Preview Desk
              </span>
            </div>
            <div className="divide-y divide-border-hairline flex-1">
              {heroRail.map((article) => (
                <EditorialCard
                  key={article.slug}
                  article={article}
                  variant="compact"
                  showExcerpt={false}
                />
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-border-hairline bg-paper-warm p-4">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-forest font-semibold">
                Editorial Edition Note
              </p>
              <p className="mt-1.5 text-[0.8rem] leading-[1.52] text-ink-secondary">
                All stories shown in this initial build are non-fabricated
                briefing templates establishing structure, typography, and desk
                routing.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. LATEST NEWS GRID */}
      <section
        aria-label="Latest news briefings"
        className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-14 md:pb-20"
      >
        <SectionHeader
          eyebrow="Newsroom Feed"
          title="Latest Briefings"
          href="/industry-news"
          linkLabel="Industry News desk"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {latestGrid.map((article) => (
            <EditorialCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* 3. INDUSTRY & BUSINESS COVERAGE */}
      <section
        aria-label="Cannabis business and market coverage"
        className="bg-surface border-t border-b border-border-hairline py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Markets & Operations"
            title="Industry & Business Coverage"
            href="/cannabis-business"
            linkLabel="All Business coverage"
            variant="accent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Lead business analysis */}
            <div className="lg:col-span-6">
              {businessArticles[0] ? (
                <EditorialCard
                  article={businessArticles[0]}
                  variant="lead"
                />
              ) : null}
            </div>

            {/* Secondary business dispatches + Sector Watch index */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              <div className="divide-y divide-border-hairline">
                {businessArticles.slice(1).map((article) => (
                  <EditorialCard
                    key={article.slug}
                    article={article}
                    variant="compact"
                  />
                ))}
              </div>

              <div className="border-t-2 border-ink pt-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-forest mb-3.5">
                  Sector Watch · Thematic Coverage Index
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SECTOR_WATCH_TOPICS.map((topic) => (
                    <Link
                      key={topic.code}
                      href={topic.href}
                      className="group border border-border-hairline bg-paper p-4 hover:border-forest transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-mono text-[10px] font-medium tracking-[0.1em] text-forest">
                          {topic.code}
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-ink-subtle group-hover:text-forest transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="font-editorial text-[1.05rem] font-semibold text-ink group-hover:text-forest transition-colors">
                        {topic.title}
                      </h3>
                      <p className="mt-1 text-[0.8rem] leading-[1.5] text-ink-muted">
                        {topic.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SCIENCE, RESEARCH & MEDICAL HIGHLIGHTS */}
      <section
        aria-label="Science, research and medical highlights"
        className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 md:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow="Evidence & Methodology"
              title="Science & Research Highlights"
              href="/science-research"
              linkLabel="Science desk"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scienceArticles.map((article) => (
                <EditorialCard key={article.slug} article={article} />
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <SectionHeader
              eyebrow="Clinical Frameworks"
              title="Medical Cannabis"
              href="/medical-cannabis"
              linkLabel="Medical desk"
              variant="accent"
            />
            <div className="divide-y divide-border-hairline">
              {medicalArticles.map((article, idx) => (
                <div key={article.slug} className={idx === 0 ? "pb-5" : "pt-4"}>
                  {idx === 0 ? (
                    <EditorialCard
                      article={article}
                      variant="standard"
                      aspectClass="aspect-[16/9]"
                    />
                  ) : (
                    <EditorialCard
                      article={article}
                      variant="compact"
                      showExcerpt={true}
                    />
                  )}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* 5. LAWS & POLICY + HEMP & INDUSTRIAL SPLIT BAND */}
      <section
        aria-label="Laws, policy, and industrial hemp coverage"
        className="bg-paper-warm border-t border-b border-border-hairline py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Laws & Policy */}
            <div>
              <SectionHeader
                eyebrow="Regulation & Governance"
                title="Laws & Policy"
                href="/laws-policy"
                linkLabel="Policy desk"
              />
              {policyArticles[0] ? (
                <EditorialCard
                  article={policyArticles[0]}
                  variant="lead"
                />
              ) : null}
              <div className="mt-6 pt-5 border-t border-border-hairline">
                {policyArticles.slice(1).map((article) => (
                  <EditorialCard
                    key={article.slug}
                    article={article}
                    variant="compact"
                  />
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {REGIONAL_DESKS.map((item) => (
                  <div
                    key={item.region}
                    className="border-l-2 border-forest bg-surface px-3.5 py-3"
                  >
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-forest">
                      {item.region}
                    </p>
                    <p className="mt-1 text-[0.78rem] leading-[1.45] text-ink-secondary">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hemp & Industrial Applications */}
            <div>
              <SectionHeader
                eyebrow="Bio-Based Supply Chains"
                title="Hemp & Industrial Applications"
                href="/hemp-industrial"
                linkLabel="Hemp desk"
                variant="accent"
              />
              {hempArticles[0] ? (
                <EditorialCard
                  article={hempArticles[0]}
                  variant="lead"
                />
              ) : null}
              <div className="mt-6 pt-5 border-t border-border-hairline">
                {hempArticles.slice(1).map((article) => (
                  <EditorialCard
                    key={article.slug}
                    article={article}
                    variant="compact"
                  />
                ))}
              </div>

              <div className="mt-6 border border-border-hairline bg-surface p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest font-semibold">
                  Industrial Coverage Pillars
                </p>
                <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[0.84rem] text-ink-secondary">
                  <li className="flex items-center gap-2">
                    <span
                      className="w-1 h-1 bg-forest shrink-0"
                      aria-hidden="true"
                    />
                    Fiber &amp; Decortication
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className="w-1 h-1 bg-forest shrink-0"
                      aria-hidden="true"
                    />
                    Hempcrete &amp; Building
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className="w-1 h-1 bg-forest shrink-0"
                      aria-hidden="true"
                    />
                    Grain &amp; Food Processing
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className="w-1 h-1 bg-forest shrink-0"
                      aria-hidden="true"
                    />
                    Biocomposites &amp; Paper
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CULTIVATION & TECH + TRENDING STORIES */}
      <section
        aria-label="Cultivation technology and trending briefings"
        className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-14 md:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Cultivation & Technology */}
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow="Horticulture & Infrastructure"
              title="Cultivation & Technology"
              href="/cultivation-technology"
              linkLabel="Cultivation desk"
            />
            <div className="divide-y divide-border-hairline">
              {cultivationArticles.map((article) => (
                <EditorialCard
                  key={article.slug}
                  article={article}
                  variant="horizontal"
                />
              ))}
            </div>
          </div>

          {/* Trending / Most Read numbered editorial rail */}
          <aside
            aria-label="Trending stories"
            className="lg:col-span-4"
          >
            <SectionHeader
              eyebrow="Reader Focus"
              title="Trending Briefings"
              variant="accent"
            />
            <ol className="divide-y divide-border-hairline">
              {trending.map((article, index) => (
                <li key={article.slug} className="py-4 first:pt-0 last:pb-0">
                  <Link
                    href={`/articles/${article.slug}`}
                    className="editorial-link grid grid-cols-[2.25rem_1fr] gap-3 items-start group"
                  >
                    <span className="font-editorial text-[1.7rem] font-semibold leading-none text-forest/75 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted mb-1">
                        {article.deskLabel}
                      </p>
                      <h3 className="editorial-headline font-editorial text-[1.05rem] font-medium leading-[1.3] text-ink transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* 7. NEWSLETTER VISUAL PLACEHOLDER */}
      <NewsletterBox />
    </>
  );
}

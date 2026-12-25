import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES, getArticleBySlug } from "@/data/editorial";
import { SITE_CONFIG } from "@/lib/site";
import { PreviewBanner } from "@/components/editorial/PreviewBanner";
import { EditorialCard } from "@/components/editorial/EditorialCard";
import { SectionHeader } from "@/components/editorial/SectionHeader";
import { NewsletterBox } from "@/components/editorial/NewsletterBox";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Briefing Not Found" };
  }

  return {
    title: article.title,
    description: article.deck,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.deck,
      url: `/articles/${article.slug}`,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 675,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.deck,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = ARTICLES.filter(
    (item) => item.slug !== article.slug && item.desk === article.desk
  ).slice(0, 3);

  const fallbackRelated =
    related.length > 0
      ? related
      : ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.deck,
    image: `${SITE_CONFIG.url}${article.image}`,
    author: {
      "@type": "Organization",
      name: article.byline,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    articleSection: article.deskLabel,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-paper">
        {/* Article header */}
        <header className="bg-surface border-b border-border-hairline">
          <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 pt-10 pb-8 md:pt-14 md:pb-10">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-5"
            >
              <Link href="/" className="hover:text-forest transition-colors">
                Home
              </Link>
              <span className="text-border-strong">/</span>
              <Link
                href={`/${article.desk}`}
                className="text-forest hover:underline underline-offset-2"
              >
                {article.deskLabel}
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              <span className="bg-forest text-white px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.12em]">
                {article.format}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                {article.region}
              </span>
            </div>

            <h1 className="font-editorial text-[2.1rem] sm:text-[2.75rem] md:text-[3.1rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              {article.title}
            </h1>

            <p className="mt-4 text-[1.08rem] sm:text-[1.18rem] leading-[1.58] text-ink-secondary">
              {article.deck}
            </p>

            <div className="mt-6 pt-5 border-t border-border-hairline flex flex-wrap items-center justify-between gap-3 text-[12px] text-ink-muted">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold text-ink">{article.byline}</span>
                <span aria-hidden="true">·</span>
                <span>{article.updatedLabel}</span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] tabular-nums">
                {article.readTime}
              </span>
            </div>
          </div>
        </header>

        {/* Lead photograph */}
        <div className="mx-auto max-w-[1060px] px-4 sm:px-6 lg:px-8 pt-8 md:pt-10">
          <figure>
            <div className="relative w-full aspect-[16/9] bg-paper-warm border border-border-hairline overflow-hidden">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1060px) 100vw, 1060px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[11.5px] leading-[1.45] text-ink-muted flex flex-wrap justify-between gap-2">
              <span>{article.imageAlt}.</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em]">
                Editorial Illustration · Preview Edition
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Body */}
        <div className="mx-auto max-w-[760px] px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <PreviewBanner message="Editorial Template Preview — This text models the structure of a Cannabis Reportage briefing using general, non-fabricated analytical language." />

          {/* Key takeaways box */}
          <aside
            aria-label="Key takeaways"
            className="mt-8 border-t-2 border-forest border border-border-hairline bg-surface p-6"
          >
            <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-forest mb-3">
              Key Takeaways
            </h2>
            <ul className="space-y-2.5 text-[0.92rem] leading-[1.55] text-ink-secondary">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 bg-forest shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Editorial prose */}
          <div className="mt-8 space-y-6 font-editorial text-[1.16rem] leading-[1.74] text-ink-secondary">
            {article.body.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? "text-ink" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-border-hairline flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/${article.desk}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-forest hover:text-forest-hover transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to {article.deskLabel}
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
              Cannabis Reportage · {article.deskLabel}
            </span>
          </div>
        </div>
      </article>

      {/* Related briefings */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-16 pt-4">
        <SectionHeader
          eyebrow="Continue Reading"
          title="Related Briefings"
          href={`/${article.desk}`}
          linkLabel={`All ${article.deskLabel}`}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fallbackRelated.map((item) => (
            <EditorialCard key={item.slug} article={item} />
          ))}
        </div>
      </section>

      <NewsletterBox />
    </>
  );
}

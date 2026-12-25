import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/editorial";

type EditorialCardProps = {
  article: Article;
  variant?: "standard" | "compact" | "horizontal" | "lead";
  priority?: boolean;
  showExcerpt?: boolean;
  showImage?: boolean;
  aspectClass?: string;
};

export function EditorialCard({
  article,
  variant = "standard",
  priority = false,
  showExcerpt = true,
  showImage = true,
  aspectClass = "aspect-[16/10]",
}: EditorialCardProps) {
  const href = `/articles/${article.slug}`;

  if (variant === "compact") {
    return (
      <article className="py-4 first:pt-0 last:pb-0 border-b border-border-hairline last:border-b-0">
        <Link href={href} className="editorial-link block group">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
              {article.deskLabel}
            </span>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
              {article.format}
            </span>
          </div>
          <h3 className="editorial-headline font-editorial text-[1.12rem] font-medium leading-[1.28] tracking-[-0.015em] text-ink transition-colors">
            {article.title}
          </h3>
          {showExcerpt ? (
            <p className="mt-1.5 text-[0.875rem] leading-[1.52] text-ink-muted line-clamp-2">
              {article.deck}
            </p>
          ) : null}
          <div className="mt-2.5 flex items-center gap-2 text-[11px] text-ink-subtle tabular-nums">
            <span>{article.region}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="py-5 first:pt-0 last:pb-0 border-b border-border-hairline last:border-b-0">
        <Link
          href={href}
          className="editorial-link grid grid-cols-1 sm:grid-cols-[180px_1fr] md:grid-cols-[200px_1fr] gap-4 sm:gap-5 items-start group"
        >
          {showImage ? (
            <div
              className={`relative w-full ${aspectClass} bg-paper-warm overflow-hidden border border-border-hairline`}
            >
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 200px"
                priority={priority}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            </div>
          ) : null}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                {article.deskLabel}
              </span>
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                {article.format}
              </span>
            </div>
            <h3 className="editorial-headline font-editorial text-[1.25rem] sm:text-[1.35rem] font-medium leading-[1.25] tracking-[-0.015em] text-ink transition-colors">
              {article.title}
            </h3>
            {showExcerpt ? (
              <p className="mt-2 text-[0.9rem] leading-[1.58] text-ink-secondary line-clamp-2">
                {article.deck}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-ink-muted tabular-nums">
              <span className="font-medium text-ink-secondary">
                {article.byline}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>{article.region}</span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === "lead") {
    return (
      <article className="group">
        <Link href={href} className="editorial-link block">
          {showImage ? (
            <div className="relative w-full aspect-[16/10] bg-paper-warm overflow-hidden border border-border-hairline mb-4">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority={priority}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest">
              {article.deskLabel}
            </span>
            <span className="text-border-strong" aria-hidden="true">
              |
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
              {article.format}
            </span>
          </div>
          <h3 className="editorial-headline font-editorial text-[1.55rem] sm:text-[1.85rem] font-semibold leading-[1.18] tracking-[-0.02em] text-ink transition-colors">
            {article.title}
          </h3>
          {showExcerpt ? (
            <p className="mt-2.5 text-[0.98rem] leading-[1.6] text-ink-secondary">
              {article.deck}
            </p>
          ) : null}
          <div className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-ink-muted tabular-nums">
            <span className="font-medium text-ink-secondary">
              {article.byline}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.region}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group flex flex-col h-full">
      <Link href={href} className="editorial-link flex flex-col h-full">
        {showImage ? (
          <div
            className={`relative w-full ${aspectClass} bg-paper-warm overflow-hidden border border-border-hairline mb-3.5`}
          >
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              priority={priority}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          </div>
        ) : null}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
            {article.deskLabel}
          </span>
          <span className="text-border-strong" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-muted">
            {article.region}
          </span>
        </div>
        <h3 className="editorial-headline font-editorial text-[1.18rem] font-medium leading-[1.26] tracking-[-0.015em] text-ink transition-colors">
          {article.title}
        </h3>
        {showExcerpt ? (
          <p className="mt-2 text-[0.875rem] leading-[1.55] text-ink-muted line-clamp-3">
            {article.deck}
          </p>
        ) : null}
        <div className="mt-auto pt-3 flex items-center gap-2 text-[11px] text-ink-subtle tabular-nums">
          <span>{article.format}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>
      </Link>
    </article>
  );
}

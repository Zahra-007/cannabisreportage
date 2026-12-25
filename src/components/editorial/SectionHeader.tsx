import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SectionHeaderProps = {
  title: string;
  eyebrow?: string;
  href?: string;
  linkLabel?: string;
  variant?: "default" | "accent" | "subtle";
  className?: string;
};

export function SectionHeader({
  title,
  eyebrow,
  href,
  linkLabel = "View desk",
  variant = "default",
  className = "",
}: SectionHeaderProps) {
  const borderClass =
    variant === "accent"
      ? "border-t-2 border-forest"
      : variant === "subtle"
        ? "border-t border-border-hairline"
        : "border-t-2 border-ink";

  return (
    <div
      className={`${borderClass} pt-3.5 pb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <div>
        {eyebrow ? (
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-forest mb-1">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-editorial text-[1.45rem] sm:text-[1.65rem] font-semibold tracking-[-0.02em] text-ink leading-tight">
          {title}
        </h2>
      </div>
      {href ? (
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-hover transition-colors whitespace-nowrap group"
        >
          <span>{linkLabel}</span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}

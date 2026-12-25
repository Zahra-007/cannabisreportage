import Link from "next/link";
import { SECTION_DESKS } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 py-20 md:py-28">
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest mb-3">
        Error 404 · Page Not Found
      </p>
      <h1 className="font-editorial text-[2.2rem] sm:text-[2.8rem] font-semibold tracking-[-0.025em] leading-[1.12] text-ink">
        This briefing or desk could not be located.
      </h1>
      <p className="mt-4 text-[1rem] leading-[1.6] text-ink-secondary max-w-xl">
        The link you followed may be outdated or still under construction. Return
        to the homepage or explore one of our primary editorial desks below.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/"
          className="bg-forest text-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-forest-hover transition-colors"
        >
          Return to Homepage
        </Link>
        <Link
          href="/contact"
          className="border border-border-strong text-ink px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] hover:border-forest hover:text-forest transition-colors"
        >
          Contact Editorial Desk
        </Link>
      </div>
      <div className="mt-12 pt-6 border-t border-border-hairline">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted mb-3">
          Primary Sections
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem]">
          {SECTION_DESKS.map((desk) => (
            <Link
              key={desk.href}
              href={desk.href}
              className="text-ink-secondary hover:text-forest underline underline-offset-4 decoration-border-strong hover:decoration-forest"
            >
              {desk.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

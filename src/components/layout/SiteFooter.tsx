import Link from "next/link";
import { SITE_CONFIG, SECTION_DESKS, INSTITUTIONAL_LINKS } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper border-t-4 border-forest">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span className="font-editorial text-[1.9rem] font-bold tracking-[-0.025em] leading-none text-white">
                Cannabis Reportage
              </span>
            </Link>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
              {SITE_CONFIG.editionLabel}
            </p>
            <p className="mt-4 text-[0.875rem] leading-[1.65] text-white/75 max-w-sm">
              Independent international publication covering the regulated
              cannabis industry, industrial hemp supply chains, scientific
              standards, and comparative global policy.
            </p>
          </div>

          {/* Editorial Desks column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 mb-4">
              Sections
            </h3>
            <ul className="space-y-2.5 text-[0.875rem]">
              {SECTION_DESKS.map((desk) => (
                <li key={desk.href}>
                  <Link
                    href={desk.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {desk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Publication column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 mb-4">
              Publication
            </h3>
            <ul className="space-y-2.5 text-[0.875rem]">
              <li>
                <Link
                  href="/"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Homepage
                </Link>
              </li>
              {INSTITUTIONAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#newsletter"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Weekly Briefing
                </Link>
              </li>
              <li>
                <Link
                  href="/sitemap.xml"
                  className="text-white/80 hover:text-white transition-colors"
                >
                  Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Editorial Standards / Correspondence column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 mb-4">
              Coverage Focus
            </h3>
            <p className="text-[0.84rem] leading-[1.6] text-white/70">
              Built for global industry executives, researchers, agronomists,
              legal counsel, and public-sector policymakers.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
              Editorial Standards
            </p>
            <p className="mt-1.5 text-[0.8125rem] leading-[1.55] text-white/65">
              Independent analysis free from dispensary promotion, speculative
              hype, or unverified claims.
            </p>
          </div>
        </div>

        {/* Bottom legal & preview bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-white/55">
          <p>
            © {year} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right leading-[1.5]">
            {SITE_CONFIG.previewNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}

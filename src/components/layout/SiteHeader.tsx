"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Search } from "lucide-react";
import {
  SITE_CONFIG,
  SECTION_DESKS,
  INSTITUTIONAL_LINKS,
} from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchNoticeOpen, setSearchNoticeOpen] = useState(false);

  return (
    <header className="w-full bg-surface border-b border-border-hairline">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-forest focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider"
      >
        Skip to main content
      </a>

      {/* Top utility strip */}
      <div className="bg-paper border-b border-border-hairline">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[10px] sm:text-[11px]">
          <div className="flex items-center gap-3 text-ink-muted min-w-0">
            <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.1em] text-ink-secondary shrink-0">
              <Globe className="w-3 h-3 text-forest" aria-hidden="true" />
              {SITE_CONFIG.editionLabel}
            </span>
            <span
              className="hidden sm:inline text-border-strong"
              aria-hidden="true"
            >
              |
            </span>
            <span className="hidden sm:inline truncate">
              Foundation Preview Edition — Sample Editorial Layout
            </span>
          </div>
          <nav
            aria-label="Institutional navigation"
            className="hidden md:flex items-center gap-5 text-[10px] font-medium uppercase tracking-[0.1em] text-ink-muted shrink-0"
          >
            {INSTITUTIONAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-forest transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Main editorial masthead */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-5 md:py-7">
          {/* Left slot: Mobile menu toggle or desktop descriptor */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open section menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center p-2 -ml-2 text-ink hover:text-forest transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="hidden lg:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-forest font-medium">
                Global Industry Desk
              </p>
              <p className="text-[11px] text-ink-muted mt-0.5">
                Business · Science · Policy · Hemp
              </p>
            </div>
          </div>

          {/* Center publication wordmark */}
          <div className="text-center">
            <Link
              href="/"
              className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-4"
            >
              <span className="font-editorial block text-[1.65rem] sm:text-[2.35rem] md:text-[2.85rem] font-bold tracking-[-0.03em] leading-none text-ink group-hover:text-forest transition-colors whitespace-nowrap">
                Cannabis Reportage
              </span>
              <span className="block mt-1.5 font-mono text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.2em] text-ink-muted">
                Independent International Publication
              </span>
            </Link>
          </div>

          {/* Right slot: Search placeholder + Subscribe anchor */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchNoticeOpen((prev) => !prev)}
              aria-label="Search publication archive (placeholder)"
              aria-expanded={searchNoticeOpen}
              className="inline-flex items-center justify-center p-2 text-ink-secondary hover:text-forest transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              href="/#newsletter"
              className="hidden sm:inline-flex items-center bg-forest text-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] hover:bg-forest-hover transition-colors whitespace-nowrap"
            >
              Briefing
            </Link>
          </div>
        </div>

        {/* Optional subtle search placeholder panel */}
        {searchNoticeOpen ? (
          <div
            role="status"
            className="mb-4 border border-border-hairline bg-paper px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[0.8125rem] text-ink-secondary"
          >
            <p>
              Archive search will be enabled once the editorial CMS and content
              index are connected. Use the section navigation below to browse
              desks.
            </p>
            <button
              type="button"
              onClick={() => setSearchNoticeOpen(false)}
              className="text-[10px] font-semibold uppercase tracking-[0.1em] text-forest hover:text-forest-hover self-start sm:self-center cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : null}
      </div>

      {/* Primary desktop section navigation */}
      <nav
        aria-label="Primary sections"
        className="border-t border-b border-ink/15 bg-surface hidden lg:block"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center justify-center gap-6 xl:gap-8 h-11 overflow-x-auto no-scrollbar">
            {SECTION_DESKS.map((desk) => {
              const isActive =
                pathname === desk.href || pathname.startsWith(`${desk.href}/`);
              return (
                <li key={desk.href} className="shrink-0 h-full flex items-center">
                  <Link
                    href={desk.href}
                    className={`relative h-full inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.09em] transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-forest"
                        : "text-ink-secondary hover:text-forest"
                    }`}
                  >
                    {desk.label}
                    {isActive ? (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-forest"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile slide-over navigation drawer */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Publication sections menu"
        >
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-[85vw] max-w-[340px] bg-surface h-full flex flex-col border-r border-border-hairline shadow-xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border-hairline">
              <span className="font-editorial text-[1.2rem] font-bold tracking-[-0.02em] text-ink">
                Cannabis Reportage
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-ink-secondary hover:text-forest cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-5 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-3">
                Editorial Desks
              </p>
              <ul className="divide-y divide-border-hairline">
                <li>
                  <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-3 text-[0.95rem] font-medium ${
                      pathname === "/" ? "text-forest" : "text-ink"
                    }`}
                  >
                    Homepage
                  </Link>
                </li>
                {SECTION_DESKS.map((desk) => {
                  const isActive = pathname === desk.href;
                  return (
                    <li key={desk.href}>
                      <Link
                        href={desk.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block py-3 text-[0.95rem] font-medium ${
                          isActive ? "text-forest" : "text-ink"
                        }`}
                      >
                        {desk.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mt-7 mb-3">
                Publication
              </p>
              <ul className="space-y-2.5">
                {INSTITUTIONAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[0.9rem] text-ink-secondary hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="p-5 border-t border-border-hairline bg-paper">
              <Link
                href="/#newsletter"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center bg-forest text-white py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-forest-hover transition-colors"
              >
                Weekly Briefing
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

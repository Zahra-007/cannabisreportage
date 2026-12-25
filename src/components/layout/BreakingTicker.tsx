import Link from "next/link";
import { TICKER_ITEMS } from "@/data/editorial";

export function BreakingTicker() {
  return (
    <div
      aria-label="Latest editorial briefings"
      className="bg-paper-warm border-b border-border-hairline"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 flex items-stretch h-10">
        {/* Label badge */}
        <div className="bg-forest text-white px-3 sm:px-3.5 flex items-center gap-2 shrink-0 -ml-4 sm:ml-0">
          <span
            className="w-1.5 h-1.5 rounded-full bg-white/85"
            aria-hidden="true"
          />
          <span className="font-mono text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.12em] whitespace-nowrap">
            Latest Briefings
          </span>
        </div>

        {/* Scrolling briefing strip */}
        <div className="ticker-container relative flex-1 overflow-hidden flex items-center pl-4">
          <div className="ticker-track items-center">
            {TICKER_ITEMS.map((item, idx) => (
              <div
                key={`primary-${idx}`}
                className="flex items-center shrink-0 pr-8"
              >
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-forest mr-2">
                  {item.desk}
                </span>
                <Link
                  href={item.href}
                  className="text-[12px] text-ink-secondary hover:text-forest hover:underline underline-offset-2 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
                <span
                  className="ml-8 text-border-strong text-[10px]"
                  aria-hidden="true"
                >
                  ■
                </span>
              </div>
            ))}
            {TICKER_ITEMS.map((item, idx) => (
              <div
                key={`dup-${idx}`}
                aria-hidden="true"
                className="ticker-duplicate flex items-center shrink-0 pr-8"
              >
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.1em] text-forest mr-2">
                  {item.desk}
                </span>
                <Link
                  href={item.href}
                  tabIndex={-1}
                  className="text-[12px] text-ink-secondary hover:text-forest hover:underline underline-offset-2 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
                <span className="ml-8 text-border-strong text-[10px]">■</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

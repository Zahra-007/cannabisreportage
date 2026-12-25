"use client";

import { useState, type FormEvent } from "react";
import { Mail, Check } from "lucide-react";

export function NewsletterBox() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="border-t-2 border-forest bg-surface border-b border-border-hairline"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-forest mb-2.5">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]">
                Editorial Briefing · Weekly Digest
              </span>
            </div>
            <h2
              id="newsletter-heading"
              className="font-editorial text-[1.85rem] sm:text-[2.2rem] font-semibold tracking-[-0.025em] leading-[1.15] text-ink"
            >
              International intelligence delivered with editorial restraint.
            </h2>
            <p className="mt-3 text-[0.95rem] leading-[1.62] text-ink-secondary max-w-2xl">
              Planned weekly briefing summarizing regulatory shifts, scientific
              standards, business fundamentals, and industrial hemp
              developments for global professionals, researchers, and
              policymakers.
            </p>
          </div>

          <div className="lg:col-span-5">
            {submitted ? (
              <div
                role="status"
                className="border border-forest/30 bg-forest-tint p-5 text-[0.875rem] leading-[1.55] text-ink-secondary"
              >
                <div className="flex items-center gap-2 text-forest font-semibold mb-1.5">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Preview interaction recorded locally</span>
                </div>
                <p>
                  This newsletter module is a visual placeholder for the
                  foundation build. No backend service is connected, and no
                  email address has been stored or transmitted.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail("");
                  }}
                  className="mt-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-forest underline underline-offset-4 hover:text-forest-hover cursor-pointer"
                >
                  Reset form
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-3"
                aria-label="Newsletter signup placeholder"
              >
                <label
                  htmlFor="newsletter-email"
                  className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted"
                >
                  Work or institutional email
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="name@organization.com"
                    className="flex-1 min-w-0 bg-paper border border-border-strong px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-colors rounded-none"
                  />
                  <button
                    type="submit"
                    className="bg-forest text-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-forest-hover transition-colors whitespace-nowrap rounded-none cursor-pointer"
                  >
                    Preview Signup
                  </button>
                </div>
                <p className="text-[11px] leading-[1.45] text-ink-muted">
                  Visual placeholder only. Newsletter backend integration is
                  deferred to a later phase.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

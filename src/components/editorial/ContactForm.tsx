"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";

const INQUIRY_OPTIONS = [
  "Editorial Tip / Newsroom Desk",
  "Research & Peer-Review Submission",
  "Policy & Institutional Inquiry",
  "Media & Syndication Request",
  "Commercial & Partnerships",
  "General Correspondence",
] as const;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="border border-forest/30 bg-forest-tint p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 text-forest font-semibold mb-2">
          <Check className="w-4 h-4" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.1em]">
            Placeholder submission acknowledged
          </span>
        </div>
        <h3 className="font-editorial text-[1.4rem] font-semibold text-ink">
          No message was transmitted.
        </h3>
        <p className="mt-2 text-[0.92rem] leading-[1.6] text-ink-secondary">
          This contact form is a visual frontend placeholder for the initial
          publication setup. Email delivery and CMS storage will be integrated
          in a subsequent phase.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 border border-forest text-forest px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] hover:bg-forest hover:text-white transition-colors cursor-pointer"
        >
          Return to form
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 bg-surface border border-border-hairline p-6 sm:p-8"
      aria-label="Contact form placeholder"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted mb-1.5"
          >
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            placeholder="Your name"
            className="w-full bg-paper border border-border-strong px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted mb-1.5"
          >
            Organization (optional)
          </label>
          <input
            id="contact-org"
            name="organization"
            type="text"
            placeholder="Institution or company"
            className="w-full bg-paper border border-border-strong px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest rounded-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted mb-1.5"
          >
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="name@organization.com"
            className="w-full bg-paper border border-border-strong px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest rounded-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-desk"
            className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted mb-1.5"
          >
            Routing desk
          </label>
          <select
            id="contact-desk"
            name="desk"
            defaultValue={INQUIRY_OPTIONS[0]}
            className="w-full bg-paper border border-border-strong px-3.5 py-2.5 text-[0.9rem] text-ink focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest rounded-none"
          >
            {INQUIRY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted mb-1.5"
        >
          Inquiry details
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          placeholder="Outline your question, briefing topic, or correspondence..."
          className="w-full bg-paper border border-border-strong px-3.5 py-2.5 text-[0.9rem] text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest rounded-none resize-y"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
        <p className="text-[11px] text-ink-muted">
          Visual placeholder only — form submissions are not connected to an
          email backend yet.
        </p>
        <button
          type="submit"
          className="bg-forest text-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-forest-hover transition-colors whitespace-nowrap rounded-none cursor-pointer"
        >
          Send Preview Inquiry
        </button>
      </div>
    </form>
  );
}

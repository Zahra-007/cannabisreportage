import { Info } from "lucide-react";

type PreviewBannerProps = {
  message?: string;
};

export function PreviewBanner({
  message = "Editorial Preview Template — This entry demonstrates layout, hierarchy, and desk taxonomy using non-fabricated briefing copy. No live news claims or third-party facts are asserted.",
}: PreviewBannerProps) {
  return (
    <div
      role="note"
      className="flex items-start gap-2.5 bg-forest-tint border border-border-hairline border-l-2 border-l-forest px-4 py-3 text-[0.8125rem] leading-[1.5] text-ink-secondary"
    >
      <Info
        className="w-4 h-4 text-forest shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <p>{message}</p>
    </div>
  );
}

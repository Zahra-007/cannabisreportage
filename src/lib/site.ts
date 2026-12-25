export const SITE_CONFIG = {
  name: "Cannabis Reportage",
  shortName: "Cannabis Reportage",
  tagline: "Independent International Cannabis Industry Publication",
  description:
    "Independent international journalism, regulatory analysis, scientific briefings, and industrial hemp coverage for global professionals, businesses, researchers, and policymakers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cannabisreportage.com",
  locale: "en_US",
  language: "en",
  editionLabel: "International Edition",
  previewNotice:
    "Foundation preview edition — displaying structured editorial placeholder briefings with no fabricated news claims.",
  editorialEmail: "editorial@cannabisreportage.example",
  pressEmail: "desk@cannabisreportage.example",
  commercialEmail: "partnerships@cannabisreportage.example",
} as const;

export type NavItem = {
  label: string;
  shortLabel: string;
  href: string;
  slug: string;
  description: string;
};

export const SECTION_DESKS: NavItem[] = [
  {
    label: "Industry News",
    shortLabel: "Industry",
    href: "/industry-news",
    slug: "industry-news",
    description:
      "International developments shaping commercial cannabis operations, supply chains, licensing frameworks, and institutional oversight.",
  },
  {
    label: "Cannabis Business",
    shortLabel: "Business",
    href: "/cannabis-business",
    slug: "cannabis-business",
    description:
      "Capital allocation, market structure, corporate governance, cross-border trade dynamics, and operator economics.",
  },
  {
    label: "Science & Research",
    shortLabel: "Science",
    href: "/science-research",
    slug: "science-research",
    description:
      "Analytical chemistry, cannabinoid pharmacology, agronomy trials, testing standardization, and peer-reviewed methodology.",
  },
  {
    label: "Laws & Policy",
    shortLabel: "Policy",
    href: "/laws-policy",
    slug: "laws-policy",
    description:
      "Comparative regulatory analysis, public health rulemaking, licensing architecture, taxation models, and international treaty context.",
  },
  {
    label: "Hemp & Industrial",
    shortLabel: "Hemp",
    href: "/hemp-industrial",
    slug: "hemp-industrial",
    description:
      "Low-THC fiber, grain, hurd, biocomposites, sustainable construction materials, and agricultural processing infrastructure.",
  },
  {
    label: "Cultivation & Tech",
    shortLabel: "Cultivation",
    href: "/cultivation-technology",
    slug: "cultivation-technology",
    description:
      "Controlled-environment horticulture, energy efficiency, environmental monitoring, post-harvest handling, and automation systems.",
  },
  {
    label: "Medical Cannabis",
    shortLabel: "Medical",
    href: "/medical-cannabis",
    slug: "medical-cannabis",
    description:
      "Clinical prescribing frameworks, pharmaceutical manufacturing standards, pharmacovigilance, and patient access models.",
  },
];

export const INSTITUTIONAL_LINKS = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function getDeskBySlug(slug: string): NavItem | undefined {
  return SECTION_DESKS.find((desk) => desk.slug === slug);
}

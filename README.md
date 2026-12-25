# Cannabis Reportage

Independent international cannabis industry publication built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**, configured for **Vercel** deployment.

## Project Structure

```text
src/
  app/
    layout.tsx                  # Root layout, Google Fonts, metadata, JSON-LD
    globals.css                 # Design tokens and editorial utilities
    page.tsx                    # Publication homepage
    industry-news/page.tsx      # Industry News desk
    cannabis-business/page.tsx  # Cannabis Business desk
    science-research/page.tsx   # Science & Research desk
    laws-policy/page.tsx        # Laws & Policy desk
    hemp-industrial/page.tsx    # Hemp & Industrial Applications desk
    cultivation-technology/     # Cultivation & Technology desk
    medical-cannabis/page.tsx   # Medical Cannabis desk
    about/page.tsx              # Publication charter and principles
    contact/page.tsx            # Contact routing and placeholder form
    articles/[slug]/page.tsx    # Static article briefing template
    not-found.tsx               # 404 editorial fallback
    sitemap.ts                  # XML sitemap generator
    robots.ts                   # Robots.txt configuration
  components/
    editorial/                  # Cards, headers, desk template, banners, forms
    layout/                     # Masthead header, ticker, footer
  data/
    editorial.ts                # Structured preview briefing content & taxonomy
  lib/
    site.ts                     # Brand configuration and desk metadata
public/
  images/                       # Local editorial photography optimized via next/image
```

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the development server
- `npm run build` — Build for production
- `npm run start` — Serve the production build locally
- `npm run lint` — Run ESLint checks
- `npm run typecheck` — Run TypeScript type checks

## Environment Variables

Copy `.env.example` to `.env.local` if you want to override the canonical site URL used in metadata, Open Graph tags, `sitemap.xml`, and `robots.txt`:

```env
NEXT_PUBLIC_SITE_URL=https://cannabisreportage.com
```

## Preview Edition Notice

This initial foundation build uses structured, non-fabricated placeholder briefings to establish layout, typography, navigation, and SEO architecture. No CMS, database, authentication, newsletter backend, or email delivery service is connected yet.

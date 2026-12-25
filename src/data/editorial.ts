export type DeskSlug =
  | "industry-news"
  | "cannabis-business"
  | "science-research"
  | "laws-policy"
  | "hemp-industrial"
  | "cultivation-technology"
  | "medical-cannabis";

export type ArticleFormat =
  | "Lead Briefing"
  | "Sector Analysis"
  | "Policy Desk"
  | "Research Note"
  | "Field Report"
  | "Market Guide"
  | "Explainer";

export type Article = {
  slug: string;
  title: string;
  deck: string;
  desk: DeskSlug;
  deskLabel: string;
  format: ArticleFormat;
  region: string;
  readTime: string;
  byline: string;
  updatedLabel: string;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
  body: string[];
  featured?: boolean;
  trendingRank?: number;
};

export const TICKER_ITEMS: {
  label: string;
  desk: string;
  href: string;
}[] = [
  {
    label: "Regulatory architecture: How jurisdictions structure phased commercial licensing",
    desk: "Policy Desk",
    href: "/articles/phased-licensing-frameworks-guide",
  },
  {
    label: "Quality standards: Comparing GMP and ISO pathways across medical export corridors",
    desk: "Industry",
    href: "/articles/gmp-and-iso-quality-pathways",
  },
  {
    label: "Capital discipline: Core balance-sheet metrics operators track in mature markets",
    desk: "Business",
    href: "/articles/balance-sheet-discipline-overview",
  },
  {
    label: "Analytical chemistry: Why inter-laboratory calibration remains a foundational challenge",
    desk: "Science",
    href: "/articles/inter-laboratory-calibration-standards",
  },
  {
    label: "Industrial materials: Decortication bottlenecks in scaling European hemp supply chains",
    desk: "Hemp",
    href: "/articles/hemp-decortication-supply-chain-readiness",
  },
];

export const ARTICLES: Article[] = [
  {
    slug: "phased-licensing-frameworks-guide",
    title: "Evaluating Phased Licensing: How Global Markets Balance Oversight and Commercial Scale",
    deck: "An editorial framework examining how policymakers sequence cultivation approvals, laboratory accreditation, and distribution controls before opening broader regulated markets.",
    desk: "industry-news",
    deskLabel: "Industry News",
    format: "Lead Briefing",
    region: "International",
    readTime: "7 min read",
    byline: "Cannabis Reportage Editorial Desk",
    updatedLabel: "Preview Briefing · Edition 01",
    image: "/images/hero-featured.jpg",
    imageAlt:
      "Contemporary botanical research glasshouse and steel facility under overcast morning light",
    featured: true,
    trendingRank: 1,
    keyTakeaways: [
      "Sequenced rollouts prioritize testing capacity and track-and-trace infrastructure prior to expanding retail or export volume.",
      "Divergent national standards create compliance friction for multi-jurisdiction operators and pharmaceutical importers.",
      "Clear municipal zoning rules and predictable licensing timelines are widely cited as stabilizing factors for long-term investment.",
    ],
    body: [
      "Across emerging and established regulatory regimes, governments face a shared structural tension: establishing credible oversight fast enough to support legal supply without outpacing laboratory, customs, or enforcement capacity. This briefing outlines the recurring policy mechanics used in phased rollout models.",
      "In early-stage frameworks, licensing authorities typically concentrate first on upstream production and accredited analytical testing. Separating cultivation approvals from wholesale distribution allows regulators to audit record-keeping, pesticide screening, and security protocols before transaction volume accelerates.",
      "As programs mature, cross-border harmonization becomes the central operational challenge. Differing limits on contaminants, stability documentation, and packaging disclosures mean that product dossiers assembled for one health authority frequently require re-validation in neighboring jurisdictions.",
      "For corporate executives, researchers, and policymakers reading Cannabis Reportage, this editorial template illustrates how our Industry News desk synthesizes regulatory structure without substituting speculation for verified reporting.",
    ],
  },
  {
    slug: "gmp-and-iso-quality-pathways",
    title: "Quality Assurance Across Borders: Comparing GMP and ISO Accreditation Expectations",
    deck: "A structured overview of the documentation, batch traceability, and facility design benchmarks shaping international medical and botanical supply chains.",
    desk: "industry-news",
    deskLabel: "Industry News",
    format: "Explainer",
    region: "Europe & Global",
    readTime: "5 min read",
    byline: "Standards & Operations Desk",
    updatedLabel: "Preview Briefing · Desk Guide",
    image: "/images/business-markets.jpg",
    imageAlt:
      "Modern European corporate boardroom overlooking an overcast financial district skyline",
    trendingRank: 3,
    keyTakeaways: [
      "Export-oriented producers increasingly design facilities around pharmaceutical-grade documentation from inception.",
      "ISO 17025 accreditation anchors analytical laboratory credibility across domestic and cross-border disputes.",
      "Batch release sign-off requires alignment between agricultural inputs, extraction controls, and stability testing.",
    ],
    body: [
      "International cannabis trade relies heavily on harmonized quality documentation. While domestic markets often rely on national agricultural codes, importing health agencies commonly benchmark incoming raw materials and finished extracts against pharmaceutical Good Manufacturing Practice expectations.",
      "Distinguishing between agricultural guidelines (GACP), manufacturing standards (EU-GMP or equivalent), and laboratory accreditation (ISO/IEC 17025) helps operators map capital expenditure to realistic market access pathways.",
      "This placeholder dispatch demonstrates the formatting used by Cannabis Reportage for technical explainers covering supply chains, logistics, and quality management.",
    ],
  },
  {
    slug: "balance-sheet-discipline-overview",
    title: "Capital Allocation Under Tighter Lending: Financial Fundamentals for Industry Operators",
    deck: "How commercial leadership teams evaluate unit economics, working capital cycles, and regulatory tax burdens when external equity remains selective.",
    desk: "cannabis-business",
    deskLabel: "Cannabis Business",
    format: "Sector Analysis",
    region: "Global Markets",
    readTime: "6 min read",
    byline: "Business & Markets Desk",
    updatedLabel: "Preview Analysis · Edition 01",
    image: "/images/business-markets.jpg",
    imageAlt:
      "Minimalist European corporate boardroom with floor-to-ceiling windows overlooking an overcast financial district",
    trendingRank: 2,
    keyTakeaways: [
      "Cash conversion cycles lengthen sharply when wholesale buyers delay settlement or hold excess inventory.",
      "Energy, labor, and compliance overhead form the primary controllable levers inside capital-intensive facilities.",
      "Governance rigor and audited reporting remain prerequisites for institutional banking and debt participation.",
    ],
    body: [
      "In capital-constrained sectors, top-line expansion offers limited protection against structural margin compression. Operators transitioning from rapid build-out phases to durable commercial footing tend to shift executive focus toward asset utilization, inventory turns, and debt service coverage.",
      "Across international jurisdictions, differing excise structures and indirect tax rules further complicate cross-market comparability. Analysts evaluating multi-country portfolios routinely separate underlying operational gross margin from jurisdiction-specific tax and licensing costs.",
      "This sample analysis showcases the presentation style for Cannabis Reportage's business coverage—emphasizing disciplined commercial framing rather than promotional market commentary.",
    ],
  },
  {
    slug: "cross-border-supply-chain-risks",
    title: "Mapping Logistics Risk in Regulated Botanical Trade Corridors",
    deck: "Key customs, cold-chain, insurance, and export-permit considerations governing cross-border shipment of regulated plant materials and extracts.",
    desk: "cannabis-business",
    deskLabel: "Cannabis Business",
    format: "Market Guide",
    region: "Global Trade",
    readTime: "5 min read",
    byline: "Business & Markets Desk",
    updatedLabel: "Preview Guide · Edition 01",
    image: "/images/science-research.jpg",
    imageAlt:
      "Clean pharmaceutical analytical research laboratory with glass volumetric flasks and precision instruments",
    keyTakeaways: [
      "Permit expiration windows require tight synchronization between exporters, freight forwarders, and customs brokers.",
      "Humidity and temperature excursions during transit can invalidate stability assumptions before arrival.",
    ],
    body: [
      "Regulated botanical shipments move through specialized freight channels that differ substantially from conventional agricultural commodities. Import and export authorizations typically bind each consignment to a specific weight, route, and receiving facility.",
      "Any disruption—ranging from port congestion to incomplete analytical certificates—can force quarantine delays that compress product shelf life. Leading trade desks build contingency buffers directly into quarterly procurement calendars.",
    ],
  },
  {
    slug: "governance-frameworks-private-operators",
    title: "Board Oversight and Compliance Readiness for Scaling Enterprises",
    deck: "Structuring internal audit committees, vendor due diligence, and regulatory reporting lines before pursuing institutional partnerships.",
    desk: "cannabis-business",
    deskLabel: "Cannabis Business",
    format: "Field Report",
    region: "North America & Europe",
    readTime: "4 min read",
    byline: "Business & Markets Desk",
    updatedLabel: "Preview Briefing · Desk Note",
    image: "/images/business-markets.jpg",
    imageAlt:
      "Corporate conference table in natural daylight overlooking an international city skyline",
    keyTakeaways: [
      "Documented anti-money-laundering and beneficial-ownership transparency shorten institutional diligence cycles.",
      "Clear separation between commercial targets and compliance sign-off reduces operational license exposure.",
    ],
    body: [
      "As regulated enterprises mature, informal compliance routines struggle to satisfy auditors, insurers, and cross-border counterparties. Establishing formal internal controls early lowers remediation costs when businesses expand into stricter jurisdictions.",
      "Key priorities generally include independent quality oversight, standardized financial close schedules, and verifiable third-party screening across agricultural and equipment vendors.",
    ],
  },
  {
    slug: "inter-laboratory-calibration-standards",
    title: "Methodological Standards in Cannabinoid Testing: Addressing Inter-Lab Variance",
    deck: "Why reference materials, sample homogenization, and validated chromatography protocols remain central to trustworthy potency and safety reporting.",
    desk: "science-research",
    deskLabel: "Science & Research",
    format: "Research Note",
    region: "Scientific Desk",
    readTime: "6 min read",
    byline: "Science & Research Desk",
    updatedLabel: "Preview Note · Methodology",
    image: "/images/science-research.jpg",
    imageAlt:
      "Clean pharmaceutical analytical research laboratory with amber glass flasks and precision chromatography equipment",
    trendingRank: 4,
    keyTakeaways: [
      "Moisture content differences and uneven subsampling account for substantial potency discrepancy across laboratories.",
      "Matrix-matched certified reference materials strengthen reproducibility across dry flower, oil, and formulated products.",
      "Proficiency-testing participation provides an objective benchmark for regulators overseeing private testing labs.",
    ],
    body: [
      "Reliable commercial markets and clinical trials depend on analytical results that remain comparable regardless of which laboratory inspects a batch. Yet botanical matrices introduce inherent variability that conventional pharmaceutical tablets rarely present.",
      "Harmonized sample preparation—including standardized grinding, drying corrections, and solvent extraction efficiencies—forms the foundation of reproducible High-Performance Liquid Chromatography (HPLC) testing.",
      "This editorial template reflects Cannabis Reportage's commitment to presenting scientific subjects with methodological caution and without overstated clinical claims.",
    ],
  },
  {
    slug: "stability-testing-formulated-extracts",
    title: "Evaluating Shelf-Life Protocols for Botanical Extracts and Formulations",
    deck: "An introduction to temperature, light, and oxygen degradation pathways tracked during ICH-style stability studies.",
    desk: "science-research",
    deskLabel: "Science & Research",
    format: "Research Note",
    region: "Analytical Science",
    readTime: "5 min read",
    byline: "Science & Research Desk",
    updatedLabel: "Preview Note · Edition 01",
    image: "/images/medical-clinical.jpg",
    imageAlt:
      "Minimalist dark amber glass dropper bottles resting on pale limestone in soft natural daylight",
    keyTakeaways: [
      "Amber glass, inert headspaces, and cold storage substantially slow oxidative cannabinoid and terpene drift.",
      "Accelerated aging tests inform early packaging decisions but do not replace real-time stability verification.",
    ],
    body: [
      "Maintaining label accuracy across a product's commercial lifecycle requires understanding how cannabinoids respond to heat, UV exposure, and container interactions. Formulators routinely evaluate carrier oil oxidation alongside active-compound retention.",
      "Clear stability protocols protect both patients relying on consistent dosing and manufacturers defending quality claims in regulated export markets.",
    ],
  },
  {
    slug: "legislative-drafting-taxation-models",
    title: "Comparing Taxation and Public-Health Tradeoffs in Regulated Markets",
    deck: "How statutory tax bases—weight, value, or potency—shape compliance incentives, illicit-market displacement, and municipal revenue stability.",
    desk: "laws-policy",
    deskLabel: "Laws & Policy",
    format: "Policy Desk",
    region: "Comparative Policy",
    readTime: "7 min read",
    byline: "Policy & Regulatory Desk",
    updatedLabel: "Preview Briefing · Policy",
    image: "/images/laws-policy.jpg",
    imageAlt:
      "Classical European limestone legislative courthouse exterior with grand columns under morning overcast sky",
    trendingRank: 5,
    keyTakeaways: [
      "Ad valorem, weight-based, and potency-tiered taxes each create distinct administrative costs and pricing distortions.",
      "Overly steep initial tax burdens can delay legal market migration and complicate public-health data collection.",
      "Periodic statutory review clauses allow legislatures to adjust rates as supply-chain costs normalize.",
    ],
    body: [
      "Tax policy serves dual objectives inside regulated cannabis frameworks: generating resources for oversight and public-health education while keeping regulated channels viable enough to displace unregulated supply.",
      "Policy researchers examine how tax design interacts with price elasticity, small-producer resilience, and auditing overhead. Weight-based levies are simple to administer but can penalize lower-value biomass; potency-tiered structures align more closely with product strength but depend heavily on trustworthy lab verification.",
      "This placeholder article illustrates the neutral, comparative policy journalism structure prepared for Cannabis Reportage.",
    ],
  },
  {
    slug: "municipal-zoning-and-licensing-design",
    title: "Balancing Local Control With Predictable National Licensing Rules",
    deck: "Key legal questions that arise when municipal zoning ordinances intersect with national or state-level production authorizations.",
    desk: "laws-policy",
    deskLabel: "Laws & Policy",
    format: "Policy Desk",
    region: "Governance",
    readTime: "5 min read",
    byline: "Policy & Regulatory Desk",
    updatedLabel: "Preview Briefing · Desk Note",
    image: "/images/laws-policy.jpg",
    imageAlt:
      "Symmetrical limestone government building facade framed by trimmed evergreen hedges",
    keyTakeaways: [
      "Ambiguous buffer-zone formulas frequently become the leading cause of licensing litigation and project delay.",
      "Transparent public-comment windows strengthen community legitimacy without halting approved infrastructure.",
    ],
    body: [
      "Even after national legislatures enact enabling statutes, practical market access is routinely decided at the municipal planning counter. Odor mitigation rules, agricultural land designations, and utility capacity assessments shape where facilities can lawfully operate.",
      "Clear statutory alignment between national licensing bodies and local planning offices reduces conflicting approvals and administrative bottlenecks.",
    ],
  },
  {
    slug: "hemp-decortication-supply-chain-readiness",
    title: "Industrial Hemp at Scale: Evaluating Decortication and Processing Infrastructure",
    deck: "Why regional processing capacity—not field acreage alone—determines whether hemp fiber and hurd can compete in commercial construction and textiles.",
    desk: "hemp-industrial",
    deskLabel: "Hemp & Industrial",
    format: "Field Report",
    region: "Agriculture & Industry",
    readTime: "6 min read",
    byline: "Industrial Hemp Desk",
    updatedLabel: "Preview Report · Edition 01",
    image: "/images/hemp-industrial.jpg",
    imageAlt:
      "Stacked natural raw industrial hemp fiber bales and architectural hempcrete blocks in a sunlit European materials studio",
    keyTakeaways: [
      "Transport costs for bulky raw stalks anchor economically viable processing facilities near farming regions.",
      "Dual-purpose fiber and hurd revenue streams improve farm-gate economics compared with single-output harvests.",
      "Building-code certification and consistent moisture specs remain decisive for architectural adoption.",
    ],
    body: [
      "Industrial hemp attracts growing attention from construction engineers, textile mills, and biocomposite manufacturers seeking lower-embodied-carbon feedstocks. Yet moving from pilot demonstrations to predictable industrial supply depends overwhelmingly on midstream processing.",
      "Primary decortication—mechanically separating long bast fibers from woody inner hurd—requires sustained capital utilization, uniform feedstock retting, and reliable offtake contracts across multiple industrial buyers.",
      "This editorial preview highlights the pragmatic industrial lens Cannabis Reportage applies to non-intoxicating hemp markets.",
    ],
  },
  {
    slug: "hempcrete-building-code-adoption",
    title: "Hempcrete in Commercial Architecture: Technical Specs and Code Pathways",
    deck: "Examining thermal performance, vapor permeability, fire ratings, and insurance considerations for lime-hemp wall assemblies.",
    desk: "hemp-industrial",
    deskLabel: "Hemp & Industrial",
    format: "Explainer",
    region: "Construction",
    readTime: "5 min read",
    byline: "Industrial Hemp Desk",
    updatedLabel: "Preview Guide · Materials",
    image: "/images/hemp-industrial.jpg",
    imageAlt:
      "Close-up texture of architectural hempcrete blocks and natural fiber bales in warm daylight",
    keyTakeaways: [
      "Prefabricated wall panels offer tighter curing predictability than cast-in-place site installations.",
      "Standardized structural testing documentation streamlines municipal building-department reviews.",
    ],
    body: [
      "Architects evaluating bio-based building envelopes increasingly inspect hemp-lime composites for acoustic dampening, moisture buffering, and low-carbon material profiles. Because hempcrete is generally non-load-bearing, pairing it cleanly with structural timber or steel framing governs total project cost.",
      "Clear material grading for hurd particle size and binder consistency remains essential to broad contractor acceptance.",
    ],
  },
  {
    slug: "controlled-environment-energy-benchmarks",
    title: "Energy Efficiency in Controlled-Environment Horticulture: Core Operational Levers",
    deck: "Assessing LED spectrum tuning, HVAC dehumidification design, and heat-recovery integration across modern commercial glasshouses.",
    desk: "cultivation-technology",
    deskLabel: "Cultivation & Tech",
    format: "Field Report",
    region: "Horticulture Tech",
    readTime: "6 min read",
    byline: "Cultivation & Technology Desk",
    updatedLabel: "Preview Report · Systems",
    image: "/images/hero-featured.jpg",
    imageAlt:
      "Contemporary controlled-environment botanical glasshouse facility with steel framing under daylight",
    keyTakeaways: [
      "Dehumidification and latent cooling often rival lighting fixtures as top electricity cost drivers.",
      "Integrated environmental sensors allow closed-loop irrigation and vapor-pressure deficit tracking.",
      "Hybrid glasshouses balance solar gain against seasonal heating loads depending on regional latitude.",
    ],
    body: [
      "Electricity consumption remains one of the sharpest structural vulnerabilities facing indoor botanical cultivation. Facility engineers increasingly examine whole-envelope efficiency—integrating lighting heat output, insulation, air-exchange rates, and automated shade curtains—rather than upgrading single components in isolation.",
      "Standardized reporting of grams per kilowatt-hour and liters of water per kilogram harvested allows operations teams to benchmark sites objectively across climates.",
    ],
  },
  {
    slug: "post-harvest-drying-sensor-automation",
    title: "Precision Post-Harvest Control: Reducing Microbial Risk Without Over-Drying",
    deck: "How airflow modeling, water-activity monitoring, and cleanroom zoning protect batch consistency during curing and storage.",
    desk: "cultivation-technology",
    deskLabel: "Cultivation & Tech",
    format: "Market Guide",
    region: "Operations",
    readTime: "4 min read",
    byline: "Cultivation & Technology Desk",
    updatedLabel: "Preview Guide · Edition 01",
    image: "/images/hero-featured.jpg",
    imageAlt:
      "Botanical research glasshouse structure and concrete walkways designed for environmental precision",
    keyTakeaways: [
      "Water activity (aw) tracks microbial safety risk more precisely than bulk moisture percentage alone.",
      "Uniform rack airflow prevents localized microclimates that drive mold spoilage or terpene loss.",
    ],
    body: [
      "Post-harvest rooms bridge agricultural variability and laboratory-verified product release. Even carefully managed cultivation cycles can lose commercial value rapidly if drying rooms suffer uneven airflow or abrupt temperature swings.",
      "Continuous logging of relative humidity, dew point, and water activity gives quality teams auditable records prior to packaging and stability testing.",
    ],
  },
  {
    slug: "clinical-prescribing-frameworks-overview",
    title: "Medical Access Models: Comparing Prescription, Registry, and Pharmacy Pathways",
    deck: "A neutral primer on how national health systems govern physician authorization, product standardization, and pharmacovigilance reporting.",
    desk: "medical-cannabis",
    deskLabel: "Medical Cannabis",
    format: "Explainer",
    region: "Global Health",
    readTime: "6 min read",
    byline: "Medical & Clinical Desk",
    updatedLabel: "Preview Briefing · Clinical",
    image: "/images/medical-clinical.jpg",
    imageAlt:
      "Amber glass pharmaceutical bottles arranged beside a brushed steel tray and mortar on pale limestone",
    keyTakeaways: [
      "Reimbursement eligibility typically hinges on structured clinical evidence and standardized pharmaceutical dossiers.",
      "Post-marketing adverse-event reporting strengthens physician confidence across national prescribing networks.",
      "Clear differentiation between magistral preparations and licensed pharmaceuticals aids regulatory clarity.",
    ],
    body: [
      "Medical cannabis access programs differ dramatically across health systems. Some countries permit specialist physicians to prescribe unapproved botanical preparations through monitored registries; others restrict access strictly to licensed pharmaceutical formulations backed by completed clinical trial dossiers.",
      "Across all models, reliable dosing consistency, drug-interaction guidance, and active pharmacovigilance remain foundational pillars of clinical credibility.",
      "This preview article reflects Cannabis Reportage's evidence-led editorial posture on medical topics—presenting policy and clinical systems clearly without offering medical advice.",
    ],
  },
  {
    slug: "pharmacovigilance-and-patient-registries",
    title: "Designing Credible Patient Registries for Real-World Medical Evidence",
    deck: "Methodological elements that help longitudinal observational registries inform clinicians and health regulators responsibly.",
    desk: "medical-cannabis",
    deskLabel: "Medical Cannabis",
    format: "Research Note",
    region: "Clinical Systems",
    readTime: "5 min read",
    byline: "Medical & Clinical Desk",
    updatedLabel: "Preview Note · Edition 01",
    image: "/images/science-research.jpg",
    imageAlt:
      "Pharmaceutical research workbench with clear and amber volumetric glassware in diffused natural daylight",
    keyTakeaways: [
      "Observational registries cannot replace randomized controlled trials but can surface long-term safety signals.",
      "Standardized outcome questionnaires improve comparability across multi-center clinical cohorts.",
    ],
    body: [
      "Where randomized trial evidence remains incomplete, structured patient registries help clinicians document dosing trends, tolerability, and concomitant medication patterns over extended periods. Guarding against selection bias and attrition remains a primary methodological priority.",
    ],
  },
];

export const SECTOR_WATCH_TOPICS = [
  {
    code: "REG-01",
    title: "Licensing & Accreditation",
    summary: "Phased approvals, municipal zoning alignment, and GMP readiness across export hubs.",
    href: "/laws-policy",
  },
  {
    code: "FIN-02",
    title: "Capital & Balance Sheets",
    summary: "Cash-flow discipline, excise tax exposure, and institutional banking standards.",
    href: "/cannabis-business",
  },
  {
    code: "SCI-03",
    title: "Analytical Standardization",
    summary: "ISO 17025 lab calibration, contaminant screening, and extract stability testing.",
    href: "/science-research",
  },
  {
    code: "IND-04",
    title: "Industrial Bio-Materials",
    summary: "Hemp decortication capacity, building-code pathways, and fiber/hurd offtake.",
    href: "/hemp-industrial",
  },
] as const;

export const REGIONAL_DESKS = [
  {
    region: "Europe",
    focus: "Medical import standards, industrial hemp CAP rules, and phased national frameworks.",
  },
  {
    region: "North America",
    focus: "State-federal alignment, interstate compliance architecture, and mature operator economics.",
  },
  {
    region: "Asia-Pacific",
    focus: "Pharmaceutical-grade export pathways, research collaborations, and textile supply chains.",
  },
  {
    region: "Latin America & Africa",
    focus: "Outdoor cultivation economics, GMP export certification, and agricultural policy design.",
  },
] as const;

export function getFeaturedArticle(): Article {
  return ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
}

export function getArticlesByDesk(desk: DeskSlug): Article[] {
  return ARTICLES.filter((a) => a.desk === desk);
}

export function getTrendingArticles(): Article[] {
  return ARTICLES.filter((a) => typeof a.trendingRank === "number").sort(
    (a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99)
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

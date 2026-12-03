export const caseStudyTabs = [
  { id: "all", label: "All" },
  { id: "construction", label: "Construction" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "retail", label: "Retail" },
  { id: "healthcare", label: "Healthcare" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "hospitality", label: "Hospitality" },
  { id: "technology", label: "Technology" },
  { id: "ai", label: "AI" },
];

export const caseStudies = [
  {
    id: "construction",
    category: "construction",
    headerIndustry: "Construction",
    headerFocus: "Automation · Finance",
    tag: "CLIENT CASE STUDY · AUSTRALIA",
    title: "Automating an Australian builder to stop project losses.",
    client: "Mid-size residential & commercial builder",
    challenge:
      "Project P&L stayed opaque until month-end. Progress claims, variations and subcontractor invoices were reconciled manually in spreadsheets, which drove write-offs on fixed-price jobs.",
    whatWeDid:
      "Mapped quote-to-cash, automated job costing and progress claims, integrated finance with project management, and built dashboards for margin by job stage.",
    stats: [
      { value: "Fewer", label: "losses" },
      { value: "Healthier", label: "net margins" },
      { value: "Faster", label: "progress claims" },
    ],
  },
  {
    id: "manufacturing",
    category: "manufacturing",
    headerIndustry: "Manufacturing",
    headerFocus: "Operations · OEE",
    tag: "CLIENT CASE STUDY · AUSTRALIA",
    title: "Lifting OEE and on-time delivery at a components plant.",
    client: "Precision components manufacturer",
    challenge:
      "OEE data sat in silos on the shop floor. WIP built up between cells and late shipments eroded customer confidence and contract renewals.",
    whatWeDid:
      "Standardized production reporting, connected ERP to machine data, redesigned scheduling rules, and installed a daily management routine around throughput and OTIF.",
    stats: [
      { value: "Higher", label: "OEE & throughput" },
      { value: "Leaner", label: "WIP inventory" },
      { value: "On-time", label: "customer deliveries" },
    ],
  },
  {
    id: "retail",
    category: "retail",
    headerIndustry: "Retail",
    headerFocus: "Merchandising · Finance",
    tag: "CLIENT CASE STUDY · AUSTRALIA",
    title: "Fixing allocation and margins for a multi-store retailer.",
    client: "Multi-banner specialty retail group",
    challenge:
      "Store allocation relied on intuition. Markdowns compressed gross margin while high-demand SKUs stocked out in the wrong locations.",
    whatWeDid:
      "Rebuilt demand signals and allocation rules by grade, aligned labour rosters to footfall, and introduced margin reporting by category and banner.",
    stats: [
      { value: "Fewer", label: "stockouts" },
      { value: "Stronger", label: "gross margin" },
      { value: "Smarter", label: "labour scheduling" },
    ],
  },
  {
    id: "healthcare",
    category: "healthcare",
    headerIndustry: "Healthcare",
    headerFocus: "Revenue cycle · Admin",
    tag: "CLIENT CASE STUDY · AUSTRALIA",
    title: "Rebuilding the revenue cycle for a clinic network.",
    client: "Multi-site outpatient clinic network",
    challenge:
      "Claim denials and manual rework slowed cash collection. Front-desk and billing teams re-keyed data between the EMR and clearinghouse.",
    whatWeDid:
      "Cleaned registration and coding workflows, automated eligibility and claim scrubbing, and connected patient intake to billing end to end.",
    stats: [
      { value: "Fewer", label: "claim denials" },
      { value: "Faster", label: "reimbursements" },
      { value: "Less", label: "manual data entry" },
    ],
  },
  {
    id: "ecommerce",
    category: "ecommerce",
    headerIndustry: "Ecommerce",
    headerFocus: "Marketplace · D2C",
    tag: "CLIENT CASE STUDY · AUSTRALIA",
    title: "Profitable scale for a D2C brand on Amazon & Shopify.",
    client: "Consumer D2C brand (AU & US)",
    challenge:
      "Revenue grew on Amazon and Shopify but ad spend and listing operations did not scale profitably. Catalog updates lagged behind campaigns.",
    whatWeDid:
      "Unified margin and ad-cost views, automated listing updates and feed QA, and reset channel playbooks with guardrail KPIs.",
    stats: [
      { value: "Profitable", label: "channel growth" },
      { value: "Faster", label: "listing turnaround" },
      { value: "Lower", label: "ad cost of sale" },
    ],
  },
  {
    id: "hospitality",
    category: "hospitality",
    headerIndustry: "Hospitality",
    headerFocus: "Operations · Guest experience",
    tag: "SAMPLE",
    title: "Growing RevPAR across a boutique hotel group.",
    client: "Boutique hotel group (8 properties)",
    challenge:
      "RevPAR trailed local comps despite strong locations. F&B costs drifted and guest review scores varied widely by property.",
    whatWeDid:
      "Benchmarked pricing and occupancy, tightened procurement and menu engineering, and standardized guest-response workflows across sites.",
    stats: [
      { value: "Higher", label: "RevPAR" },
      { value: "Lower", label: "F&B cost" },
      { value: "Happier", label: "guest reviews" },
    ],
  },
  {
    id: "technology",
    category: "technology",
    headerIndustry: "Technology",
    headerFocus: "RevOps · Finance",
    tag: "SAMPLE",
    title: "RevOps and finance overhaul for a B2B SaaS scale-up.",
    client: "B2B SaaS company (Series B)",
    challenge:
      "Sales, marketing and finance used different pipeline and revenue definitions. Month-end close routinely slipped past day ten.",
    whatWeDid:
      "Aligned RevOps metrics and tooling, automated billing-to-recognition handoffs, and tightened stage criteria to shorten sales cycles.",
    stats: [
      { value: "Stronger", label: "revenue retention" },
      { value: "Faster", label: "month-end close" },
      { value: "Shorter", label: "sales cycles" },
    ],
  },
  {
    id: "ai",
    category: "ai",
    headerIndustry: "AI",
    headerFocus: "Document AI · Automation",
    tag: "SAMPLE",
    title: "From AI pilots to production for a distribution company.",
    client: "Wholesale distribution business",
    challenge:
      "Invoice and support automation pilots stalled in the lab. Leadership lacked confidence in data quality, controls and measurable ROI.",
    whatWeDid:
      "Prioritized high-volume document and ticket flows, deployed production AI with human-in-the-loop review, and tracked payback from week one.",
    stats: [
      { value: "Touchless", label: "invoice processing" },
      { value: "Automated", label: "support triage" },
      { value: "Rapid", label: "payback on AI" },
    ],
  },
];
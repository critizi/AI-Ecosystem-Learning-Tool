import type { EcosystemNode } from "../../src/schema/node";

export const samsungFoundry: EcosystemNode = {
  id: "samsung-foundry",
  name: "Samsung Foundry",
  layer: 4,
  type: "company",
  oneLiner:
    "The only leading-edge alternative to TSMC actually shipping, rebuilding credibility through a $16.5B Tesla anchor deal and aggressive 2nm pricing.",

  function:
    "Samsung Foundry fabricates chips for external customers on its SF2 (2nm gate-all-around) process family, alongside Samsung's internal Exynos and memory businesses. Its strategic role is second source: customers who cannot get TSMC allocation, want price leverage, or need US-located leading-edge capacity come to Samsung. The Taylor, Texas fab is the bet that US production of 2nm-class silicon wins business TSMC's Taiwan-first roadmap leaves open.",

  serves: ["tesla"],
  suppliedBy: ["asml", "wafer-fab-equipment", "silicon-wafers", "photoresist-chemicals"],

  keyPlayers: [
    {
      name: "Samsung Foundry",
      ticker: "005930.KS",
      role: "Second-place leading-edge foundry; SF2 family (SF2, SF2P, SF2P+, SF2X)",
      position: "Distant second to TSMC in advanced-node share; pricing 2nm wafers near $20k vs TSMC's reported $30k (2026)",
    },
    {
      name: "TSMC",
      ticker: "TSM",
      role: "The incumbent Samsung is chasing",
    },
  ],

  chokepointMoat:
    "Samsung's leverage is being the only other firm that can fabricate 2nm-class logic at volume today. The moat is thin by foundry standards: yield reputation lags TSMC, and the ecosystem (IP, packaging, design services) is shallower. What changed in 2025 is anchor demand: Tesla's $16.5B contract through 2033 gives Taylor a committed volume base, and TSMC's policy of keeping its newest node in Taiwan ('N-2' for overseas fabs) hands Samsung the US-soil 2nm market by default.",

  economics:
    "Foundry economics without foundry scale: heavy capex (Taylor targets 50,000 wafer starts per month on SF2/SF3P) against utilization that has historically run below TSMC's, which is why Samsung prices aggressively. The reported $20,000 2nm wafer price undercuts TSMC by roughly a third, trading margin for share. The parent's memory profits fund the foundry's persistence through loss-making years.",

  risks:
    "Yield is the existential variable: if SF2 yields disappoint at volume, the Tesla ramp slips and the credibility rebuild fails again, as it did at 3nm. Customer concentration on Tesla is high until AMD or Google convert their evaluations into volume. Competing against TSMC's ecosystem depth means winning on price, which caps the margin upside even in success.",

  currentDynamics:
    "Equipment move-in at Taylor began April 2026, targeting qualified 2nm risk production of Tesla AI5 wafers by end of Q2 2027, with full production on SF2P+ confirmed for 2027; Tesla's AI6 is allocated entirely to Taylor. Samsung began early review of a second Taylor fab in April 2026 amid 2nm demand, and reportedly plans to move its US semiconductor headquarters to Texas in 2026. AMD is sampling SF2P and Google's TPU team has visited Taylor to discuss volumes; neither is a committed win yet.",

  howToTrack: [
    "Samsung Electronics quarterly results, foundry segment commentary",
    "Taylor fab milestone reporting (TrendForce, Tom's Hardware, Korean press)",
    "Tesla AI5/AI6 production updates as the anchor volume signal",
    "Any AMD or Google volume commitment on SF2 (the share-shift trigger)",
  ],

  learnMore: [
    {
      label: "Mark Lapedus: 6 questions on the Samsung-Tesla foundry deal",
      url: "https://marklapedus.substack.com/p/6-pressing-questions-and-answers",
    },
    {
      label: "Tom's Hardware: Taylor fab 2026 plans and capacity target",
      url: "https://www.tomshardware.com/tech-industry/semiconductors/samsungs-taylor-texas-fab-could-herald-a-breakthrough-for-the-chipmaker-company-plans-2026-risk-production-new-production-flows-pellicles-for-euv-patterning-as-site-targets-50-000-wspm",
    },
  ],

  relationships: [
    { to: "tesla", kind: "partners", note: "$16.5B deal through 2033; AI6 exclusively at Taylor" },
    { to: "tsmc", kind: "competes", note: "Price challenger at 2nm; benefits from TSMC keeping newest nodes in Taiwan" },
    { to: "asml", kind: "depends_on", note: "EUV tools including pellicle-based patterning at Taylor" },
  ],

  sources: [
    {
      label: "TrendForce: Samsung accelerates US expansion, Taylor targets 2027 (Jun 2026)",
      url: "https://www.trendforce.com/news/2026/06/02/news-samsung-accelerates-u-s-expansion-as-taylor-fab-targets-2027-start-hq-reportedly-moves-to-texas-in-2026/",
    },
    {
      label: "Tom's Hardware: Samsung cuts 2nm wafer price to ~$20k, undercutting TSMC ~33%",
      url: "https://www.tomshardware.com/tech-industry/samsung-takes-a-scalpel-to-its-2nm-wafer-price-tag-bringing-it-down-to-usd20-000-korean-chipmaker-now-undercuts-rival-tsmc-by-33-percent",
    },
    {
      label: "EVXL: Taylor equipment move-in April 2026 for Tesla AI5/AI6",
      url: "https://evxl.co/2026/04/16/samsungs-taylor-texas-tesla-ai5-ai6-chips/",
    },
    {
      label: "TrendForce: Samsung benefits from TSMC N-2 rule as AMD, Google eye US 2nm (Dec 2025)",
      url: "https://www.trendforce.com/news/2025/12/23/news-samsung-set-to-benefit-from-tsmcs-n-2-rule-as-amd-google-reportedly-eye-u-s-2nm-production/",
    },
  ],
  asOf: "2026-06-09",
};

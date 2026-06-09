import type { EcosystemNode } from "../../src/schema/node";

export const advancedPackagingOsat: EcosystemNode = {
  id: "advanced-packaging-osat",
  name: "Advanced packaging & OSAT",
  layer: 4,
  type: "segment",
  oneLiner:
    "The assembly and test layer that turns wafers into shippable AI chips; the overflow valve for TSMC's CoWoS bottleneck.",

  function:
    "Outsourced semiconductor assembly and test (OSAT) firms package and test finished wafers. For AI silicon this means 2.5D integration (interposers connecting compute dies to HBM), through-silicon vias, and fan-out packaging. TSMC keeps leading-edge CoWoS largely in-house, so OSATs capture the overflow, the final assembly steps, and the broader advanced-packaging demand that AI created across the industry.",

  serves: ["nvidia", "amd", "broadcom"],
  suppliedBy: ["wafer-fab-equipment"],

  keyPlayers: [
    {
      name: "ASE Technology",
      ticker: "ASX",
      role: "Largest OSAT globally",
      position: "$18.5B revenue, 44.6% share of the top-10 OSAT group (2025); advanced packaging/test revenue more than doubling from $600M (2024) toward $1.6B (2025)",
    },
    {
      name: "Amkor",
      ticker: "AMKR",
      role: "Second-largest OSAT; building US advanced packaging in Arizona",
      position: "Record advanced packaging revenue in 2025; $2.5B to $3.0B capex planned for 2026",
    },
    {
      name: "TSMC",
      ticker: "TSM",
      role: "Keeps leading-edge CoWoS in-house; sets the segment's demand overflow",
    },
  ],

  chokepointMoat:
    "Packaging became a chokepoint when AI chips made the package the product: an accelerator is compute dies plus HBM unified by an interposer, and capacity for that integration is scarcer than wafer capacity. The OSAT moat is process scale and customer qualification rather than deep IP, which caps pricing power below the foundries. Advanced packaging carries 3x to 10x the average selling price of traditional packaging, pulling segment economics upward as AI mix grows.",

  economics:
    "OSAT economics are traditionally thin-margin and labor-and-capital intensive, but the AI mix shift is the story: advanced packaging ASPs run 3x to 10x traditional packaging. Amkor's $2.5B to $3.0B 2026 capex plan, against a company of its size, signals how aggressively the segment is investing to meet HPC demand. Cyclicality follows semiconductor units broadly; the AI sub-segment currently runs supply-constrained.",

  risks:
    "Foundry encroachment is structural: TSMC, Samsung, and Intel all expand in-house advanced packaging, keeping the highest-value integration captive. OSATs concentrate in Taiwan, Korea, and Southeast Asia, sharing the chain's geographic risk. A unit downturn in mainstream semis (autos, mobile) hits the legacy business that still funds most OSAT revenue.",

  currentDynamics:
    "Amkor broke ground on a $2B Arizona plant to give the US onshore advanced packaging and test, positioned alongside TSMC's Arizona fabs so chips no longer ship to Asia for assembly. ASE forecast its advanced packaging and test revenue to more than double in 2025 and momentum continues into 2026. The whole segment is capacity-adding on AI demand: 2026 is an investment-surge year (Amkor's record capex plan).",

  howToTrack: [
    "ASE and Amkor quarterly results, advanced packaging revenue disclosure",
    "TSMC CoWoS capacity announcements (in-house capacity sets OSAT overflow)",
    "Amkor Arizona plant milestones",
    "TechSearch and Yole advanced packaging market reports",
  ],

  learnMore: [
    {
      label: "Top 10 OSAT companies (2026 update)",
      url: "https://www.marketresearchreports.com/blog/2026/05/28/top-10-osat-companies-world-updated-2026",
    },
    { label: "ASE Technology investor relations", url: "https://www.aseglobal.com/en/investor" },
  ],

  relationships: [
    { to: "tsmc", kind: "partners", note: "Captures overflow from in-house CoWoS; Amkor co-located with TSMC Arizona" },
    { to: "nvidia", kind: "supplies", note: "Assembly and test on AI accelerators" },
    { to: "amd", kind: "supplies" },
    { to: "hbm-memory", kind: "partners", note: "HBM stacks integrated at the packaging step" },
  ],

  sources: [
    {
      label: "Market Research Reports: top 10 OSAT companies, ASE share (May 2026)",
      url: "https://www.marketresearchreports.com/blog/2026/05/28/top-10-osat-companies-world-updated-2026",
    },
    {
      label: "FinancialContent: Amkor 2026 capex surge on AI packaging demand (Feb 2026)",
      url: "https://markets.financialcontent.com/stocks/article/marketminute-2026-2-12-amkor-technology-shatters-expectations-ai-driven-advanced-packaging-boom-triggers-massive-2026-investment-surge",
    },
    {
      label: "IntelMarketResearch: Amkor $2B Arizona advanced packaging plant",
      url: "https://www.intelmarketresearch.com/blog/311/wafer-packagingtesting-service-market",
    },
  ],
  asOf: "2026-06-09",
};

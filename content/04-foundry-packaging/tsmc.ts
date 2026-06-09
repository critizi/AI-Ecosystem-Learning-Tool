import type { EcosystemNode } from "../../src/schema/node";

export const tsmc: EcosystemNode = {
  id: "tsmc",
  name: "TSMC",
  layer: 4,
  type: "company",
  oneLiner:
    "The dominant contract chip manufacturer. Nearly every leading-edge AI accelerator is fabricated and packaged by TSMC.",

  function:
    "TSMC fabricates advanced logic chips for fabless designers and assembles them into AI-grade packages. Customers hand over chip designs; TSMC turns them into working silicon on its N5, N3, and N2 process nodes, then bonds compute dies to HBM memory stacks using its CoWoS advanced packaging line. It is the execution layer for the entire fabless ecosystem: Nvidia, AMD, Broadcom, and Apple all depend on it for their flagship parts.",

  serves: ["nvidia", "amd", "broadcom", "apple"],
  suppliedBy: ["asml", "applied-materials", "lam-research", "tokyo-electron", "silicon-wafers", "photoresist-chemicals"],

  keyPlayers: [
    {
      name: "TSMC",
      ticker: "TSM",
      role: "Leading-edge logic foundry and CoWoS advanced packaging",
      position:
        "Advanced technologies (7nm and below) were 74% of wafer revenue in Q1 2026; N3 alone was 25%",
    },
    {
      name: "Samsung Foundry",
      ticker: "005930.KS",
      role: "Distant second source at leading edge; SF2 node competes with N2",
      position: "Single-digit share of leading-edge external foundry volume, 2025 (approximate)",
    },
    {
      name: "Intel Foundry",
      ticker: "INTC",
      role: "Aspiring leading-edge competitor with 18A node; mostly internal volume today",
      position: "External foundry share immaterial as of early 2026",
    },
  ],

  chokepointMoat:
    "TSMC is the single largest chokepoint in the AI value chain. Its N3, N5, and N2 capacity is reported as fully booked through 2027, and CoWoS packaging lead times run 50 plus weeks, so TSMC's allocation decisions effectively ration global AI compute. Nvidia is estimated to hold roughly 60% of 2026 CoWoS allocation, Broadcom about 15%, AMD about 11% (Silicon Analysts, Q1 2026, approximate). The moat is cumulative yield learning, process leadership, and customer co-design lock-in. No customer has a credible second source at the leading edge.",

  economics:
    "Foundry economics at the leading edge are scale economics. Q1 2026 revenue was $35.9B, up 40.6% year over year, with a record 66.2% gross margin, evidence of real pricing power. 2026 capex is guided to the high end of $52B to $56B, roughly a third of revenue, with 10% to 20% of capex going to advanced packaging. Depreciation is the largest cost line, so utilization swings drive margin cyclicality. The current AI cycle has pushed utilization and pricing to record levels simultaneously.",

  risks:
    "Geopolitical concentration is the defining risk: the overwhelming majority of leading-edge capacity sits in Taiwan. Customer concentration is second; Apple and Nvidia together drive a large share of revenue. A reversal in the AI capex cycle would hit utilization, and margin, with high operating leverage. Overseas fabs in Arizona and Japan dilute gross margin relative to Taiwan fabs. Competitive risk from Intel 18A and Samsung SF2 is real but modest in the near term.",

  currentDynamics:
    "Q1 2026 (reported April 2026) was a record: HPC reached 61% of revenue, and management raised full-year 2026 revenue growth guidance to above 30% in USD terms. TSMC now models a 54% to 56% revenue CAGR for AI accelerators from 2024 to 2029, up from 45%. Management says supply constraints persist into 2027. CoWoS capacity is being quadrupled toward roughly 130,000 wafers per month by late 2026 (press estimate). N2 is ramping toward an estimated 80,000 to 90,000 wafers per month by end of 2026, with Apple reportedly holding over half of 2026 to 2027 N2 allocation (estimates).",

  howToTrack: [
    "TSMC monthly revenue releases (published around the 10th of each month on its IR site)",
    "Quarterly earnings calls, especially capex guidance and the AI accelerator CAGR outlook",
    "TrendForce quarterly foundry revenue share reports",
    "SemiAnalysis for CoWoS and HBM supply chain capacity estimates",
    "Taiwanese trade press (DigiTimes, Economic Daily) for early capacity and allocation signals",
  ],

  learnMore: [
    { label: "TSMC investor relations", url: "https://investor.tsmc.com/english" },
    {
      label: "SemiWiki: CoWoS capacity growth discussion",
      url: "https://semiwiki.com/forum/threads/cowos-capacity-set-to-skyrocket-by-2026-massive-growth-in-advanced-packaging.21773/",
    },
    { label: "TrendForce semiconductor news", url: "https://www.trendforce.com/news/" },
  ],

  relationships: [
    {
      to: "nvidia",
      kind: "supplies",
      note: "Estimated ~60% of TSMC's 2026 CoWoS allocation (Silicon Analysts, Q1 2026)",
    },
    { to: "amd", kind: "supplies", note: "Estimated ~11% of 2026 CoWoS allocation" },
    { to: "broadcom", kind: "supplies", note: "Custom AI ASICs; estimated ~15% of 2026 CoWoS allocation" },
    { to: "asml", kind: "depends_on", note: "Sole source of EUV lithography tools" },
    { to: "samsung-foundry", kind: "competes" },
    { to: "intel-foundry", kind: "competes" },
  ],

  sources: [
    {
      label: "Yahoo Finance: TSMC Q1 2026 earnings, record revenue on AI demand (Apr 2026)",
      url: "https://finance.yahoo.com/markets/stocks/articles/tsmc-q1-2026-earnings-record-121456920.html",
    },
    {
      label: "MacroMicro: TSMC Q1 2026 earnings call, capacity expansion (Apr 2026)",
      url: "https://en.macromicro.me/blog/tsmc-q1-earnings-call-rare-capacity-expansion-as-the-ai-megatrend-takes-shape",
    },
    {
      label: "Silicon Analysts: TSMC foundry allocation status Q1 2026",
      url: "https://siliconanalysts.com/analysis/foundry-allocation-status-q1-2026",
    },
    {
      label: "FinancialContent: TSMC advanced packaging toward 130k CoWoS wafers/month (Feb 2026)",
      url: "https://markets.financialcontent.com/stocks/article/tokenring-2026-2-5-tsmc-to-quadruple-advanced-packaging-capacity-reaching-130000-cowos-wafers-monthly-by-late-2026",
    },
    {
      label: "TrendForce: TSMC 2026 capex driven by 2nm expansion (Nov 2025)",
      url: "https://www.trendforce.com/news/2025/11/24/news-tsmcs-2026-capex-reportedly-near-us50b-driven-by-2nm-expansion-and-global-buildout/",
    },
  ],
  asOf: "2026-06-09",
};

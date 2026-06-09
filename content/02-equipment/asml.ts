import type { EcosystemNode } from "../../src/schema/node";

export const asml: EcosystemNode = {
  id: "asml",
  name: "ASML",
  layer: 2,
  type: "company",
  oneLiner:
    "The sole maker of EUV lithography machines; every chip below 7nm passes through an ASML tool.",

  function:
    "ASML builds the lithography systems that project chip patterns onto wafers. It is the only company in the world that makes extreme ultraviolet (EUV) machines, which are required for every leading-edge logic and DRAM node. A Low-NA EUV system sells for roughly EUR 180M; the new High-NA generation clears EUR 380M per tool. The roadmap of the entire semiconductor industry is paced by what ASML can ship.",

  serves: ["tsmc", "samsung-foundry", "intel-foundry", "hbm-memory"],
  suppliedBy: ["carl-zeiss-smt"],

  keyPlayers: [
    {
      name: "ASML",
      ticker: "ASML",
      role: "Monopoly supplier of EUV lithography; dominant in DUV immersion",
      position: "100% of EUV; market leader in overall wafer fab equipment revenue since 2023",
    },
    {
      name: "Nikon",
      ticker: "7731.T",
      role: "Remaining DUV competitor at trailing edge",
      position: "Single-digit share of lithography revenue (approximate)",
    },
    {
      name: "Canon",
      ticker: "7751.T",
      role: "Trailing-edge litho plus nanoimprint as a speculative EUV alternative",
    },
  ],

  chokepointMoat:
    "A literal monopoly. EUV took ASML two decades and tens of billions to industrialize, with a supply chain (Zeiss optics, Trumpf lasers) that is itself single-source and co-owned in part by ASML. No competitor has a credible EUV program; China is blocked from buying EUV outright and from new immersion DUV by export controls. The installed base compounds the moat: every system sold generates decades of high-margin service and upgrade revenue.",

  economics:
    "Q1 2026 net sales were EUR 8.8B at a 53% gross margin with EUR 2.8B net income. Full-year 2026 guidance is EUR 36B to 40B at 51% to 53% gross margin, and management guides EUR 44B to 60B revenue by 2030 with margin expansion as High-NA ramps. Year-end 2025 backlog stood at EUR 38.8B after EUR 13.2B of Q4 bookings. The model is equipment sales plus a growing installed-base service annuity; R&D intensity is high but capital intensity is modest because suppliers carry much of the fabrication.",

  risks:
    "Customer concentration: a handful of fabs (TSMC, Samsung, Intel, the memory makers) take most leading-edge tools, so one customer's capex cut moves results. Export controls cut off China demand for advanced tools and invite Chinese litho development as a long-run threat. High-NA adoption pace is debated; if customers stretch Low-NA with multi-patterning, the High-NA ramp slips. A reversal of the AI capex cycle would hit bookings with a lag.",

  currentDynamics:
    "Q1 2026 (reported April 2026) beat on margin and ASML lifted its 2026 sales outlook on surging EUV demand. The company plans to deliver at least 60 Low-NA EUV systems in 2026 and is preparing to ramp toward 80 in 2027 if demand holds. EUV throughput improvements (260 wafers per hour) and High-NA process-step reductions are the current technical levers. AI-driven foundry and HBM capacity expansion is the demand engine.",

  howToTrack: [
    "ASML quarterly results, especially net bookings and the EUV/High-NA shipment cadence",
    "Veldhoven investor day guidance (2030 targets)",
    "US/Dutch export control policy updates on China",
    "TSMC, Samsung, Intel capex guidance as the demand-side leading indicator",
  ],

  learnMore: [
    { label: "ASML investor relations", url: "https://www.asml.com/en/investors" },
    {
      label: "ASML Q1 2026 earnings call transcript",
      url: "https://mlq.ai/stocks/ASML/earnings-call-transcript/Q1-2026/",
    },
  ],

  relationships: [
    { to: "tsmc", kind: "supplies", note: "Sole source of EUV tools for the leading edge" },
    { to: "samsung-foundry", kind: "supplies" },
    { to: "intel-foundry", kind: "supplies", note: "Intel was the first High-NA customer" },
    { to: "carl-zeiss-smt", kind: "depends_on", note: "Sole source of EUV optics" },
  ],

  sources: [
    {
      label: "StockTitan: ASML Q1 2026 results 6-K, lifts 2026 outlook (Apr 2026)",
      url: "https://www.stocktitan.net/sec-filings/ASML/6-k-asml-holding-nv-current-report-foreign-issuer-728274d6f07a.html",
    },
    {
      label: "StockOpine: ASML Q1 2026, EUV demand and guidance (Apr 2026)",
      url: "https://www.stockopine.com/p/asml-q1-2026-surging-euv-demand-drives",
    },
    {
      label: "ASML Q1 2026 earnings call transcript",
      url: "https://mlq.ai/stocks/ASML/earnings-call-transcript/Q1-2026/",
    },
  ],
  asOf: "2026-06-09",
};

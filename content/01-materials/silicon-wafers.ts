import type { EcosystemNode } from "../../src/schema/node";

export const siliconWafers: EcosystemNode = {
  id: "silicon-wafers",
  name: "Silicon wafers",
  layer: 1,
  type: "segment",
  oneLiner:
    "The polished silicon discs every chip is built on, supplied by a five-firm oligopoly that deliberately under-expands capacity.",

  function:
    "Wafer makers grow ultra-pure silicon ingots and slice and polish them into 300mm wafers flat to atomic tolerances. Every logic and memory fab consumes them as the base substrate. Leading-edge nodes need ultra-flat, low-defect wafers that only the top producers can qualify, and qualification at a customer fab takes years, which locks suppliers in.",

  serves: ["tsmc", "samsung-foundry", "intel-foundry", "hbm-memory"],
  suppliedBy: [],

  keyPlayers: [
    {
      name: "Shin-Etsu Chemical",
      ticker: "4063.T",
      role: "Largest wafer producer; also a major photoresist and quartz supplier",
      position: "Roughly 28% of global 300mm capacity, 2025 (approximate)",
    },
    {
      name: "SUMCO",
      ticker: "3436.T",
      role: "Second-largest producer; pure-play wafer maker",
      position: "Roughly 23% of global 300mm capacity, 2025 (approximate)",
    },
    {
      name: "GlobalWafers",
      ticker: "6488.TWO",
      role: "Third-largest; building US capacity in Texas",
      position: "Top-five producer; $5B Texas plant targets 1.2M wafers annually by 2027",
    },
    {
      name: "Siltronic",
      ticker: "WAF.DE",
      role: "German producer, top five",
    },
    {
      name: "SK Siltron",
      role: "Korean producer, top five; SK Group subsidiary",
    },
  ],

  chokepointMoat:
    "Five firms controlled about 85% of global 300mm capacity in 2025, and the top two Japanese producers alone supply just over half of worldwide volume. The moat is purity and flatness know-how accumulated over decades plus multi-year customer qualification cycles. The leverage shows in conduct: the leaders expand capacity slowly and sell under long-term agreements, keeping pricing disciplined even through downturns.",

  economics:
    "Capital-intensive and cyclical, but disciplined. Long-term agreements with prepayments smooth revenue across cycles. Shin-Etsu and SUMCO invested roughly JPY 150B (about $1B) in 2025 to add 200,000 wafers per month of ultra-flat capacity aimed at 2nm and 3nm logic. The 300mm segment is about 75% of industry revenue. Margins sit well below equipment makers; the segment captures less AI value than its criticality implies because wafers are priced as a commodity input under contract.",

  risks:
    "Demand is hostage to fab utilization: memory downturns hit wafer volumes directly. Customer concentration is high because only a handful of leading-edge fabs exist. New entrants from China are adding capacity at trailing edge, pressuring prices for commodity wafers. Earthquake exposure is structural: most leading capacity sits in Japan and Taiwan.",

  currentDynamics:
    "AI-driven logic and HBM demand is tightening leading-edge wafer supply while trailing-edge stays soft. The capacity discipline of the top two producers has held through the AI cycle; expansion is targeted at ultra-flat wafers for 2nm-class nodes rather than volume growth. GlobalWafers' Texas fab is ramping toward 1.2M wafers annually by 2027, the main US onshoring move in the segment.",

  howToTrack: [
    "Shin-Etsu and SUMCO quarterly results and capex announcements (SUMCO discloses wafer demand outlook each quarter)",
    "SEMI silicon shipment statistics (quarterly area shipments)",
    "GlobalWafers Texas ramp announcements",
    "TrendForce and SemiWiki coverage of wafer pricing and LTA renewals",
  ],

  learnMore: [
    { label: "SUMCO investor relations (quarterly wafer market outlook)", url: "https://www.sumcosi.com/english/ir/" },
    { label: "SEMI silicon shipment statistics", url: "https://www.semi.org/en/products-services/market-data/materials/si-shipment-statistics" },
    { label: "Mordor Intelligence: silicon wafer market analysis", url: "https://www.mordorintelligence.com/industry-reports/semiconductor-silicon-wafer-market" },
  ],

  relationships: [
    { to: "tsmc", kind: "supplies", note: "Base substrate under long-term agreements" },
    { to: "samsung-foundry", kind: "supplies" },
    { to: "hbm-memory", kind: "supplies", note: "Memory fabs are the largest volume consumers" },
  ],

  sources: [
    {
      label: "Mordor Intelligence: semiconductor silicon wafer market (2025 share data)",
      url: "https://www.mordorintelligence.com/industry-reports/semiconductor-silicon-wafer-market",
    },
    {
      label: "Private Markets: the silicon wafers two companies refuse to make more of (capacity discipline, 2025 capex)",
      url: "https://privatemarketsnews.substack.com/p/the-silicon-wafers-that-two-companies",
    },
    {
      label: "Valuates: global semiconductor silicon wafer report (segment shares)",
      url: "https://reports.valuates.com/market-reports/QYRE-Auto-29G2371/global-semiconductor-silicon-wafer",
    },
  ],
  asOf: "2026-06-09",
};

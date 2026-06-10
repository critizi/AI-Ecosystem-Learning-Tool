import type { EcosystemNode } from "../../src/schema/node";

export const vistra: EcosystemNode = {
  id: "vistra",
  name: "Vistra",
  layer: 8,
  type: "company",
  oneLiner:
    "Texas-anchored merchant generator converting a ~44 GW gas and nuclear fleet into hyperscaler PPAs with AWS and Meta.",

  function:
    "Vistra generates and sells power from a roughly 44,000 MW portfolio spanning natural gas, nuclear, coal, solar, and battery storage, with retail operations in Texas. Its role in the AI chain mirrors Constellation's: firm capacity under long-term contract to data center customers, anchored by the Comanche Peak nuclear plant in ERCOT, the fastest-growing AI buildout market.",

  serves: ["aws", "meta", "data-centers"],
  suppliedBy: ["nuclear-fuel-cycle"],

  keyPlayers: [
    {
      name: "Vistra",
      ticker: "VST",
      role: "Merchant generation plus Texas retail; nuclear and gas PPAs for data centers",
      position: "~44 GW fleet, growing toward ~50 GW with pending gas acquisitions (2026)",
    },
    {
      name: "Constellation Energy",
      ticker: "CEG",
      role: "Larger nuclear competitor for hyperscaler PPAs",
    },
  ],

  chokepointMoat:
    "Same scarce asset as the rest of merchant power: operating plants with grid interconnection that cannot be rebuilt this decade. Vistra's distinctive angle is ERCOT depth, where data center demand growth is fastest and the market structure (energy-only, no capacity market) lets scarcity pricing flow to generators. The AWS Comanche Peak PPA (20 years, up to 1,200 MW) and Meta agreements at PJM nuclear sites prove the fleet converts to contracted AI revenue.",

  economics:
    "Q1 2026 results were strong on rising electricity demand, with full-year adjusted EBITDA guidance reaffirmed. The model is shifting from merchant volatility toward contracted revenue as data center PPAs layer in. Vistra is buying gas capacity at scale to serve load growth: the ~5,500 MW Cogentrix acquisition (expected to close mid-to-late 2026) and a 2,600 MW Lotus Infrastructure purchase closed November 2025. Heavy buybacks have historically supplemented the equity story.",

  risks:
    "More commodity-exposed than Constellation: a larger share of the fleet remains merchant, so gas prices and ERCOT spark spreads move earnings. Coal retirement obligations carry transition capex. ERCOT's boom invites political intervention if data centers get blamed for price spikes or reliability events. Acquisition integration (Cogentrix) adds execution risk in 2026.",

  currentDynamics:
    "The AWS deal at Comanche Peak (20-year PPA, up to 1,200 MW carbon-free) and Meta PPAs at PJM nuclear sites headline the data center strategy. Gas roll-up continues with Cogentrix pending. Q1 2026 (reported May 2026) reaffirmed guidance on rising demand. Vistra is positioning as the ERCOT pure play on AI load growth, complementing its PJM nuclear exposure.",

  howToTrack: [
    "Vistra quarterly results and adjusted EBITDA guidance",
    "New data center PPA announcements (8-K filings)",
    "ERCOT load growth forecasts and interconnection queue",
    "Cogentrix close timing and integration progress",
  ],

  learnMore: [
    { label: "Vistra investor relations", url: "https://investor.vistracorp.com/" },
    {
      label: "Luminix: Vistra fleet and AI data center strategy 2026",
      url: "https://www.useluminix.com/reports/market-research/vistra-company-overview-power-generation-fleet-ai-data-center-strategy-and-market-position-2026",
    },
  ],

  relationships: [
    { to: "aws", kind: "partners", note: "20-year PPA, up to 1,200 MW at Comanche Peak" },
    { to: "meta", kind: "partners", note: "Long-term PPAs at PJM nuclear sites" },
    { to: "data-centers", kind: "supplies" },
    { to: "constellation-energy", kind: "competes" },
    { to: "talen-energy", kind: "competes" },
  ],

  sources: [
    {
      label: "Vistra Q1 2026 earnings release (SEC 8-K, May 2026)",
      url: "https://www.sec.gov/Archives/edgar/data/0001692819/000169281926000011/vistra-20260331xearningsre.htm",
    },
    {
      label: "Luminix: Vistra 50 GW fleet, nuclear PPAs, AI strategy (2026)",
      url: "https://www.useluminix.com/reports/market-research/vistra-company-overview-power-generation-fleet-ai-data-center-strategy-and-market-position-2026",
    },
    {
      label: "Tickeron: Vistra Q1 2026 results on rising electricity demand",
      url: "https://tickeron.com/blogs/vistra-corp-vst-delivers-strong-q1-2026-results-on-rising-electricity-demand-13996/",
    },
  ],
  asOf: "2026-06-09",
};

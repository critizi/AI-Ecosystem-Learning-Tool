import type { EcosystemNode } from "../../src/schema/node";

export const photoresistChemicals: EcosystemNode = {
  id: "photoresist-chemicals",
  name: "Photoresist & process chemicals",
  layer: 1,
  type: "segment",
  oneLiner:
    "The light-sensitive chemicals that transfer chip patterns onto wafers; EUV-grade resist is a near-total Japanese monopoly.",

  function:
    "Photoresist is coated onto a wafer, exposed through the lithography tool, and developed to leave the circuit pattern that etch and deposition steps then build on. Resist chemistry must be co-developed with each lithography generation; EUV resist tolerances are measured in single nanometers of line-edge roughness. The segment also covers developers, strippers, and adjacent wet chemicals consumed on every wafer pass.",

  serves: ["tsmc", "samsung-foundry", "intel-foundry"],
  suppliedBy: [],

  keyPlayers: [
    {
      name: "JSR",
      role: "Resist leader; taken private by the state-backed Japan Investment Corporation in 2024",
      position: "Over 22% of the photoresist market in 2024 (approximate)",
    },
    {
      name: "Tokyo Ohka Kogyo (TOK)",
      ticker: "4186.T",
      role: "Top resist producer; leading EUV resist investments for 2nm",
    },
    {
      name: "Shin-Etsu Chemical",
      ticker: "4063.T",
      role: "Major resist producer alongside its wafer business",
    },
    {
      name: "Fujifilm",
      ticker: "4901.T",
      role: "EUV resist producer; expanded Kumamoto capacity 30% in June 2025 on TSMC demand",
    },
    {
      name: "Sumitomo Chemical",
      ticker: "4005.T",
      role: "Top-five resist producer",
    },
  ],

  chokepointMoat:
    "Japanese producers hold roughly 91% of the global photoresist market, and the top five firms about 75% of revenue. The moat is decades of formulation know-how that does not transfer: resist is a low-cost input with catastrophic failure modes, so no fab risks an unproven supplier. Japan demonstrated the leverage in 2019 when export controls on resist to South Korea disrupted Samsung. EUV resist is the tightest sub-segment, a market of only about $246M in 2025 but growing at roughly 26% annually and gating every EUV wafer.",

  economics:
    "Specialty chemicals economics: small revenue base, high margins, low capital intensity relative to fabs, and consumption that scales with wafer starts rather than chip prices. The value capture is structurally small because resist is a fraction of wafer cost, but the business is sticky and recurring. State involvement is rising: JIC's take-private of JSR (2024) was an explicit industrial policy move to consolidate Japanese resist strength.",

  risks:
    "Customer technology shifts can strand chemistry: a move to dry resist (deposited rather than spin-coated, championed by Lam Research) would bypass incumbent formulations at the leading edge. Geographic concentration in Japan is a single-point-of-failure risk, as the 2019 Korea export episode showed in reverse. Small absolute market size limits how much investor exposure the segment offers outside the diversified parents.",

  currentDynamics:
    "TOK and JSR are ramping photoresist investment for 2nm-class nodes (TrendForce, November 2025). Fujifilm completed a 30% EUV resist capacity expansion at Kumamoto in June 2025, citing TSMC usage. EUV resist demand is tracking the EUV layer count, which rises every node shrink; High-NA EUV adds a further resist generation to qualify.",

  howToTrack: [
    "TOK and Sumitomo Chemical quarterly results (resist segment disclosure)",
    "TrendForce news on Japanese photoresist capacity investments",
    "Lam Research dry resist announcements (the main disruption vector)",
    "Japanese METI export control policy toward semiconductors",
  ],

  learnMore: [
    {
      label: "TrendForce: Japan ramps photoresist investment for 2nm (Nov 2025)",
      url: "https://www.trendforce.com/news/2025/11/06/news-japan-ramps-up-photoresist-investment-for-2nm-chips-tokyo-ohka-kogyo-jsr-lead-the-charge/",
    },
    { label: "Tokyo Ohka Kogyo investor relations", url: "https://www.tok.co.jp/eng/ir" },
  ],

  relationships: [
    { to: "tsmc", kind: "supplies", note: "EUV and DUV resist plus wet chemicals" },
    { to: "samsung-foundry", kind: "supplies" },
    { to: "asml", kind: "partners", note: "Resist chemistry co-developed with each lithography generation" },
  ],

  sources: [
    {
      label: "Market Report Analytics: EUV photoresist market size and concentration (2025)",
      url: "https://www.marketreportanalytics.com/reports/euv-photoresist-and-developers-158585",
    },
    {
      label: "TrendForce: TOK and JSR lead 2nm photoresist investment (Nov 2025)",
      url: "https://www.trendforce.com/news/2025/11/06/news-japan-ramps-up-photoresist-investment-for-2nm-chips-tokyo-ohka-kogyo-jsr-lead-the-charge/",
    },
    {
      label: "GM Insights: photoresist chemicals for advanced lithography (Japanese share)",
      url: "https://www.gminsights.com/industry-analysis/photoresist-chemicals-for-advanced-lithography-market",
    },
  ],
  asOf: "2026-06-09",
};

import type { EcosystemNode } from "../../src/schema/node";

export const waferFabEquipment: EcosystemNode = {
  id: "wafer-fab-equipment",
  name: "Wafer fab equipment (etch, deposition, process control)",
  layer: 2,
  type: "segment",
  oneLiner:
    "The non-litho toolset that builds chips layer by layer; four firms plus ASML control nearly the entire advanced-node flow.",

  function:
    "Beyond lithography, a fab needs deposition tools to lay down films, etch tools to remove them selectively, coater/developer tracks to handle resist, and metrology and inspection to catch defects. Applied Materials, Lam Research, Tokyo Electron, and KLA each dominate slices of this flow. AI chips raised the segment's importance: HBM stacking and advanced packaging consume etch and deposition intensively, and shrinking nodes push process-control spend up faster than WFE overall.",

  serves: ["tsmc", "samsung-foundry", "intel-foundry", "hbm-memory"],
  suppliedBy: [],

  keyPlayers: [
    {
      name: "Applied Materials",
      ticker: "AMAT",
      role: "Broadest portfolio: deposition, etch, implant, CMP, metrology",
      position: "Second-largest WFE vendor by revenue, behind ASML, third year running (2025)",
    },
    {
      name: "Lam Research",
      ticker: "LRCX",
      role: "Etch and deposition leader; strong memory exposure; developing dry resist",
      position: "Revenue up 29% YoY in 1H 2025",
    },
    {
      name: "Tokyo Electron",
      ticker: "8035.T",
      role: "Coater/developer track near-monopoly plus etch and deposition",
      position: "Revenue up 12% YoY in 1H 2025, service-led",
    },
    {
      name: "KLA",
      ticker: "KLAC",
      role: "Process control and inspection leader",
      position: "Revenue up 26% YoY in 1H 2025",
    },
  ],

  chokepointMoat:
    "Five companies including ASML control nearly the entire advanced-node toolset. Each tool category is effectively a duopoly or monopoly within itself: KLA in inspection, TEL in track, Lam and AMAT splitting etch and deposition. The moat is process co-development: fab recipes are tuned to specific tools over years, so displacement mid-node is nearly impossible. Service revenue on the installed base adds a recurring annuity that grows with every shipped tool.",

  economics:
    "WFE is a roughly $114B market in 2026 (third-party estimate). Margins are strong (50%+ gross at the leaders) with moderate capital intensity since assembly outsources component fabrication. The cycle is real: foundry was 66% and memory 34% of top-five system sales in Q2 2025, and memory swings hard. AI demand is currently lifting both sides, with HBM-related etch and deposition and advanced packaging the fastest growers.",

  risks:
    "China revenue is a large and policy-exposed slice for all four firms; export control tightening cuts revenue directly and accelerates domestic Chinese toolmakers. Memory capex is volatile. A pause in AI datacenter buildout would compress WFE within quarters. Analyst revisions have already trimmed 2026 to 2027 WFE growth estimates from earlier peaks.",

  currentDynamics:
    "1H 2025 momentum favored Lam (+29% YoY) and KLA (+26%) on HBM and advanced packaging exposure, with AMAT slower (+7%). Double-digit WFE growth is expected to continue through 2026 on AI-driven foundry and memory expansion, though forecasters have revised 2026 and 2027 estimates downward from earlier optimism. Lam's dry resist push is the main attempt to break into the litho-adjacent chemistry stack.",

  howToTrack: [
    "Quarterly earnings of AMAT, LRCX, KLAC, TEL, especially China revenue share and WFE outlook commentary",
    "SEMI quarterly equipment billings data",
    "Yole and TechInsights WFE market monitors",
    "US BIS export control rule changes affecting China tool sales",
  ],

  learnMore: [
    {
      label: "SemiconductorX: WFE landscape across ASML, AMAT, Lam, TEL, KLA",
      url: "https://semiconductorx.com/semiconductor-wfe.html",
    },
    { label: "SEMI equipment market data", url: "https://www.semi.org/en/products-services/market-data" },
  ],

  relationships: [
    { to: "tsmc", kind: "supplies", note: "Etch, deposition, track, and process control for every node" },
    { to: "samsung-foundry", kind: "supplies" },
    { to: "hbm-memory", kind: "supplies", note: "HBM stacking is etch/deposition intensive (TSV formation)" },
    { to: "asml", kind: "partners", note: "Complementary toolset; litho steps interleave with etch and deposition" },
  ],

  sources: [
    {
      label: "Ringier: top 5 WFE leaders surge 20% in Q2 2025 (vendor growth and mix data)",
      url: "https://www.industrysourcing.com/article/470004",
    },
    {
      label: "Global Growth Insights: WFE market size 2026 estimate",
      url: "https://www.globalgrowthinsights.com/market-reports/wafer-fab-equipment-wfe-market-115191",
    },
    {
      label: "Yole Group: wafer fab equipment market monitor",
      url: "https://www.yolegroup.com/product/quarterly-monitor/wafer-fab-equipment-market-monitor/",
    },
  ],
  asOf: "2026-06-09",
};

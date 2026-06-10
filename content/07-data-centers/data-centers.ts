import type { EcosystemNode } from "../../src/schema/node";

export const dataCenters: EcosystemNode = {
  id: "data-centers",
  name: "Data centers (physical)",
  layer: 7,
  type: "segment",
  oneLiner:
    "The shells, land, and powered capacity AI compute lives in; vacancy near zero, with power availability now the binding site-selection constraint.",

  function:
    "This layer builds and operates the physical facilities: hyperscale self-build campuses, wholesale and retail colocation, and build-to-suit developments for AI tenants. The product is powered, cooled, connected space measured in megawatts. AI changed the spec: racks at 30kW and far above, liquid cooling, and campuses designed as single supercomputers rather than collections of suites. Developers who control powered land in the right markets hold the scarce asset.",

  serves: ["aws", "microsoft", "google-cloud", "coreweave"],
  suppliedBy: ["systems-odms", "constellation-energy", "vistra"],

  keyPlayers: [
    {
      name: "Equinix",
      ticker: "EQIX",
      role: "Retail colocation and interconnection leader",
    },
    {
      name: "Digital Realty",
      ticker: "DLR",
      role: "Wholesale colocation leader",
    },
    {
      name: "Vantage Data Centers",
      role: "Build-to-suit hyperscale developer; Stargate campus partner with OpenAI and Oracle",
      position: "Investing over $15B in the Port Washington, Wisconsin Stargate campus targeting 1 GW by 2028",
    },
    {
      name: "QTS (Blackstone)",
      role: "Hyperscale developer, private capital backed",
    },
    {
      name: "Applied Digital",
      ticker: "APLD",
      role: "AI-focused developer leasing to neoclouds and labs",
    },
  ],

  chokepointMoat:
    "The chokepoint moved from shells to electrons: powered land with secured grid interconnection is the scarce input, and vacancy in primary markets proves it, with Northern Virginia powered shell availability below 5%. Moats are site control, utility relationships, and entitlements that take years to replicate. Interconnection queues stretching years mean today's pipeline was locked in years ago; latecomers cannot buy their way to powered capacity quickly at any price.",

  economics:
    "The US colocation market is growing roughly 16.5% annually to an estimated $46.8B in 2026, headed toward $72.4B by 2030. Colo REITs earn development yields on cost that have expanded with AI demand; build-to-suit developers lock long-term leases with credit tenants before construction. Capital intensity is enormous and increasingly funded by private infrastructure capital (Blackstone's QTS, Vantage's backers). Hyperscale self-build captures the economics internally and is the larger share of AI capacity.",

  risks:
    "Overbuild is the classic cycle risk: long-lease AI tenants mitigate it, but a demand pause would strand speculative pipeline in secondary markets. Tenant credit matters more as neoclouds and labs (rather than investment-grade hyperscalers) sign the leases. Power cost inflation and community opposition are rising constraints. Technology shift risk: each accelerator generation raises density specs, and older halls need retrofit capex to stay AI-relevant.",

  currentDynamics:
    "Power shortages are pushing development from Northern Virginia and Silicon Valley toward secondary markets with available interconnection. High-density AI-ready space remains undersupplied; Equinix and Digital Realty are both expanding high-density footprints for GPU tenants like CoreWeave and Lambda. The Stargate buildout is the marquee project wave: Vantage's $15B-plus Wisconsin campus with OpenAI and Oracle targets 1 GW by 2028. AI developers (Applied Digital, Crusoe and peers) are a new tenant-developer class alongside the incumbents.",

  howToTrack: [
    "CBRE and JLL semiannual data center market reports (vacancy, absorption, pipeline by market)",
    "Equinix and Digital Realty quarterly results and leasing disclosure",
    "Stargate site announcements and construction milestones",
    "Utility interconnection queue data in key markets (Dominion, ERCOT, PJM)",
  ],

  learnMore: [
    {
      label: "Data Center Knowledge: monthly new development tracker",
      url: "https://www.datacenterknowledge.com/data-center-construction/new-data-center-developments-may-2026",
    },
    { label: "US data center map (800+ facilities)", url: "https://usdatamap.com/" },
  ],

  relationships: [
    { to: "aws", kind: "supplies", note: "Colo and build-to-suit capacity alongside hyperscale self-build" },
    { to: "microsoft", kind: "supplies" },
    { to: "coreweave", kind: "supplies", note: "Neoclouds lease rather than build, making them the marginal colo tenant" },
    { to: "constellation-energy", kind: "depends_on", note: "Powered capacity is the binding input" },
    { to: "openai", kind: "partners", note: "Stargate campuses with Vantage and Oracle" },
  ],

  sources: [
    {
      label: "GlobeNewswire: US data center colocation databook 2026 ($46.8B 2026, $72.4B 2030)",
      url: "https://www.globenewswire.com/news-release/2026/04/30/3284530/0/en/united-states-data-center-colocation-databook-report-2026-72-37-bn-market-led-by-equinix-and-digital-realty-as-qts-iron-mountain-and-ai-developers-accelerate-capacity-expansion-for.html",
    },
    {
      label: "MarketsandMarkets: US colocation market, vacancy and density trends",
      url: "https://www.marketsandmarkets.com/Market-Reports/us-data-center-colocation-market-251053035.html",
    },
    {
      label: "Data Center Knowledge: new developments including Vantage/OpenAI/Oracle Stargate Wisconsin",
      url: "https://www.datacenterknowledge.com/data-center-construction/new-data-center-developments-may-2026",
    },
  ],
  asOf: "2026-06-09",
};

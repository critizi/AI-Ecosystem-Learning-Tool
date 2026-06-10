import type { EcosystemNode } from "../../src/schema/node";

export const coreweave: EcosystemNode = {
  id: "coreweave",
  name: "CoreWeave",
  layer: 9,
  type: "company",
  oneLiner:
    "The flagship GPU neocloud: $99B revenue backlog against $12-13B of 2026 revenue, built on debt-financed Nvidia fleets and lab mega-contracts.",

  function:
    "CoreWeave rents GPU compute, purpose-built for AI workloads rather than general cloud. It buys Nvidia systems at scale, finances them against customer contracts, deploys in leased data centers, and sells capacity years forward to AI labs and hyperscalers. It defines the neocloud category: faster deployment and better GPU economics than general-purpose clouds, funded by structured debt rather than retained earnings.",

  serves: ["openai", "meta"],
  suppliedBy: ["nvidia", "systems-odms", "data-centers"],

  keyPlayers: [
    {
      name: "CoreWeave",
      ticker: "CRWV",
      role: "Largest AI-native cloud; Nvidia-backed",
      position: "Q1 2026 revenue $2.1B; backlog $99.4B; FY2026 guidance $12-13B revenue",
    },
    {
      name: "Nebius, Crusoe, Lambda",
      role: "Competing neoclouds chasing the same lab and enterprise GPU demand",
    },
    {
      name: "Oracle (OCI)",
      ticker: "ORCL",
      role: "Hyperscaler behaving like a neocloud; major Stargate compute provider",
    },
  ],

  chokepointMoat:
    "Speed and allocation, not technology: CoreWeave's edge is getting Nvidia's newest generations deployed at scale faster than hyperscalers, helped by Nvidia's equity stake and preferential allocation. The backlog is the moat's evidence: OpenAI commitments total roughly $22.4B and Meta roughly $35.2B if fully utilized, contracts general clouds did not win. The vulnerability is that the moat rents: it depends on Nvidia's continued favor and customers' continued shortage.",

  economics:
    "A spread business with leverage: long-term take-or-pay contracts against debt-financed GPU fleets. Q1 2026 revenue was $2.1B with backlog at $99.4B (up from $66.8B at end-2025); full-year guidance is $12B to $13B revenue with $31B to $35B of capex, so spending runs nearly 3x revenue. Exit-2026 ARR is guided to $18B to $19B. The model works while GPUs hold value and contracts perform; depreciation schedules versus actual GPU useful life is the key accounting debate.",

  risks:
    "Leverage against fast-depreciating assets is the structural risk: each Nvidia generation devalues the installed fleet that secures the debt. Customer concentration is extreme (OpenAI and Meta dominate backlog), and OpenAI's own financing is circular: it commits spend to CoreWeave while raising capital secured partly on compute access. If AI compute moves from shortage to surplus, neocloud pricing collapses first, before hyperscalers feel it.",

  currentDynamics:
    "Backlog jumped $32B in one quarter to $99.4B on Meta's $21B expansion (April 2026) and continued OpenAI additions. The company crossed a scale threshold where it competes directly with hyperscalers for gigawatt-class campuses. The financial-engineering dimension draws increasing analyst scrutiny: securitized GPU debt, sale-leasebacks, and contract-backed financings are as central to the story as the data centers.",

  howToTrack: [
    "CoreWeave quarterly results: revenue, backlog, capex, and debt structure",
    "New mega-contract announcements (OpenAI, Meta expansions)",
    "GPU-backed debt market pricing (the financing cost signal)",
    "Neocloud competitor funding rounds (Nebius, Crusoe, Lambda)",
  ],

  learnMore: [
    { label: "CoreWeave investor relations", url: "https://investors.coreweave.com/" },
    { label: "Sacra: CoreWeave revenue, valuation and funding", url: "https://sacra.com/c/coreweave/" },
    {
      label: "NextPlatform: CoreWeave's financial engineering examined",
      url: "https://www.nextplatform.com/cloud/2026/04/09/coreweave-takes-as-much-financial-engineering-as-it-does-datacenter-design/5215794",
    },
  ],

  relationships: [
    { to: "nvidia", kind: "depends_on", note: "Preferential GPU allocation; Nvidia is also an equity investor" },
    { to: "openai", kind: "supplies", note: "~$22.4B of cumulative compute commitments" },
    { to: "meta", kind: "supplies", note: "Up to ~$35.2B of commitments through 2032" },
    { to: "aws", kind: "competes" },
    { to: "microsoft", kind: "competes" },
    { to: "google-cloud", kind: "competes" },
  ],

  sources: [
    {
      label: "CoreWeave Q4 2025 earnings press release (SEC 8-K)",
      url: "https://www.sec.gov/Archives/edgar/data/0001769628/000176962826000094/coreweave4q25earningspress.htm",
    },
    {
      label: "Motley Fool: CoreWeave's $88B+ backlog and growth math (Apr 2026)",
      url: "https://www.fool.com/investing/2026/04/15/coreweave-has-a-massive-88-billion-revenue-backlog/",
    },
    {
      label: "HyperFRAME: CoreWeave Q1 2026 scale threshold ($2.1B revenue, $99.4B backlog)",
      url: "https://hyperframeresearch.com/2026/05/11/coreweave-reaches-a-new-scale-threshold-but-can-the-ai-neocloud-sustain-long-tail-demand/",
    },
    {
      label: "Brander Group: Meta's $21B CoreWeave expansion (Apr 2026)",
      url: "https://brandergroup.net/2026/04/coreweaves-21b-meta-deal-ignites-the-ai-battleground/",
    },
  ],
  asOf: "2026-06-09",
};

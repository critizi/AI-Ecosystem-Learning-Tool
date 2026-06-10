import type { EcosystemNode } from "../../src/schema/node";

export const capitalEndDemand: EcosystemNode = {
  id: "capital-end-demand",
  name: "Capital & end demand",
  layer: 13,
  type: "function",
  oneLiner:
    "The financing layer that ties the chain together: ~$600B of 2026 hyperscaler capex, $1.5T of projected debt issuance, and the question of whether end demand can service it.",

  function:
    "This is not a product layer; it is the circulatory system. Equity (venture mega-rounds, hyperscaler cash flow), debt (investment-grade bonds, GPU-backed securitizations, SPVs), and vendor financing fund every layer below. End demand, enterprise software spend, consumer subscriptions, and ad performance, must ultimately service all of it. Every investment thesis on the chain is a position on this layer, whether stated or not.",

  serves: [],
  suppliedBy: ["applications"],

  keyPlayers: [
    {
      name: "Hyperscalers (Amazon, Microsoft, Alphabet, Meta)",
      role: "Self-funded capex from operating cash flow, increasingly supplemented by debt",
      position: "Combined 2026 capex around $600B, each exceeding $100B; ~75% AI-related",
    },
    {
      name: "Private credit and bond markets",
      role: "Fund neoclouds, data center developers, and SPV structures",
      position: "Tech sector projected to issue ~$1.5T of new debt over three years (Morgan Stanley, JPM)",
    },
    {
      name: "SoftBank, sovereign funds, mega-VC",
      role: "Equity for the labs: OpenAI's $122B round, Anthropic's $65B Series H",
    },
    {
      name: "Nvidia and strategic investors",
      role: "Vendor financing and equity stakes that reinforce their own demand (CoreWeave, Anthropic, Anysphere, Intel)",
    },
  ],

  chokepointMoat:
    "Capital access is the meta-chokepoint: every layer's growth plan assumes financing remains available at current terms. The structural feature critics flag is circularity: labs raise capital, spend it on cloud compute, which books as hyperscaler revenue, which supports the valuations and ratings that enable more financing. CoreWeave's ratings, Meta's SPVs, and Oracle's bonds are all underwritten by the assumption that hyperscaler commitments continue. The layer has no moat; it has reflexivity.",

  economics:
    "2026 hyperscaler capex runs near $600B (some analyses, including non-hyperscale spenders, put the broader figure toward $725B), with roughly $450B AI-specific. Debt issuance accelerated sharply: hyperscalers issued more debt by mid-March 2026 than in all of 2025 (over $100B vs ~$80B). The bear case is precise: inference revenue must grow fast enough at falling unit prices to service the debt and depreciation on this infrastructure. The bull case: backlogs ($462B at Google Cloud, $99B at CoreWeave) prove contracted demand already exists.",

  risks:
    "The cycle risk concentrates here. GPU depreciation schedules versus actual useful life is the accounting fault line. A single large buyer pausing commitments reprices ratings across the dependent stack, potentially to junk in one cycle. Macro analyses note AI has yet to show measurable US GDP impact despite hundreds of billions deployed, a deployment-to-return gap historically associated with late-cycle conditions. Against that, the largest spenders fund from operating cash flow, not leverage, which is what distinguishes this from prior infrastructure bubbles.",

  currentDynamics:
    "The 2026 debate has sharpened from 'is AI real' to 'can the financing structure survive a demand pause.' Watch items: OpenAI cut its spending pledge from ~$1.4T to ~$600B through 2030; Fed commentary has flagged AI-linked credit concentrations; GPU-backed debt spreads are the market's live read on collateral risk. Capex guidance keeps rising (Alphabet signaling significantly higher 2027), meaning the chain is still accelerating into the question rather than resolving it.",

  howToTrack: [
    "Quarterly capex guidance from all four hyperscalers (the single best chain-wide demand indicator)",
    "Tech sector debt issuance volumes and GPU-backed securitization spreads",
    "Backlog disclosures (Google Cloud, CoreWeave, Dell) as contracted-demand evidence",
    "Depreciation schedule changes for AI hardware in 10-Ks",
    "Fed financial stability reports on AI credit concentration",
  ],

  learnMore: [
    {
      label: "MUFG: financing the AI supercycle (hyperscaler capex above $600B)",
      url: "https://www.mufgamericas.com/sites/default/files/document/2025-12/AI_Chart_Weekly_12_19_Financing_the_AI_Supercycle.pdf",
    },
    {
      label: "CreditSights: hyperscaler capex 2026 estimates",
      url: "https://know.creditsights.com/insights/technology-hyperscaler-capex-2026-estimates/",
    },
  ],

  relationships: [
    { to: "coreweave", kind: "funds", note: "GPU-backed debt and contract-secured financings" },
    { to: "openai", kind: "funds", note: "$122B round, the largest private financing in history" },
    { to: "anthropic", kind: "funds", note: "$65B Series H at $965B" },
    { to: "data-centers", kind: "funds", note: "Private infrastructure capital behind developers and SPVs" },
    { to: "applications", kind: "depends_on", note: "End-demand revenue is what ultimately services the structure" },
  ],

  sources: [
    {
      label: "Introl: hyperscaler capex hits $600B in 2026, debt financing analysis",
      url: "https://introl.com/blog/hyperscaler-capex-600b-2026-ai-infrastructure-debt-january-2026",
    },
    {
      label: "MUFG: hyperscalers' capex above $600B, $1.5T debt projection",
      url: "https://www.mufgamericas.com/sites/default/files/document/2025-12/AI_Chart_Weekly_12_19_Financing_the_AI_Supercycle.pdf",
    },
    {
      label: "Allianz: AI capex cycle analysis (GDP impact, sustainability)",
      url: "https://www.allianz-trade.com/en_global/news-insights/economic-insights/AI-capex-cycle-war-proof-now.html",
    },
    {
      label: "AL Capital: AI capex cycle 2026, $725B buildout analysis",
      url: "https://alcapitaladvisory.com/research/intelligence/ai-infrastructure.html",
    },
  ],
  asOf: "2026-06-09",
};

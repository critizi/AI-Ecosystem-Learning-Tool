import type { EcosystemNode } from "../../src/schema/node";

export const anthropic: EcosystemNode = {
  id: "anthropic",
  name: "Anthropic",
  layer: 10,
  type: "company",
  oneLiner:
    "Frontier model lab behind Claude. The fastest-scaling enterprise AI business, valued at $965B in its June 2026 Series H.",

  function:
    "Anthropic trains frontier foundation models and sells inference. Revenue comes from the Claude API, Claude Code and consumer subscriptions, and distribution through AWS Bedrock, Google Cloud, and Microsoft Foundry. Its strategic position in the chain is converting massive prepaid compute commitments into enterprise revenue, with a deliberate tilt toward coding and agentic work rather than consumer scale.",

  serves: ["applications", "model-tooling"],
  suppliedBy: ["aws", "google-cloud", "nvidia"],

  keyPlayers: [
    {
      name: "Anthropic",
      role: "Frontier lab; enterprise and coding focus; safety-forward positioning",
      position: "$47B revenue run rate reported May 2026, up from $10B annual revenue in 2025",
    },
    {
      name: "OpenAI",
      role: "Primary frontier competitor; larger consumer franchise via ChatGPT",
    },
    {
      name: "Google DeepMind",
      ticker: "GOOGL",
      role: "Frontier competitor with vertically integrated TPU compute",
    },
    {
      name: "xAI",
      role: "Frontier competitor; self-built Colossus compute clusters",
    },
  ],

  chokepointMoat:
    "Model labs sit between compute scarcity below and application demand above, and capture value only while their capability lead lasts. Anthropic's edge is enterprise: coding leadership through Claude Code, a safety brand that wins regulated buyers, and distribution on all three major clouds. Its compute strategy is a structural hedge that rivals lack: workloads run across Google TPUs, Amazon Trainium, and Nvidia GPUs, reducing single-vendor dependence. The moat is real but rented; it requires continuous frontier-scale capital to maintain.",

  economics:
    "Revenue run rate reached $47B by May 2026, up from a $30B run rate earlier in 2026 and $10B in annual revenue for 2025, with the company telling investors it will pass $50B by July 2026. Reports around the Series H indicate Anthropic is approaching its first profitable quarter. Against that stands extreme capital intensity: more than $100B committed to AWS over ten years, a Google TPU deal reported at up to $40B, and roughly $125B in total equity raised. The business is a spread between inference pricing and prepaid compute costs, at scale.",

  risks:
    "Capability commoditization is the core risk: if open or cheaper models close the gap, pricing collapses onto compute cost. The prepaid compute commitments become a liability if demand growth slows. OpenAI and Google can subsidize price competition from larger balance sheets. Revenue is concentrated in coding and agentic use cases, so a competitor winning developers is a direct hit. Regulatory exposure is rising with capability. The IPO adds disclosure and quarterly expectations to a business still in heavy investment mode.",

  currentDynamics:
    "Anthropic closed a $65B Series H at a $965B post-money valuation on May 28, 2026, led by Altimeter, Dragoneer, Greenoaks, and Sequoia, nearly tripling February 2026's $380B Series G mark, and filed confidentially for an IPO on June 1, 2026. Claude Fable 5 and Mythos 5 launched June 9, 2026, priced at $10 per million input tokens and $50 per million output tokens. Compute keeps scaling: up to 5 GW with Amazon including nearly 1 GW of Trainium capacity by end of 2026, a multi-gigawatt TPU expansion with Google and Broadcom beginning 2027, and reported talks with Microsoft to validate the Maia 200 chip.",

  howToTrack: [
    "Anthropic newsroom for model launches, pricing, and compute partnership announcements",
    "The S-1 filing when public; until then CNBC, TechCrunch, and The Information for run-rate reports",
    "Amazon and Alphabet earnings calls for Anthropic-related compute commitments and equity stakes",
    "Claude API pricing pages for inference price trajectory",
    "Sacra and similar private-market research for revenue and valuation comps",
  ],

  learnMore: [
    { label: "Anthropic newsroom", url: "https://www.anthropic.com/news" },
    { label: "Sacra: Anthropic revenue, valuation and funding", url: "https://sacra.com/c/anthropic/" },
    {
      label: "Anthropic: Claude Fable 5 and Mythos 5 announcement",
      url: "https://www.anthropic.com/news/claude-fable-5-mythos-5",
    },
  ],

  relationships: [
    {
      to: "aws",
      kind: "depends_on",
      note: "Up to 5 GW of capacity; more than $100B committed over ten years; Trainium primary training silicon",
    },
    {
      to: "google-cloud",
      kind: "depends_on",
      note: "Up to 1M TPUv7 chips (Oct 2025 deal) plus multi-GW expansion with Broadcom from 2027",
    },
    { to: "openai", kind: "competes" },
    { to: "google-deepmind", kind: "competes" },
  ],

  sources: [
    {
      label: "TechCrunch: Anthropic raises $65B Series H near $1T valuation (May 2026)",
      url: "https://techcrunch.com/2026/05/28/anthropic-raises-65-billion-nears-1t-valuation-ahead-of-ipo/",
    },
    {
      label: "Fortune: Anthropic confidentially files for IPO at $965B (Jun 2026)",
      url: "https://fortune.com/2026/06/01/anthropic-confidentially-files-ipo-965-billion-valuation/",
    },
    {
      label: "CNBC: Anthropic tops OpenAI as most valuable AI startup (May 2026)",
      url: "https://www.cnbc.com/2026/05/28/anthropic-open-ai-startup-value.html",
    },
    {
      label: "Anthropic: Amazon collaboration for up to 5 GW of compute",
      url: "https://www.anthropic.com/news/anthropic-amazon-compute",
    },
    {
      label: "Anthropic: Google and Broadcom multi-gigawatt TPU partnership",
      url: "https://www.anthropic.com/news/google-broadcom-partnership-compute",
    },
    {
      label: "Anthropic: Claude Fable 5 and Mythos 5 release (Jun 2026)",
      url: "https://www.anthropic.com/news/claude-fable-5-mythos-5",
    },
  ],
  asOf: "2026-06-09",
};

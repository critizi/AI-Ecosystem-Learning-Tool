import type { EcosystemNode } from "../../src/schema/node";

export const meta: EcosystemNode = {
  id: "meta",
  name: "Meta (Superintelligence Labs)",
  layer: 10,
  type: "company",
  oneLiner:
    "The ad giant spending $115-135B a year to stay in the frontier race, having abandoned open weights for its flagship models.",

  function:
    "Meta Superintelligence Labs trains Meta's frontier models, which power the Meta AI assistant across Facebook, Instagram, WhatsApp, and Messenger, and increasingly the ad-targeting and content systems that generate Meta's revenue. Meta is unique in the layer: it sells no model API at scale and no cloud; AI value is captured indirectly through engagement and ad performance on its own platforms.",

  serves: ["applications"],
  suppliedBy: ["nvidia", "broadcom", "coreweave", "vistra"],

  keyPlayers: [
    {
      name: "Meta",
      ticker: "META",
      role: "Superintelligence Labs; Meta AI assistant; MTIA custom silicon",
      position: "2026 capex guided to $115-135B including finance leases",
    },
  ],

  chokepointMoat:
    "Distribution and data: billions of daily users and an ad system where even small model-driven gains compound into enormous revenue. The strategic pivot is notable: Muse Spark (April 2026) is Meta's first closed-weights flagship since Llama began, ending the open-weights era that defined its AI identity. The dual-track continues with Llama 5 open and Muse Spark closed, but the frontier bet is now proprietary. Compute scale (top-four capex) is the table stakes, not the moat.",

  economics:
    "The core business funds the bet: roughly $200B of ad revenue absorbs $115B to $135B of 2026 capex without external financing, though Meta has used SPV structures for data center debt. Returns flow through ad performance and engagement rather than AI revenue lines, making ROI inherently hard to audit externally. The May 2026 cut of 8,000 jobs while AI spending rose signals the internal funding rebalance.",

  risks:
    "Capability lag: external rankings placed Llama-generation models well behind the frontier, which is what forced the Muse Spark pivot and the talent-acquisition spree that built Superintelligence Labs. If frontier capability does not translate to ad and engagement gains, Meta is spending hyperscaler capex for lab-tier returns. SPV debt structures draw scrutiny as quasi-off-balance-sheet leverage. Talent integration after aggressive poaching remains unproven.",

  currentDynamics:
    "Muse Spark launched April 2026 as the engine of Meta AI, immediately replacing Llama across the app ecosystem. The 8,000-person layoff (May 20, 2026) funds the AI budget. Compute keeps diversifying: up to ~$35.2B of CoreWeave commitments, MTIA custom silicon via Broadcom, and nuclear PPAs with Vistra at PJM sites. 2026 capex guidance of $115-135B puts Meta firmly in the top four spenders.",

  howToTrack: [
    "Meta quarterly earnings: capex guidance, Reality Labs/AI segment commentary, ad metrics",
    "Superintelligence Labs model releases and benchmark standings",
    "CoreWeave and other compute commitment expansions",
    "SPV and data center financing disclosures",
  ],

  learnMore: [
    { label: "Meta investor relations", url: "https://investor.atmeta.com/" },
    {
      label: "StartupHub: Meta's dual-track open/closed model strategy",
      url: "https://www.startuphub.ai/ai-news/ai-figures/2026/figure-mark-zuckerberg-dual-track-open-closed-2026-06-05",
    },
  ],

  relationships: [
    { to: "coreweave", kind: "depends_on", note: "Up to ~$35.2B of compute commitments through 2032" },
    { to: "broadcom", kind: "partners", note: "MTIA custom accelerator co-design" },
    { to: "vistra", kind: "partners", note: "Nuclear PPAs at PJM sites" },
    { to: "openai", kind: "competes" },
    { to: "anthropic", kind: "competes" },
    { to: "google-deepmind", kind: "competes" },
  ],

  sources: [
    {
      label: "Meta Q1 2026 results (SEC 8-K): capex guidance $115-135B",
      url: "https://www.sec.gov/Archives/edgar/data/0001326801/000162828026028364/meta-03312026xexhibit991.htm",
    },
    {
      label: "StartupHub: Llama 5 open, Muse Spark closed (Jun 2026)",
      url: "https://www.startuphub.ai/ai-news/ai-figures/2026/figure-mark-zuckerberg-dual-track-open-closed-2026-06-05",
    },
    {
      label: "Let's Data Science: Meta layoffs May 2026 and the $135B AI budget",
      url: "https://letsdatascience.com/blog/meta-8000-layoffs-may-20-135-billion-ai-wang",
    },
  ],
  asOf: "2026-06-09",
};

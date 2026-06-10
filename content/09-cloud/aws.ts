import type { EcosystemNode } from "../../src/schema/node";

export const aws: EcosystemNode = {
  id: "aws",
  name: "Amazon Web Services",
  layer: 9,
  type: "company",
  oneLiner:
    "The largest cloud, spending ~$200B in 2026 to win AI compute with custom Trainium silicon and the Anthropic anchor relationship.",

  function:
    "AWS rents compute, storage, and AI services at the largest scale in the industry. Its AI strategy is vertical: Annapurna Labs designs Trainium accelerators, AWS builds the data centers (Project Rainier), locks the power (Talen's Susquehanna PPA), and anchors demand with Anthropic, its largest AI customer and investment. Bedrock distributes third-party models including Claude to enterprise customers.",

  serves: ["anthropic", "applications"],
  suppliedBy: ["nvidia", "systems-odms", "data-centers", "talen-energy"],

  keyPlayers: [
    {
      name: "AWS (Amazon)",
      ticker: "AMZN",
      role: "Largest cloud provider; Trainium custom silicon; Bedrock model distribution",
      position: "AI revenue run rate above $15B as of Q1 2026; Amazon 2026 capex ~$200B, mostly AWS/AI",
    },
    {
      name: "Annapurna Labs",
      role: "AWS's silicon arm, designer of Trainium and Graviton",
    },
  ],

  chokepointMoat:
    "Scale and verticality: AWS owns more of its stack than any competitor except Google, from silicon to power contracts. Trainium2 offers roughly 30% better price-performance than comparable GPUs and is effectively sold out; Trainium3 claims ~4x its predecessor's performance with 40% better energy efficiency. Project Rainier, with over 1 million Trainium2 chips live since late 2025, is the largest non-Nvidia AI cluster in production. The Anthropic relationship locks a frontier lab's training demand to AWS silicon for a decade.",

  economics:
    "Amazon's ~$200B 2026 capex is the largest infrastructure program in the chain, concentrated on Trainium, data center capacity, and the Anthropic-anchored buildout. Custom silicon is the margin defense: serving AI demand on Trainium rather than Nvidia GPUs keeps gross margin in-house. The market's 2026 worry is the capex-to-revenue lag; AWS AI revenue (>$15B run rate) is small against the spend, and the stock has traded off on exactly that gap.",

  risks:
    "The capex bet outruns visible AI revenue; if enterprise AI adoption disappoints, AWS carries the depreciation. Anthropic concentration cuts both ways: a huge committed customer, but one whose own economics must work for the commitment to be safe. Trainium must keep pace with Nvidia's roadmap or the price-performance pitch erodes. Azure and Google Cloud are both growing AI revenue faster from smaller bases.",

  currentDynamics:
    "2026 capex guided to roughly $200B, triggering a stock decline on announcement. Project Rainier runs Anthropic's next-generation training with over 1M Trainium2 chips; nearly 1 GW of Trainium2/3 capacity comes online for Anthropic by end of 2026 under the 5 GW agreement. Trainium3 is the 2026 ramp product. The AI revenue run rate passed $15B in Q1 2026 with Anthropic-linked demand the fastest-growing component.",

  howToTrack: [
    "Amazon quarterly results: AWS revenue growth, AI run-rate disclosures, capex guidance",
    "re:Invent announcements (Trainium roadmap, Bedrock adoption)",
    "Anthropic compute announcements (each implies AWS volume)",
    "Project Rainier and successor cluster reporting",
  ],

  learnMore: [
    { label: "Amazon investor relations", url: "https://ir.aboutamazon.com/" },
    {
      label: "Anthropic-Amazon 5 GW compute expansion announcement",
      url: "https://www.anthropic.com/news/anthropic-amazon-compute",
    },
  ],

  relationships: [
    { to: "anthropic", kind: "partners", note: "Up to 5 GW of capacity; Anthropic committed >$100B over ten years" },
    { to: "anthropic", kind: "funds", note: "Multi-billion equity investor since 2023" },
    { to: "nvidia", kind: "depends_on", note: "Still a top GPU buyer alongside the Trainium push" },
    { to: "talen-energy", kind: "depends_on", note: "17-year Susquehanna nuclear PPA, up to 1,920 MW" },
    { to: "vistra", kind: "depends_on", note: "20-year Comanche Peak PPA, up to 1,200 MW" },
    { to: "microsoft", kind: "competes" },
    { to: "google-cloud", kind: "competes" },
  ],

  sources: [
    {
      label: "NextBigFuture: Amazon $200B 2026 capex, $15B AI revenue run rate",
      url: "https://www.nextbigfuture.com/2026/04/amazon-investing-200-billion-into-ai-capex-in-2026-and-making-15-billion-in-ai-revenue.html",
    },
    {
      label: "MLQ: Amazon $200B AI infrastructure investment and market reaction",
      url: "https://mlq.ai/news/amazon-reveals-200-billion-ai-infrastructure-investment-for-2026-triggering-sharp-stock-decline/",
    },
    {
      label: "Anthropic: Amazon compute collaboration (5 GW, ~1 GW Trainium by end-2026)",
      url: "https://www.anthropic.com/news/anthropic-amazon-compute",
    },
  ],
  asOf: "2026-06-09",
};

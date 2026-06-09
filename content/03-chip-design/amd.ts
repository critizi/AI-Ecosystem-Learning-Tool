import type { EcosystemNode } from "../../src/schema/node";

export const amd: EcosystemNode = {
  id: "amd",
  name: "AMD",
  layer: 3,
  type: "company",
  oneLiner:
    "The merchant challenger to Nvidia in AI accelerators, anchored by a 6-gigawatt multi-generation deal with OpenAI.",

  function:
    "AMD designs the Instinct GPU line for AI training and inference, EPYC server CPUs, and the Helios rack-scale platform that packages 72 accelerators with HBM4 into a deployable unit. Like Nvidia it is fabless on TSMC. Its strategic role is being the credible second source: every buyer wants AMD to succeed enough to discipline Nvidia pricing, and OpenAI converted that logic into a multi-gigawatt commitment.",

  serves: ["openai", "microsoft", "oracle", "meta"],
  suppliedBy: ["tsmc", "hbm-memory"],

  keyPlayers: [
    {
      name: "AMD",
      ticker: "AMD",
      role: "Instinct MI400 series, EPYC CPUs, Helios rack platform",
      position: "Third-party estimate of $7.2B MI400 revenue in 2026 (S&P Global, ~258k units)",
    },
    {
      name: "Nvidia",
      ticker: "NVDA",
      role: "Dominant incumbent AMD is chasing",
    },
  ],

  chokepointMoat:
    "AMD's moat is thinner than Nvidia's and it knows it: the software gap (ROCm vs CUDA) remains the structural disadvantage. What it has is chiplet design leadership, an x86 server CPU franchise that pays for the GPU assault, and now anchor demand: the October 2025 OpenAI agreement covers 6 gigawatts of Instinct deployment across multiple generations, starting with 1 GW of MI450 in 2H 2026. Anchor customers de-risk the roadmap in a way merchant sales never did.",

  economics:
    "The OpenAI deal could generate tens of billions in revenue over its life (TechCrunch, Oct 2025). S&P Global projects $7.2B of MI400 revenue in 2026 at roughly $31k average selling price, a fraction of Nvidia's run rate but the fastest-growing line AMD has. GPU economics for AMD are margin-accretive relative to its corporate average but below Nvidia's, reflecting price-to-compete positioning. The CPU business provides the stable cash flow underneath.",

  risks:
    "Execution against a moving target: Nvidia's Rubin lands in the same window as MI455X. The software gap compounds at rack scale, where networking and orchestration matter as much as the chip. OpenAI's commitment is contingent on deployment milestones; a slip pushes revenue right. Like all of layer 3, AMD depends on the same TSMC CoWoS and HBM supply Nvidia has preferentially locked.",

  currentDynamics:
    "The full MI400 lineup was unveiled at CES 2026: MI455X for the Helios rack (up to 3 AI exaflops, 31TB of HBM4 per rack, shipping Q3 2026), MI440X for enterprise, MI430X for supercomputing. The first OpenAI gigawatt of MI450 begins deployment in 2H 2026. AMD claims the future MI500 generation delivers a 1,000x AI performance increase over its 2023 baseline, a marketing number worth tracking against delivered benchmarks.",

  howToTrack: [
    "AMD quarterly earnings, data center segment revenue and Instinct commentary",
    "OpenAI deployment milestone announcements (the 6 GW schedule)",
    "MLPerf benchmark submissions for MI400-series parts",
    "ROCm ecosystem adoption (framework support, neocloud availability)",
  ],

  learnMore: [
    { label: "AMD investor relations", url: "https://ir.amd.com/" },
    {
      label: "AMD-OpenAI 6 GW partnership announcement (Oct 2025)",
      url: "https://ir.amd.com/news-events/press-releases/detail/1260/amd-and-openai-announce-strategic-partnership-to-deploy-6-gigawatts-of-amd-gpus",
    },
    {
      label: "Ian Cutress: AMD and OpenAI, the 6 gigawatt bet",
      url: "https://morethanmoore.substack.com/p/amd-and-openai-the-6-gigawatt-bet",
    },
  ],

  relationships: [
    { to: "openai", kind: "partners", note: "6 GW multi-generation deployment, first GW of MI450 in 2H 2026" },
    { to: "nvidia", kind: "competes" },
    { to: "tsmc", kind: "depends_on", note: "Fab and advanced packaging; ~11% of 2026 CoWoS allocation (estimate)" },
    { to: "hbm-memory", kind: "depends_on", note: "31TB of HBM4 per Helios rack" },
  ],

  sources: [
    {
      label: "AMD press release: OpenAI strategic partnership, 6 GW (Oct 2025)",
      url: "https://ir.amd.com/news-events/press-releases/detail/1260/amd-and-openai-announce-strategic-partnership-to-deploy-6-gigawatts-of-amd-gpus",
    },
    {
      label: "DCD: AMD unveils full MI400 lineup at CES 2026",
      url: "https://www.datacenterdynamics.com/en/news/amd-unveils-full-mi400-product-lineup-claims-mi500-chips-will-deliver-1000x-increase-in-ai-performance/",
    },
    {
      label: "TechCrunch: AMD to supply 6GW to OpenAI, deal worth tens of billions (Oct 2025)",
      url: "https://techcrunch.com/2025/10/06/amd-to-supply-6gw-of-compute-capacity-to-openai-in-chip-deal-worth-tens-of-billions/",
    },
    {
      label: "Tech-Insider: MI400 series 2026 revenue estimates (S&P Global)",
      url: "https://tech-insider.org/amd-mi400-series-ai-gpu-data-center-2026/",
    },
  ],
  asOf: "2026-06-09",
};

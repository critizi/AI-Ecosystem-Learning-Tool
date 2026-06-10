import type { EcosystemNode } from "../../src/schema/node";

export const googleDeepmind: EcosystemNode = {
  id: "google-deepmind",
  name: "Google DeepMind",
  layer: 10,
  type: "company",
  oneLiner:
    "Alphabet's frontier lab: the only one with free in-house compute, distribution to billions of users, and no funding treadmill.",

  function:
    "DeepMind develops the Gemini model family and Alphabet's frontier research. Structurally it is the inverse of the independent labs: compute comes from Google's own TPU fleet at cost, distribution comes through Search, Workspace, Android, and Google Cloud, and funding comes from Alphabet's cash flow rather than venture rounds. Gemini models monetize through Google Cloud (enterprise API), consumer subscriptions, and integration into Google's ad-funded products.",

  serves: ["applications"],
  suppliedBy: ["google-cloud"],

  keyPlayers: [
    {
      name: "Google DeepMind (Alphabet)",
      ticker: "GOOGL",
      role: "Frontier lab; Gemini 3 and 3.5 model families",
      position: "Gemini 3.5 launched 2026 with agentic focus; enterprise distribution via Gemini Enterprise",
    },
  ],

  chokepointMoat:
    "Vertical integration no rival can match: TPU compute at internal cost (no Nvidia margin), proprietary data, and default distribution to billions of users. Gemini 3 claimed the multimodal lead and 3.5 extends into agentic workflows, with enterprise wins like Salesforce integrating 3.5 Flash into Agentforce. The standing critique is commercial execution: research depth has historically outrun product velocity, though the 2025 to 2026 Gemini cadence narrowed that gap.",

  economics:
    "No standalone P&L: DeepMind is a cost center inside Alphabet whose returns show up as Cloud revenue (the $462B backlog includes Gemini-driven deals), Search defense, and subscription revenue. The economics advantage is structural: training on owned TPUs avoids both cloud margin and Nvidia margin, plausibly the lowest cost per frontier training run in the industry. The cost is strategic patience; Alphabet funds it indefinitely.",

  risks:
    "Innovator's dilemma around Search: aggressive AI products cannibalize the ad franchise that funds everything. Talent flows to independent labs offering equity upside. Antitrust constraints limit some integration plays. If agentic AI shifts value to whoever owns the agent rather than the index, Google's distribution advantage inverts into exposure.",

  currentDynamics:
    "Gemini 3.5 launched in 2026 as the agent-focused generation, with 3.5 Flash generally available to enterprises through the Gemini Enterprise platform. Enterprise traction is visible through partners: banks automating multi-week workflows, Salesforce Agentforce, and Xero deploying autonomous agents. The Gemini cadence now matches or beats rival labs release for release, the clearest sign the commercial-execution gap is closing.",

  howToTrack: [
    "Google I/O and Cloud Next announcements (model and agent platform cadence)",
    "Alphabet earnings: Cloud growth and any Gemini monetization disclosure",
    "DeepMind model cards and release notes",
    "Third-party benchmark and usage share data (LMArena, OpenRouter token share)",
  ],

  learnMore: [
    { label: "Google DeepMind: Gemini models", url: "https://deepmind.google/models/gemini/" },
    {
      label: "Google blog: Gemini 3.5 announcement",
      url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/",
    },
  ],

  relationships: [
    { to: "google-cloud", kind: "depends_on", note: "TPU compute at internal cost; also its enterprise distribution channel" },
    { to: "openai", kind: "competes" },
    { to: "anthropic", kind: "competes" },
    { to: "meta", kind: "competes" },
  ],

  sources: [
    {
      label: "Google: Gemini 3.5 launch (frontier intelligence with action)",
      url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/",
    },
    {
      label: "Google Cloud: Gemini 3 available for enterprise",
      url: "https://cloud.google.com/blog/products/ai-machine-learning/gemini-3-is-available-for-enterprise",
    },
    {
      label: "VaaSBlock: DeepMind research depth vs commercial execution (2026)",
      url: "https://www.vaasblock.com/news/google-deepmind-gemini-commercial-execution-2026/",
    },
  ],
  asOf: "2026-06-09",
};

import type { EcosystemNode } from "../../src/schema/node";

export const applications: EcosystemNode = {
  id: "applications",
  name: "Applications",
  layer: 12,
  type: "segment",
  oneLiner:
    "Where AI meets paying end users: copilots, agents, and AI-native software, led by coding tools growing faster than any B2B category in history.",

  function:
    "The application layer sells AI capability as product: coding assistants and agents (Cursor, Claude Code, GitHub Copilot), enterprise copilots (Microsoft 365), consumer assistants (ChatGPT, Gemini, Meta AI), and AI-native vertical software in law, healthcare, finance, and customer service. It converts tokens into seats, subscriptions, and outcomes, and its revenue growth is the ultimate test of whether the layers below earn a return.",

  serves: ["capital-end-demand"],
  suppliedBy: ["anthropic", "openai", "google-deepmind", "model-tooling"],

  keyPlayers: [
    {
      name: "Anysphere (Cursor)",
      role: "AI coding leader; the fastest 0-to-$2B ARR in B2B software history",
      position: "$2B ARR February 2026, forecasting $6B+ by end-2026; ~$50B valuation talks; 70% of Fortune 1000",
    },
    {
      name: "Microsoft (Copilot/GitHub)",
      ticker: "MSFT",
      role: "Enterprise copilot distribution at Office and GitHub scale",
    },
    {
      name: "OpenAI (ChatGPT)",
      role: "The consumer AI application franchise",
    },
    {
      name: "Anthropic (Claude Code)",
      role: "Agentic coding; both supplier to and competitor of application companies",
    },
    {
      name: "AI-native verticals (Harvey, Abridge, Sierra and peers)",
      role: "Domain-specific agents in law, healthcare, customer service",
    },
  ],

  chokepointMoat:
    "Mostly shallow, which is the layer's defining tension: most applications are interfaces over rented models, and the labs absorb successful categories (Claude Code competes with Cursor, which builds on Claude models). Real moats are workflow depth, proprietary data loops, enterprise distribution, and switching costs in regulated verticals. Coding proved the category can scale anyway: AI coding tools generated $12.8B in 2026, up from $5.1B in 2024.",

  economics:
    "Gross margins are the watch item: application companies pay inference costs to the labs, so margins sit below traditional SaaS until usage pricing and model efficiency catch up. Growth is unprecedented: Anysphere hit $2B ARR in roughly three years and forecasts tripling within 2026. Valuations price perfection (Anysphere at ~$50B is roughly 25x forward ARR). The agentic shift moves pricing from seats toward outcomes and consumption.",

  risks:
    "Lab encroachment is existential for thin wrappers: every frontier release deletes a cohort of applications. Inference cost exposure squeezes margins if model prices stop falling. Enterprise AI budgets are still experimental; churn at renewal is unproven across a downturn. The gap between pilot and production deployment remains wide outside coding.",

  currentDynamics:
    "Coding remains the breakout category: 2026 is the year of agentic workflows (multi-file changes, automated testing loops, self-correction) rather than autocomplete. Cursor's trajectory ($2B ARR February 2026, $6B+ forecast, Nvidia as strategic investor in the pending round) defines the bull case. Vertical agents are the second wave, with enterprise adoption broadening from experimentation toward production through 2026.",

  howToTrack: [
    "Anysphere funding and ARR reports (the category bellwether)",
    "Microsoft Copilot seat and consumption disclosures",
    "Lab application launches (each one redraws the build-vs-buy line)",
    "Vertical AI company revenue milestones (Harvey, Abridge, Sierra reporting)",
  ],

  learnMore: [
    {
      label: "Tech-Insider: Cursor at $60B valuation talk, $2B ARR trajectory",
      url: "https://tech-insider.org/cursor-60-billion-valuation-anysphere-ai-coding-2026/",
    },
    {
      label: "TNW: Anysphere $2B raise talks at $50B after $2B ARR",
      url: "https://thenextweb.com/news/cursor-anysphere-2-billion-funding-50-billion-valuation-ai-coding",
    },
  ],

  relationships: [
    { to: "anthropic", kind: "depends_on", note: "Cursor and most coding tools run heavily on Claude models" },
    { to: "openai", kind: "depends_on" },
    { to: "anthropic", kind: "competes", note: "Claude Code competes directly with the coding apps it supplies" },
    { to: "capital-end-demand", kind: "supplies", note: "Application revenue is the end demand the whole chain prices off" },
  ],

  sources: [
    {
      label: "Tech-Insider: Anysphere $2B ARR and valuation surge (2026)",
      url: "https://tech-insider.org/cursor-60-billion-valuation-anysphere-ai-coding-2026/",
    },
    {
      label: "TNW: Cursor $2B ARR in three years, $50B valuation talks (Apr 2026)",
      url: "https://thenextweb.com/news/cursor-anysphere-2-billion-funding-50-billion-valuation-ai-coding",
    },
    {
      label: "Panto: Cursor adoption statistics (Fortune 1000 penetration)",
      url: "https://www.getpanto.ai/blog/cursor-ai-statistics",
    },
  ],
  asOf: "2026-06-09",
};

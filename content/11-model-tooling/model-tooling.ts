import type { EcosystemNode } from "../../src/schema/node";

export const modelTooling: EcosystemNode = {
  id: "model-tooling",
  name: "Model infrastructure & tooling",
  layer: 11,
  type: "segment",
  oneLiner:
    "The middleware between raw models and shipped applications: orchestration, inference routing, data pipelines, governance, and evals.",

  function:
    "This layer makes models usable in production: inference serving and routing across providers, data pipelines and governance, orchestration frameworks for agents, and evaluation tooling that decides what ships. It sits between the labs and clouds below and the application companies above. As enterprises went multi-model and agentic in 2025 to 2026, the routing, governance, and eval functions moved from nice-to-have to mandatory.",

  serves: ["applications"],
  suppliedBy: ["aws", "microsoft", "google-cloud", "anthropic", "openai"],

  keyPlayers: [
    {
      name: "Databricks",
      role: "Data and AI platform standard: pipelines, governance, model serving, agent deployment",
      position: "Private; the default enterprise data-AI layer, with AI Gateway managing external models including Claude and GPT",
    },
    {
      name: "OpenRouter",
      role: "Multi-model inference routing across 400+ models",
      position: "25 trillion tokens weekly, up 5x in six months; raised $113M (2026)",
    },
    {
      name: "Together AI / Fireworks / Baseten",
      role: "Inference serving providers optimizing open and custom model deployment",
    },
    {
      name: "LangChain / LlamaIndex / eval vendors",
      role: "Agent orchestration frameworks and evaluation tooling",
    },
  ],

  chokepointMoat:
    "Thin individually, real in aggregate: no single tooling vendor is a chokepoint, but the layer as a whole owns the enterprise integration surface. Switching a production data platform (Databricks) is a multi-year project, which is the stickiest moat here. Routing layers like OpenRouter accumulate pricing and performance data across all models, a unique vantage point. Eval tooling correlates with production success: organizations using evaluations move roughly 6x more AI systems into production.",

  economics:
    "The AI infrastructure software market is projected around $94B by 2028 across GPU orchestration (~$28B), inference serving (~$22B), and data pipelines (~$18B) (third-party estimates). Margins are software-grade but the layer is squeezed from both sides: labs add tooling features natively (Claude Code, OpenAI platform) and clouds bundle competing services. Usage-based pricing ties revenue to AI adoption growth, the segment's core attraction.",

  risks:
    "Compression from both directions is structural: every capability the labs or clouds absorb deletes a tooling category (model gardens, basic orchestration, simple evals have already commoditized). Token-routing economics depend on model price dispersion persisting. Venture-funded competition keeps pricing irrational in several niches. The buyer consolidates spend in downturns, favoring platforms over point tools.",

  currentDynamics:
    "Multi-model is the organizing trend: enterprises route across OpenAI, Anthropic, Google, and open models rather than standardizing on one, which made routing and governance layers (OpenRouter's 5x token growth, Databricks AI Gateway) the fastest-growing functions. Agent deployment pushed evaluation and observability up the stack. Consolidation has begun, with platforms acquiring point tools across evals and orchestration.",

  howToTrack: [
    "Databricks funding rounds and (eventually) IPO filings",
    "OpenRouter token volume and model share disclosures (a real-time market share signal for the labs)",
    "Lab platform announcements that absorb tooling categories",
    "Enterprise AI adoption surveys (production rates, multi-model usage)",
  ],

  learnMore: [
    {
      label: "Northflank: top AI companies across models, infrastructure, tooling (2026)",
      url: "https://northflank.com/blog/top-ai-companies",
    },
    {
      label: "Databricks: enterprise AI agent trends (governance, evals)",
      url: "https://www.databricks.com/blog/enterprise-ai-agent-trends-top-use-cases-governance-evaluations-and-more",
    },
  ],

  relationships: [
    { to: "applications", kind: "supplies", note: "The production plumbing application companies build on" },
    { to: "anthropic", kind: "partners", note: "Distributes and routes Claude models" },
    { to: "openai", kind: "partners" },
    { to: "aws", kind: "depends_on", note: "Tooling runs on cloud infrastructure" },
  ],

  sources: [
    {
      label: "QuantumBytz: AI model vs infrastructure provider market structure ($94B by 2028)",
      url: "https://www.quantumbytz.com/articles/ai-model-providers-vs-ai-infrastructure-providers-how-the-market-is-structured",
    },
    {
      label: "Citybiz: OpenRouter raises $113M; 25T weekly tokens, 5x growth",
      url: "https://www.citybiz.co/article/851000/openrouter-raises-113-million-as-enterprises-shift-toward-multi-model-ai-infrastructure/",
    },
    {
      label: "Databricks: enterprise agent trends, eval-to-production correlation",
      url: "https://www.databricks.com/blog/enterprise-ai-agent-trends-top-use-cases-governance-evaluations-and-more",
    },
  ],
  asOf: "2026-06-09",
};

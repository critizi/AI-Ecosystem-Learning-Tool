import type { EcosystemNode } from "../../src/schema/node";

export const openai: EcosystemNode = {
  id: "openai",
  name: "OpenAI",
  layer: 10,
  type: "company",
  oneLiner:
    "The consumer AI franchise and biggest single source of compute demand in the chain, valued at $852B with ~$25B ARR and heavy losses.",

  function:
    "OpenAI trains frontier models and monetizes them through ChatGPT subscriptions, the API, and enterprise deals. Its outsized role in the value chain is demand creation: its compute commitments (Microsoft, CoreWeave, Oracle, AMD, Broadcom custom silicon) anchor a meaningful fraction of the entire buildout. Where Anthropic tilts enterprise and coding, OpenAI owns the consumer franchise and the broadest brand.",

  serves: ["applications"],
  suppliedBy: ["microsoft", "coreweave", "nvidia", "amd"],

  keyPlayers: [
    {
      name: "OpenAI",
      role: "Frontier lab; ChatGPT consumer franchise; API platform",
      position: "~$24-25B annualized revenue at Q1 2026, up from ~$12.5B at end-2025; $852B valuation",
    },
    {
      name: "SoftBank",
      ticker: "9984.T",
      role: "Lead backer and Stargate joint-venture partner",
    },
    {
      name: "Microsoft",
      ticker: "MSFT",
      role: "Largest outside investor and primary cloud partner",
    },
  ],

  chokepointMoat:
    "Brand and distribution: ChatGPT remains the default consumer AI product globally, a funnel competitors have not replicated. The model-capability moat is contested on every release cycle. OpenAI's compute strategy hedges across suppliers: Microsoft Azure, roughly $22.4B of CoreWeave commitments, a reported $300B Oracle arrangement, 6 GW of AMD GPUs, and a Broadcom custom chip targeting 2027. That diversification is leverage over suppliers but also evidence the lab depends on rented infrastructure it once planned to own.",

  economics:
    "Revenue roughly doubled in a year to ~$24-25B annualized by Q1 2026, but the company loses billions annually and finances growth with the largest private raises in history: $122B closed March 31, 2026 at $852B post-money, a roughly 35x revenue multiple against 9x to 14x for public comparables. Infrastructure commitments were rationalized from the ~$1.4 trillion cited in late 2025 to a ~$600B target through 2030, tied explicitly to revenue growth. An IPO is widely anticipated.",

  risks:
    "The financing treadmill: losses plus enormous compute commitments require continuous capital access, making OpenAI the chain's single largest credit and sentiment risk. Anthropic and Google compress the capability lead, and Anthropic surpassed OpenAI in private-market valuation in May 2026. Governance and structure questions persist post-restructuring. If consumer AI monetization disappoints, the demand anchor under multiple suppliers weakens simultaneously.",

  currentDynamics:
    "The $122B round (March 2026) and the Stargate recalibration define the year: the $500B JV ambition with SoftBank has functionally shifted toward renting compute from hyperscalers and neoclouds. Spending targets were cut from ~$1.4T over eight years to ~$600B through 2030. The AMD 6 GW deployment starts 2H 2026; the Broadcom custom chip targets 2027. IPO preparation reporting intensified through mid-2026.",

  howToTrack: [
    "Revenue run-rate and funding reports (The Information, Reuters, CNBC)",
    "Stargate site and spending announcements versus the $600B target",
    "Compute deal flow: Microsoft terms, CoreWeave expansions, AMD deployment milestones",
    "IPO filing when it lands; until then, investor-letter leaks",
  ],

  learnMore: [
    { label: "OpenAI newsroom", url: "https://openai.com/news/" },
    { label: "Sacra: OpenAI revenue, valuation and funding", url: "https://sacra.com/c/openai/" },
  ],

  relationships: [
    { to: "microsoft", kind: "partners", note: "Primary cloud and largest investor; relationship restructured 2025" },
    { to: "coreweave", kind: "depends_on", note: "~$22.4B of cumulative compute commitments" },
    { to: "amd", kind: "partners", note: "6 GW multi-generation GPU deployment from 2H 2026" },
    { to: "broadcom", kind: "depends_on", note: "First custom chip targeting 2027" },
    { to: "anthropic", kind: "competes" },
    { to: "google-deepmind", kind: "competes" },
    { to: "data-centers", kind: "partners", note: "Stargate campuses with Vantage and Oracle" },
  ],

  sources: [
    {
      label: "Tech-Insider: OpenAI $122B raise at $852B valuation (Apr 2026)",
      url: "https://tech-insider.org/openai-122-billion-funding-round-852-billion-valuation-2026/",
    },
    {
      label: "TechTimes: Stargate spending cut from $1.4T to $600B (May 2026)",
      url: "https://www.techtimes.com/articles/316807/20260519/openai-cut-stargates-spending-pledge-14-trillion-600-billion-now-renting-what-it-vowed-build.htm",
    },
    {
      label: "Sacra: OpenAI revenue and valuation tracker",
      url: "https://sacra.com/c/openai/",
    },
    {
      label: "The Statesman: why OpenAI loses billions while planning an IPO",
      url: "https://www.thestatesman.com/business/openai-ipo-valuation-filing-chatgpt-public-listing-2026-1503603519.html",
    },
  ],
  asOf: "2026-06-09",
};

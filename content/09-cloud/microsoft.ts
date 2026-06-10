import type { EcosystemNode } from "../../src/schema/node";

export const microsoft: EcosystemNode = {
  id: "microsoft",
  name: "Microsoft (Azure)",
  layer: 9,
  type: "company",
  oneLiner:
    "The cloud most levered to AI: $37B AI revenue run rate growing 123%, ~$190B 2026 capex, and the OpenAI relationship at its core.",

  function:
    "Azure rents AI compute and distributes models through Microsoft Foundry, while Copilot embeds AI across the Microsoft 365 and GitHub franchises. Microsoft monetizes AI three ways at once: infrastructure (Azure), platform (Foundry model distribution including OpenAI, Anthropic, and its own models), and applications (Copilot). The OpenAI partnership supplies frontier models and anchor compute demand; Maia custom silicon and the Fairwater data center design are the vertical-integration push.",

  serves: ["openai", "anthropic", "applications"],
  suppliedBy: ["nvidia", "amd", "systems-odms", "data-centers", "constellation-energy"],

  keyPlayers: [
    {
      name: "Microsoft",
      ticker: "MSFT",
      role: "Azure cloud, Foundry model platform, Copilot applications, Maia silicon",
      position: "AI revenue run rate $37B (+123% YoY); Azure growing 38% CC as of Q2 FY2026",
    },
    {
      name: "OpenAI",
      role: "Frontier model partner and major Azure compute customer",
    },
  ],

  chokepointMoat:
    "Distribution is the moat: Microsoft owns the enterprise desktop, developer toolchain (GitHub), and procurement relationships that turn AI capability into paid seats faster than anyone. The OpenAI partnership, restructured but durable, gives Azure frontier-model gravity. Fairwater-class data centers (single-supercomputer campuses, liquid-cooled, ultra-dense) and the Maia 200 accelerator (10+ petaFLOPS FP4, >30% TCO improvement over fleet hardware) are the cost-curve answer to AWS's Trainium.",

  economics:
    "FY2026 capex runs toward $190B with quarterly spend exceeding $40B by Q4, inflated partly by memory and component costs (roughly $25B of budget attributed to memory and chip cost increases). Against that, Microsoft Cloud passed $50B in quarterly revenue with Azure up 38% in constant currency and the AI run rate at $37B growing 123%. Microsoft converts capex to revenue faster than peers because Copilot and Foundry monetize the same infrastructure twice.",

  risks:
    "OpenAI dependence is strategic risk in both directions: the partner is also a competitor (consumer AI, enterprise API) and increasingly multi-cloud for compute. Capex at $190B leaves no room for an AI demand pause. The Maia ramp must deliver claimed TCO or Azure margins stay hostage to Nvidia pricing. Antitrust attention follows the OpenAI relationship.",

  currentDynamics:
    "Fairwater Wisconsin came online ahead of schedule and became the template for AI-first campuses. Maia 200 is live, initially serving inference and synthetic data generation for the superintelligence team plus Copilot and Foundry inference, and Microsoft is in reported talks for Anthropic to use Maia capacity. Claude Fable 5 launched on Microsoft Foundry (June 2026), deepening the Anthropic distribution relationship alongside OpenAI.",

  howToTrack: [
    "Microsoft quarterly earnings: Azure growth, AI run rate, capex guidance and commentary",
    "Fairwater-class campus announcements and Maia generation updates",
    "OpenAI partnership structure changes (revenue share, compute commitments)",
    "Copilot seat and consumption disclosure",
  ],

  learnMore: [
    { label: "Microsoft investor relations", url: "https://www.microsoft.com/en-us/investor" },
    {
      label: "Futurum: Microsoft Q2 FY2026, cloud past $50B, Azure +38% CC",
      url: "https://futurumgroup.com/insights/microsoft-q2-fy-2026-cloud-surpasses-50b-azure-up-38-cc/",
    },
  ],

  relationships: [
    { to: "openai", kind: "partners", note: "Frontier model partnership and major compute customer" },
    { to: "openai", kind: "funds", note: "Largest outside investor since 2019" },
    { to: "anthropic", kind: "partners", note: "Claude on Foundry; reported Maia 200 capacity talks" },
    { to: "constellation-energy", kind: "depends_on", note: "20-year Crane nuclear PPA, 835 MW" },
    { to: "nvidia", kind: "depends_on" },
    { to: "aws", kind: "competes" },
    { to: "google-cloud", kind: "competes" },
  ],

  sources: [
    {
      label: "Futurum: Microsoft Q2 FY2026 results (cloud $50B, Azure +38%, AI run rate $37B)",
      url: "https://futurumgroup.com/insights/microsoft-q2-fy-2026-cloud-surpasses-50b-azure-up-38-cc/",
    },
    {
      label: "Global Datacenter Hub: Microsoft Q3 FY2026 $190B capex plan",
      url: "https://www.globaldatacenterhub.com/p/microsoft-q3-fy2026-the-190b-capex",
    },
    {
      label: "Tom's Hardware: Big Tech capex $725B; Microsoft's $25B memory cost attribution",
      url: "https://www.tomshardware.com/tech-industry/big-tech/microsoft-attributed-25-billion-of-its-record-ai-budget-to-memory-chip-costs",
    },
    {
      label: "Windows Forum: Fairwater and the 2026 capex wave (Maia 200 details)",
      url: "https://windowsforum.com/threads/microsoft-azure-at-the-ai-inference-inflection-fairwater-and-the-2026-capex-wave.395053/",
    },
  ],
  asOf: "2026-06-09",
};

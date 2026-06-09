import type { EcosystemNode } from "../../src/schema/node";

export const broadcom: EcosystemNode = {
  id: "broadcom",
  name: "Broadcom",
  layer: 3,
  type: "company",
  oneLiner:
    "The custom-silicon arms dealer: co-designs hyperscaler AI ASICs (Google TPU, Meta MTIA) and supplies the Ethernet switching that networks AI clusters.",

  function:
    "Broadcom turns hyperscalers' in-house accelerator designs into shipping silicon, handling the physical design, SerDes, packaging, and supply chain that only a few firms can execute at the leading edge. Its XPU customers include Google (TPU), Meta (MTIA), OpenAI, and Anthropic, with two more unnamed. The other half of its AI business is merchant networking: Tomahawk and Jericho switch silicon for AI cluster fabrics. It is the structural beneficiary if custom silicon takes share from merchant GPUs.",

  serves: ["google-cloud", "meta", "openai", "anthropic"],
  suppliedBy: ["tsmc", "hbm-memory"],

  keyPlayers: [
    {
      name: "Broadcom",
      ticker: "AVGO",
      role: "Custom AI accelerator (XPU) co-design plus AI Ethernet networking",
      position: "Q2 FY2026 AI revenue $10.8B, up 143% YoY; $73B disclosed AI backlog",
    },
    {
      name: "Marvell",
      ticker: "MRVL",
      role: "Second custom-silicon house (AWS Trainium among others)",
    },
    {
      name: "Nvidia",
      ticker: "NVDA",
      role: "The merchant incumbent custom ASICs displace",
    },
  ],

  chokepointMoat:
    "Custom accelerator programs are multi-year marriages: once a hyperscaler co-designs a chip generation with Broadcom, switching costs span silicon IP, packaging, firmware, and roadmap. Six announced or identified XPU customers (Google, Meta, OpenAI, Anthropic, plus two unnamed, with Apple and ByteDance the analyst guesses) give visibility rivals lack; the company discloses a $73B AI backlog and line of sight to over $100B in AI chip revenue in 2027. SerDes leadership is the underlying technical moat in both XPUs and switching.",

  economics:
    "Q2 FY2026 (reported June 2026) AI semiconductor revenue was $10.8B, up 143% YoY, with Q3 guided to $16.0B (over 200% YoY growth) and roughly $56B projected for full FY2026, about 180% above FY2025. Custom silicon carries lower gross margin than Broadcom's legacy franchises but at enormous incremental volume. The software segment (VMware) supplies recurring cash flow alongside the AI ramp.",

  risks:
    "Concentration: a handful of XPU programs drive the AI line, and any customer pausing a generation (as has happened in custom silicon before) leaves a hole. Expectations risk is live: the June 2026 print triggered a sector sell-off when guidance missed elevated hopes. Nvidia's rack-scale integration raises the bar each generation; custom chips must beat merchant on total cost of ownership, not just chip price. HBM and CoWoS scarcity binds Broadcom the same as everyone.",

  currentDynamics:
    "FY2026 is the custom-silicon breakout year: Anthropic takes 1 GW of Broadcom-built TPUs in 2026 scaling to 3 GW in 2027, OpenAI's first custom chip targets 2027 deployment, and Meta's MTIA keeps ramping. Markets reacted to the June 2026 earnings with a sell-off despite 143% AI growth, a signal of how much is priced in. The $100B 2027 AI revenue line-of-sight claim is the number to audit against quarterly backlog disclosures.",

  howToTrack: [
    "Quarterly earnings: AI revenue, backlog updates, and any new XPU customer disclosures",
    "Google, Meta, OpenAI, Anthropic compute announcements (each implies Broadcom volume)",
    "Tom's Hardware and SemiAnalysis custom-ASIC state-of-play coverage",
    "Ethernet vs InfiniBand share in AI clusters (Tomahawk design wins)",
  ],

  learnMore: [
    { label: "Broadcom investor relations", url: "https://investors.broadcom.com/" },
    {
      label: "Tom's Hardware: the custom AI ASIC state of play (May 2026)",
      url: "https://www.tomshardware.com/tech-industry/semiconductors/custom-ai-asics-examined-from-broadcom-to-mtia",
    },
  ],

  relationships: [
    { to: "google-cloud", kind: "supplies", note: "TPU co-design and manufacture" },
    { to: "meta", kind: "supplies", note: "MTIA custom accelerator" },
    { to: "openai", kind: "supplies", note: "First custom chip targeting 2027 deployment" },
    { to: "anthropic", kind: "supplies", note: "1 GW of TPUs in 2026, scaling to 3 GW in 2027" },
    { to: "nvidia", kind: "competes", note: "Custom ASIC vs merchant GPU" },
    { to: "tsmc", kind: "depends_on", note: "~15% of 2026 CoWoS allocation (estimate)" },
  ],

  sources: [
    {
      label: "Broadcom Q2 FY2026 results (SEC 8-K, June 2026)",
      url: "https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000051/avgo-05032026x8kxex99.htm",
    },
    {
      label: "TIKR: Broadcom locks six AI customers, $100B 2027 line of sight",
      url: "https://www.tikr.com/blog/broadcom-stock-locks-in-six-ai-customers-and-eyes-100-billion-in-2027-chip-revenue",
    },
    {
      label: "Tech-Insider: Broadcom Q2 2026 AI revenue $10.8B (+143%)",
      url: "https://tech-insider.org/broadcom-q2-2026-earnings-ai-revenue/",
    },
    {
      label: "TechTimes: June 2026 guidance reaction and sector sell-off",
      url: "https://www.techtimes.com/articles/317865/20260605/broadcom-pivots-chips-only-ai-guidance-miss-drags-down-semiconductor-sector.htm",
    },
  ],
  asOf: "2026-06-09",
};

import type { EcosystemNode } from "../../src/schema/node";

export const intelFoundry: EcosystemNode = {
  id: "intel-foundry",
  name: "Intel Foundry",
  layer: 4,
  type: "company",
  oneLiner:
    "America's state-backed leading-edge foundry bet: 18A is in volume production, the US government owns ~10%, and Nvidia put in $5B.",

  function:
    "Intel Foundry fabricates chips on Intel's 18A process (volume production since late 2025) for Intel's own products and a building roster of external customers. It is the only US-headquartered company manufacturing leading-edge logic on US soil. The strategic premise is geopolitical as much as commercial: customers and the government want a credible non-Taiwan leading edge, and Intel is the only candidate.",

  serves: ["microsoft", "aws"],
  suppliedBy: ["asml", "wafer-fab-equipment", "silicon-wafers", "photoresist-chemicals"],

  keyPlayers: [
    {
      name: "Intel Foundry",
      ticker: "INTC",
      role: "18A volume production; 14A next; advanced packaging (Foveros, EMIB)",
      position: "External foundry revenue still immaterial vs TSMC as of early 2026; ramping",
    },
    {
      name: "US government",
      role: "Holds a roughly 10% passive equity stake under finalized CHIPS Act terms",
    },
    {
      name: "Nvidia",
      ticker: "NVDA",
      role: "$5B investment (~4% stake, completed Dec 2025); x86+GPU SoC collaboration; evaluating 18A/14A",
    },
  ],

  chokepointMoat:
    "Intel's moat candidate is sovereignty: the only leading-edge logic manufacturing owned and operated by a US company. 18A reaching volume production restored technical credibility after the 'five nodes in four years' sprint, and Intel's process design kits are now treated as industry-standard. The customer funnel is real but early: Microsoft and Amazon committed custom-chip volume, Nvidia is running 18A trials and reportedly considering its Feynman-generation I/O die for 18A or 14A, and reports point to Apple and Google talks. None of this yet adds to TSMC-scale volume.",

  economics:
    "Foundry economics are brutal for a subscale entrant: tens of billions in annual capex against external revenue that barely registers yet. The balance sheet is propped by the government stake, the Nvidia investment, and CHIPS funding, an explicit subsidy structure. The bull case is operating leverage if 14A lands external anchor volume in the 2027 to 2028 window; the bear case is permanent subsidy dependence.",

  risks:
    "Execution remains the franchise risk: Intel has missed foundry promises before, and customers remember. 14A customer decisions land 2H 2026 to 1H 2027; losing them to TSMC Arizona would strand the buildout. Government ownership cuts both ways, providing capital but politicizing decisions. The internal product business competing with foundry customers creates structural conflict TSMC never had.",

  currentDynamics:
    "18A is in high-volume manufacturing with Panther Lake laptop chips shipping (late 2025 onward). The Nvidia investment closed in December 2025 at roughly 4%, paired with co-developed x86-plus-GPU SoCs. Intel stock has rallied repeatedly in 2026 on reported foundry wins from Google and Nvidia, none yet confirmed as volume contracts. Customer decisions on 14A, expected from 2H 2026, are the next hard milestone.",

  howToTrack: [
    "Intel quarterly results: Foundry segment revenue and operating loss trajectory",
    "14A customer decision announcements (2H 2026 to 1H 2027 window)",
    "Nvidia Feynman sourcing reports (I/O die on 18A/14A)",
    "CHIPS Act and government stake policy developments",
  ],

  learnMore: [
    { label: "Intel Foundry overview (SemiconductorX spotlight)", url: "https://semiconductorx.com/spotlight-intel-foundry.html" },
    { label: "Intel investor relations", url: "https://www.intc.com/" },
  ],

  relationships: [
    { to: "tsmc", kind: "competes" },
    { to: "samsung-foundry", kind: "competes", note: "Both chase the US-soil leading-edge market" },
    { to: "nvidia", kind: "partners", note: "$5B investment, SoC collaboration, 18A/14A evaluation" },
    { to: "microsoft", kind: "supplies", note: "Custom chip commitment" },
    { to: "aws", kind: "supplies", note: "Custom chip commitment" },
    { to: "asml", kind: "depends_on", note: "First mover on High-NA EUV" },
  ],

  sources: [
    {
      label: "Intel Q1 2026 earnings release (SEC 8-K, Apr 2026)",
      url: "https://www.sec.gov/Archives/edgar/data/0000050863/000005086326000077/q126earningsrelease.htm",
    },
    {
      label: "CNBC: Intel aims to find clients and catch TSMC in Arizona (Dec 2025)",
      url: "https://www.cnbc.com/2025/12/19/intel-aims-to-find-clients-and-catch-tsmc-with-new-chip-fab-in-arizona.html",
    },
    {
      label: "GuruFocus: Intel foundry push and Nvidia backing in 2026",
      url: "https://www.gurufocus.com/news/4080097/intc-intel-foundry-push-and-nvidia-backing-could-drive-2026-growth",
    },
    {
      label: "Yahoo Finance: Intel's government backing, foundry ambitions, AI partnerships",
      url: "https://finance.yahoo.com/markets/stocks/articles/intel-next-chapter-government-backing-152809605.html",
    },
  ],
  asOf: "2026-06-09",
};

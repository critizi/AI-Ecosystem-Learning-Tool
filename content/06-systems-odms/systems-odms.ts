import type { EcosystemNode } from "../../src/schema/node";

export const systemsOdms: EcosystemNode = {
  id: "systems-odms",
  name: "Systems & ODMs",
  layer: 6,
  type: "segment",
  oneLiner:
    "The server and rack builders that turn chips into deployable AI systems; trillion-NT-dollar revenue on razor-thin integration margins.",

  function:
    "ODMs (original design manufacturers) and systems vendors assemble accelerators, CPUs, memory, networking, and liquid cooling into racks ready for data center deployment. Tier 1 Taiwanese ODMs (Foxconn, Quanta, Wistron) build direct-to-hyperscaler at massive scale; branded vendors (Dell, HPE, Supermicro) serve enterprises and sovereign buyers who need integration, service, and financing. Nvidia's rack-scale designs (GB300 and successors) made this layer more engineering-intensive: a modern AI rack is a liquid-cooled supercomputer, not a box.",

  serves: ["aws", "microsoft", "meta", "coreweave"],
  suppliedBy: ["nvidia", "amd", "ai-networking", "hbm-memory"],

  keyPlayers: [
    {
      name: "Foxconn (Hon Hai)",
      ticker: "2317.TW",
      role: "Largest ODM; primary Nvidia rack partner",
      position: "Record revenue above NT$1T (~$32B) in 2025; 2026 capex up 30% to NT$226B",
    },
    {
      name: "Quanta",
      ticker: "2382.TW",
      role: "Tier 1 hyperscaler ODM",
      position: "Surpassed NT$1T revenue in 2025 (approximate)",
    },
    {
      name: "Wistron / Wiwynn",
      ticker: "3231.TW",
      role: "Tier 1 hyperscaler ODM",
      position: "Surpassed NT$1T revenue in 2025 (approximate)",
    },
    {
      name: "Dell Technologies",
      ticker: "DELL",
      role: "Branded AI server leader for enterprise and neocloud buyers",
      position: "FY2026: $64B in AI server orders, $25B+ shipped, $43B backlog entering FY2027",
    },
    {
      name: "Supermicro",
      ticker: "SMCI",
      role: "Specialist AI system builder, channel and enterprise",
    },
  ],

  chokepointMoat:
    "There is no deep moat here, and that is the analytical point: this layer is where the value chain's profits thin out. Scale, Nvidia certification, liquid-cooling engineering, and delivery speed differentiate, but customers dual-source deliberately. The closest thing to leverage is GPU allocation: in shortage, the ODM that secures Nvidia supply wins share. Dell's $43B backlog shows brand and financing matter for the enterprise and sovereign segment in ways pure ODMs cannot replicate.",

  economics:
    "Enormous revenue, thin margins, negative working capital dynamics: ODMs buy multi-hundred-thousand-dollar GPU trays, so AI servers inflate revenue while diluting margin percentages. All three Taiwanese Tier 1s passed NT$1 trillion (~$32B) revenue in 2025. Dell expects roughly $50B of AI server revenue in FY2027, up 103%, at single-digit operating margins. Margin pressure is worsening as hyperscalers shift to consignment models where the customer owns the GPUs and the ODM earns assembly fees only.",

  risks:
    "Margin compression is structural and accelerating (the consignment shift). Component allocation risk cuts both ways: shortage strands orders, glut strands inventory, and GPU inventory devalues fast when a new generation ships. Customer concentration on a few hyperscalers is extreme. Taiwan concentration mirrors the foundry layer's geopolitical exposure, though final assembly is diversifying to the US and Mexico.",

  currentDynamics:
    "Record momentum: Taiwanese ODM/EMS revenue surged through early 2026 on AI server demand, and Foxconn raised 2026 capex 30%. Dell's AI backlog hit $43B entering FY2027 with AI servers now dominating its systems business. The GB300-generation rack ramp is the current volume driver, with consignment-model adoption the key business-model story of 2026: hyperscalers increasingly retain GPU ownership and squeeze the integration fee.",

  howToTrack: [
    "Monthly revenue prints from Foxconn, Quanta, Wistron (Taiwanese firms disclose monthly, a fast AI demand signal)",
    "Dell and HPE quarterly AI server orders, shipments, and backlog",
    "DigiTimes coverage of ODM allocation and consignment-model shifts",
    "Nvidia rack platform launch cadence (each generation resets ODM share)",
  ],

  learnMore: [
    {
      label: "DigiTimes: Foxconn, Wistron, Quanta trillion-NT-dollar AI server revenue in 2026",
      url: "https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html",
    },
    {
      label: "NextPlatform: AI servers dominate Dell's systems business",
      url: "https://www.nextplatform.com/compute/2026/03/01/ai-servers-finally-dominate-dells-systems-business/4093058",
    },
  ],

  relationships: [
    { to: "nvidia", kind: "depends_on", note: "GPU allocation determines ODM share; rack designs set the integration spec" },
    { to: "aws", kind: "supplies" },
    { to: "microsoft", kind: "supplies" },
    { to: "meta", kind: "supplies" },
    { to: "coreweave", kind: "supplies", note: "Dell is a major neocloud supplier" },
  ],

  sources: [
    {
      label: "DigiTimes: Foxconn, Wistron, Quanta sustain trillion-dollar AI server revenue (Jan 2026)",
      url: "https://www.digitimes.com/news/a20260109PD249/revenue-ai-server-foxconn-wistron-quanta.html",
    },
    {
      label: "DigiTimes: AI servers squeeze ODM margins as consignment gains traction (May 2026)",
      url: "https://www.digitimes.com/news/a20260515PD225/ai-server-odm-revenue-foxconn-quanta.html",
    },
    {
      label: "Dell Q4 FY2026 earnings release (SEC 8-K): AI orders, shipments, backlog",
      url: "https://www.sec.gov/Archives/edgar/data/0001571996/000157199626000003/exhibit991earnings8kq4fy26.htm",
    },
  ],
  asOf: "2026-06-09",
};

import type { EcosystemNode } from "../../src/schema/node";

export const aiNetworking: EcosystemNode = {
  id: "ai-networking",
  name: "AI networking & interconnect",
  layer: 5,
  type: "segment",
  oneLiner:
    "The switches, optics, and fabrics that wire GPUs into clusters; the layer where Ethernet is taking the AI market back from Nvidia's InfiniBand.",

  function:
    "An AI cluster is only as good as its interconnect: training runs synchronize across tens of thousands of accelerators, so switch bandwidth, optics speed, and fabric design gate effective compute. The segment spans scale-up interconnect inside the rack (Nvidia's NVLink), scale-out fabrics between racks (InfiniBand vs Ethernet), the switch silicon underneath (Broadcom Tomahawk, Marvell), the systems vendors (Arista, Cisco), and the optical transceivers and DSPs moving to 1.6 terabit speeds.",

  serves: ["aws", "microsoft", "google-cloud", "meta"],
  suppliedBy: ["broadcom"],

  keyPlayers: [
    {
      name: "Nvidia (networking)",
      ticker: "NVDA",
      role: "NVLink scale-up, InfiniBand and Spectrum-X Ethernet scale-out",
      position: "Data center networking revenue grew 142% in FY2026; the incumbent fabric for Nvidia clusters",
    },
    {
      name: "Arista Networks",
      ticker: "ANET",
      role: "Ethernet switching systems for hyperscaler AI fabrics; Meta and Microsoft are anchor customers",
      position: "Raised 2026 AI networking revenue guidance to $3.25B",
    },
    {
      name: "Broadcom",
      ticker: "AVGO",
      role: "Tomahawk/Jericho switch silicon underneath most Ethernet AI fabrics",
    },
    {
      name: "Marvell",
      ticker: "MRVL",
      role: "1.6T optical DSPs, scale-out optics, custom interconnect",
      position: "Data center is 74% of revenue mix (FY2026)",
    },
  ],

  chokepointMoat:
    "The fight is architectural: Nvidia bundles NVLink and InfiniBand to keep the cluster proprietary end to end, while the Ultra Ethernet Consortium rallies everyone else around open standards that now match InfiniBand at scale. Ethernet is winning share, which redistributes value from Nvidia toward Broadcom silicon, Arista systems, and the optics chain. Optics is the quiet chokepoint: every speed doubling (800G to 1.6T) forces a fleet-wide transceiver refresh, and 1.6T-capable DSP and laser supply is concentrated in a few hands.",

  economics:
    "Networking is roughly a tenth of AI cluster capex but scales superlinearly with cluster size, since bigger clusters need more switching tiers. Arista carries software-like margins on systems; Broadcom's switch silicon is among the most profitable franchises in semis; optics is lower-margin and more commoditized but volume-explosive at speed transitions. Demand visibility tracks hyperscaler capex with a shorter lag than chips.",

  risks:
    "Architecture risk dominates: if Nvidia's rack-scale NVLink designs absorb more of the fabric, merchant networking loses share; if Ethernet keeps winning, Nvidia's networking line deflates. Optics pricing erodes quickly between transitions. Hyperscaler self-design of switches (as with chips) is a standing threat to systems vendors. The segment corrects hard when cluster buildout pauses.",

  currentDynamics:
    "Ethernet keeps gaining on InfiniBand through 2026; Arista raised its 2026 AI guidance to $3.25B and launched 100 Tbps switches with 1.6T ports, with linear pluggable optics cutting interconnect power roughly 60%, shipping from Q4 2026. The 800G-to-1.6T optics transition is the current volume wave. Marvell rides AWS Trainium and Microsoft Maia interconnect plus 1.6T DSPs. Nvidia counters with Spectrum-X Ethernet to keep fabric revenue even where InfiniBand loses.",

  howToTrack: [
    "Arista quarterly results and AI revenue guidance updates",
    "Broadcom AI networking revenue split (disclosed alongside XPU revenue)",
    "Ultra Ethernet Consortium spec and adoption milestones",
    "650 Group and Dell'Oro switch/optics market share data",
    "Optical transceiver pricing through the 1.6T transition (Coherent, Innolight results)",
  ],

  learnMore: [
    {
      label: "StockTitan: Arista's 1.6T AI networking portfolio with Meta and Microsoft ties",
      url: "https://www.stocktitan.net/news/ANET/arista-introduces-next-generation-1-6terabit-portfolio-for-ai-lo9sf3ahqmli.html",
    },
    { label: "Arista investor relations", url: "https://investors.arista.com/" },
  ],

  relationships: [
    { to: "broadcom", kind: "depends_on", note: "Tomahawk switch silicon underlies most merchant Ethernet fabrics" },
    { to: "nvidia", kind: "competes", note: "Open Ethernet vs Nvidia's bundled NVLink/InfiniBand stack" },
    { to: "microsoft", kind: "supplies", note: "Arista anchor customer" },
    { to: "meta", kind: "supplies", note: "Arista anchor customer" },
  ],

  sources: [
    {
      label: "HeyGoTrade: AI networking comparison, Arista 2026 guidance and Ethernet share gains",
      url: "https://www.heygotrade.com/en/blog/ai-networking-stocks-anet-csco-mrvl-comparison/",
    },
    {
      label: "Marvell Q1 FY2027 results (SEC 8-K, May 2026): data center 74% of mix, 1.6T DSPs",
      url: "https://www.sec.gov/Archives/edgar/data/0001835632/000183563226000014/q127_8kx522026ex-991.htm",
    },
    {
      label: "StockTitan: Arista 1.6T portfolio launch (100 Tbps, LPO optics)",
      url: "https://www.stocktitan.net/news/ANET/arista-introduces-next-generation-1-6terabit-portfolio-for-ai-lo9sf3ahqmli.html",
    },
    {
      label: "TheEnergyMag: Nvidia FY2026 networking growth 142%",
      url: "https://theenergymag.com/news/market-news/nvidia-reports-215-9-billion-in-fy-2026-revenue-as-data-center-networking-surges-142",
    },
  ],
  asOf: "2026-06-09",
};

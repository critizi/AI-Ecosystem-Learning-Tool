import type { EcosystemNode } from "../../src/schema/node";

export const nvidia: EcosystemNode = {
  id: "nvidia",
  name: "Nvidia",
  layer: 3,
  type: "company",
  oneLiner:
    "The dominant AI accelerator designer; sets the pace, pricing, and architecture of the entire AI compute buildout.",

  function:
    "Nvidia designs the GPUs and rack-scale systems that train and serve frontier models, plus the networking (NVLink, InfiniBand, Spectrum-X) that stitches them into clusters. It is fabless: TSMC fabricates and packages its chips, HBM comes from the memory makers, and ODMs assemble its systems. Its real product is the full stack: silicon, interconnect, and the CUDA software layer that the AI ecosystem is written against.",

  serves: ["aws", "microsoft", "google-cloud", "meta", "coreweave"],
  suppliedBy: ["tsmc", "hbm-memory"],

  keyPlayers: [
    {
      name: "Nvidia",
      ticker: "NVDA",
      role: "Merchant AI accelerator leader; Blackwell shipping, Vera Rubin ramping",
      position: "FY2026 revenue $215.9B; data center revenue $75.2B in the April 2026 quarter alone",
    },
    {
      name: "AMD",
      ticker: "AMD",
      role: "Primary merchant GPU challenger with the MI400 series",
    },
    {
      name: "Broadcom",
      ticker: "AVGO",
      role: "The custom-silicon alternative: co-designs hyperscaler ASICs that displace merchant GPUs",
    },
  ],

  chokepointMoat:
    "CUDA is the deepest moat in the chain: two decades of libraries, tooling, and developer habit make Nvidia the default target for every AI framework. The system-level lock-in now matters as much: NVLink rack architectures and InfiniBand/Spectrum-X networking make clusters Nvidia-shaped end to end. Upstream, Nvidia locks scarce supply, holding an estimated 60% of TSMC's 2026 CoWoS allocation and the largest share of HBM4 output. Customers fund competitors precisely because this position is so strong.",

  economics:
    "FY2026 (ended January 2026) revenue was $215.9B, up 73% YoY in the final quarter, with data center networking growing 142%. Q1 FY2027 (April 2026) data center revenue hit $75.2B, up 92% YoY. Management disclosed $500B of visibility into Blackwell plus Rubin revenue from the start of 2025 through the end of 2026, and supply commitments nearly doubled to $95.2B. Fabless economics at this scale produce extraordinary margins and cash flow; the constraint is supply, not demand.",

  risks:
    "Customer concentration and customer competition at once: the hyperscalers buying most of the volume are also building custom ASICs with Broadcom to reduce dependence. A pause in AI capex is the systemic risk; Nvidia's backlog converts to revenue only if data centers keep getting financed and powered. China export controls cap a large addressable market. The $500B visibility number assumes the 2026 buildout completes on schedule.",

  currentDynamics:
    "The April 2026 quarter (reported May 20, 2026) set another data center record at $75.2B on the Blackwell 300 ramp, though the stock slid on the print as expectations ran ahead of results. The Vera Rubin platform, introduced during FY2026, targets up to 10x lower token costs than Blackwell and is the 2026 to 2027 transition product. Blackwell systems are now deployed across all major cloud providers.",

  howToTrack: [
    "Quarterly earnings and CFO commentary (data center revenue, supply commitments, visibility disclosures)",
    "GTC keynotes for the architecture roadmap (Rubin, Rubin Ultra cadence)",
    "TSMC CoWoS capacity and HBM supply reporting as the physical constraint on Nvidia revenue",
    "Hyperscaler capex guidance as the demand-side check",
  ],

  learnMore: [
    { label: "Nvidia investor relations", url: "https://investor.nvidia.com/" },
    {
      label: "Nvidia Q1 FY2027 CFO commentary (SEC 8-K, May 2026)",
      url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000051/q1fy27cfocommentary.htm",
    },
  ],

  relationships: [
    { to: "tsmc", kind: "depends_on", note: "Sole fab and packaging source; ~60% of 2026 CoWoS allocation (estimate)" },
    { to: "hbm-memory", kind: "depends_on", note: "Largest HBM4 buyer; allocation split across all three makers" },
    { to: "amd", kind: "competes" },
    { to: "broadcom", kind: "competes", note: "Merchant GPU vs custom ASIC is the central rivalry of the layer" },
    { to: "aws", kind: "supplies" },
    { to: "microsoft", kind: "supplies" },
    { to: "google-cloud", kind: "supplies" },
    { to: "coreweave", kind: "supplies", note: "Also an investor in the neocloud" },
  ],

  sources: [
    {
      label: "Nvidia Q4 FY2026 results (SEC 8-K, Feb 2026)",
      url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000019/q4fy26pr.htm",
    },
    {
      label: "Nvidia Q1 FY2027 CFO commentary (SEC, May 2026)",
      url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000051/q1fy27cfocommentary.htm",
    },
    {
      label: "CNBC: Nvidia earnings takeaways, data center nearly doubles (May 2026)",
      url: "https://www.cnbc.com/2026/05/20/nvidia-nvda-earnings-report-q1-2027.html",
    },
    {
      label: "TheEnergyMag: Nvidia FY2026 revenue $215.9B, networking up 142%",
      url: "https://theenergymag.com/news/market-news/nvidia-reports-215-9-billion-in-fy-2026-revenue-as-data-center-networking-surges-142",
    },
  ],
  asOf: "2026-06-09",
};

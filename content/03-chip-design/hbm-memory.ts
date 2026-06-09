import type { EcosystemNode } from "../../src/schema/node";

export const hbmMemory: EcosystemNode = {
  id: "hbm-memory",
  name: "HBM & memory",
  layer: 3,
  type: "segment",
  oneLiner:
    "High-bandwidth memory stacks feed every AI accelerator; three makers split a supply-constrained market that gates GPU output.",

  function:
    "HBM stacks DRAM dies vertically with through-silicon vias and bonds them next to the compute die in the accelerator package. Every Nvidia, AMD, and custom accelerator ships with HBM, and memory bandwidth, not compute, is often the binding constraint on inference. Three firms make it: SK hynix, Samsung, and Micron. The segment also spans conventional DRAM and NAND, whose cycles fund or starve HBM investment.",

  serves: ["nvidia", "amd", "broadcom"],
  suppliedBy: ["silicon-wafers", "wafer-fab-equipment"],

  keyPlayers: [
    {
      name: "SK hynix",
      ticker: "000660.KS",
      role: "HBM leader since the HBM3 generation; Nvidia's primary supplier",
      position: "Roughly 62% HBM share; mid-50% of Nvidia's HBM4 allocation (2026, approximate)",
    },
    {
      name: "Samsung Electronics",
      ticker: "005930.KS",
      role: "Recovering challenger; first to mass-ship HBM4 in early 2026",
      position: "Roughly 17-25% HBM share depending on quarter; mid-20% of Nvidia HBM4 allocation (approximate)",
    },
    {
      name: "Micron",
      ticker: "MU",
      role: "US producer; overtook Samsung in HBM share during 2025",
      position: "Roughly 20% HBM share and ~20% of Nvidia HBM4 allocation (2026, approximate)",
    },
  ],

  chokepointMoat:
    "HBM is supply-gated: yield on stacked die is hard-won, capacity conversions from DRAM take quarters, and qualification with each accelerator generation is a design-in, not a spot purchase. SK hynix converted early HBM investment into a durable lead and the largest slice of Nvidia's HBM4 allocation. The chokepoint cuts both ways: accelerator output is capped by HBM supply, which is why Nvidia allocates across all three makers rather than concentrating.",

  economics:
    "HBM sells at multiples of conventional DRAM price per bit and carries margins commodity memory never reaches, but it consumes roughly three times the wafer capacity per bit, tightening the rest of the DRAM market. The 2026 capex cycle at all three makers is HBM-led. Memory remains the most cyclical segment in semis; HBM contracts (annual, pre-negotiated) damp but do not remove the cycle.",

  risks:
    "Oversupply risk returns if all three makers' 2026 capacity lands as AI demand decelerates; memory has destroyed capital this way in every prior cycle. Technology transitions are competitive resets: HBM4 re-opens share fights, as Samsung's early-2026 first-to-ship move shows. Customer concentration on Nvidia's allocation decisions is extreme. China's CXMT entering commodity DRAM pressures the funding side of the business.",

  currentDynamics:
    "HBM3E still dominates 2026 shipments while HBM4 ramps through the year. Samsung shipped HBM4 first, right after Lunar New Year 2026, targeting an initial mid-20% share and using the transition to claw back position lost in HBM3E. Nvidia's HBM4 allocation splits roughly mid-50% SK hynix, mid-20% Samsung, ~20% Micron (TrendForce and trade press, early 2026, approximate). Samsung and SK hynix are both scaling total memory capacity in 2026 specifically for AI demand.",

  howToTrack: [
    "SK hynix, Samsung, Micron quarterly results and HBM commentary (Micron reports off-cycle, a useful early signal)",
    "TrendForce quarterly HBM industry analysis (share and pricing)",
    "Nvidia and AMD product specs for HBM content per accelerator (bits per package drives the market)",
    "DRAM spot and contract pricing as the cycle barometer",
  ],

  learnMore: [
    { label: "TrendForce HBM research", url: "https://www.trendforce.com/research/download/RP260204DA3" },
    {
      label: "Presenc: HBM market share and the 2026 HBM4 battle",
      url: "https://presenc.ai/research/hbm-market-share-samsung-skhynix-micron-2026",
    },
  ],

  relationships: [
    { to: "nvidia", kind: "supplies", note: "All three makers ship into Nvidia's HBM4 allocation" },
    { to: "amd", kind: "supplies", note: "Helios racks carry 31TB of HBM4 each" },
    { to: "broadcom", kind: "supplies", note: "Custom XPUs consume HBM like merchant GPUs" },
    { to: "tsmc", kind: "partners", note: "HBM stacks are bonded to compute dies in CoWoS packaging" },
  ],

  sources: [
    {
      label: "Presenc/Astute: HBM market share 2026, SK hynix 62%, Micron overtakes Samsung",
      url: "https://www.astutegroup.com/news/general/sk-hynix-holds-62-of-hbm-micron-overtakes-samsung-2026-battle-pivots-to-hbm4/",
    },
    {
      label: "TrendForce: Samsung HBM4 first to ship after Lunar New Year 2026",
      url: "https://www.trendforce.com/news/2026/02/09/news-samsung-hbm4-reportedly-to-ship-first-after-lunar-new-year-initial-share-projected-at-mid-20/",
    },
    {
      label: "DCD: Samsung and SK hynix scale 2026 memory capacity for AI demand",
      url: "https://www.datacenterdynamics.com/en/news/samsung-and-sk-hynix-to-scale-up-memory-production-capacity-in-2026-to-meet-ai-demand/",
    },
  ],
  asOf: "2026-06-09",
};

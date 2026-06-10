import type { EcosystemNode } from "../../src/schema/node";

export const googleCloud: EcosystemNode = {
  id: "google-cloud",
  name: "Google Cloud",
  layer: 9,
  type: "company",
  oneLiner:
    "The fastest-growing major cloud, with a $462B backlog and the only fully home-grown alternative compute stack: the TPU.",

  function:
    "Google Cloud rents compute and AI services built on infrastructure Google designed end to end: TPUs co-developed with Broadcom, its own data centers, networking, and the Gemini model family from DeepMind. It is simultaneously a merchant cloud (selling TPU and GPU capacity to customers including Anthropic), the compute arm of Google's own AI ambitions, and the proof that custom silicon can run frontier workloads at scale.",

  serves: ["anthropic", "google-deepmind", "applications"],
  suppliedBy: ["broadcom", "nvidia", "systems-odms", "data-centers"],

  keyPlayers: [
    {
      name: "Google Cloud (Alphabet)",
      ticker: "GOOGL",
      role: "Cloud platform; TPU custom silicon; Gemini distribution",
      position: "Q4 2025 revenue $17.7B (+48% YoY), fastest of the big three; backlog $462B at Q1 2026",
    },
    {
      name: "Broadcom",
      ticker: "AVGO",
      role: "TPU co-design and manufacturing partner",
    },
  ],

  chokepointMoat:
    "The TPU is the moat: seven-plus generations of internally designed accelerators give Google structurally lower AI compute costs than rivals paying Nvidia margins. Ironwood (TPU v7) is generally available and the eighth-generation training chip scales to 9,600-chip superpods with 2 petabytes of shared HBM and a claimed 2.7x performance-per-dollar over Ironwood. The Anthropic deal (up to 1M TPUs, multi-gigawatt expansion with Broadcom from 2027) validated TPUs for external frontier training, the strongest possible reference sale.",

  economics:
    "The backlog is the headline: $462B at Q1 2026, up from $240B one quarter earlier, with just over half expected to convert to revenue within 24 months. Alphabet guided 2026 capex to $180B to $190B and said 2027 rises significantly from there. Cloud revenue grew 48% YoY in Q4 2025. TPU economics flow through twice: lower cost serving Google's own AI products, plus merchant TPU revenue at margins Nvidia-based capacity cannot match.",

  risks:
    "Backlog conversion is the number to audit: $462B of contracts is only as good as customers' ability to consume and pay, and a large slice is concentrated in a few AI labs. Alphabet's capex escalation carries the same demand-pause risk as peers. TPU external adoption beyond Anthropic remains narrow; most customers still demand Nvidia. Antitrust remedies remain a background overhang for Alphabet broadly.",

  currentDynamics:
    "The Q1 2026 backlog jump of over $220B in a single quarter reflects mega-deals signed with AI labs, Anthropic's multi-gigawatt TPU expansion among them. Ironwood is ramping to general availability while the eighth-generation training chip is announced. Capex guidance of $180B to $190B for 2026 with a significant 2027 increase signals Alphabet sees the buildout extending, not peaking.",

  howToTrack: [
    "Alphabet quarterly earnings: Cloud revenue, backlog disclosure, capex guidance",
    "Google Cloud Next announcements (TPU generations, AI Hypercomputer)",
    "Anthropic TPU expansion milestones",
    "Backlog-to-revenue conversion rate across quarters",
  ],

  learnMore: [
    { label: "Alphabet investor relations", url: "https://abc.xyz/investor/" },
    {
      label: "TIKR: Google Cloud crosses $462B backlog",
      url: "https://www.tikr.com/blog/google-cloud-just-crossed-462-billion-in-backlog-heres-what-it-means-for-googl",
    },
  ],

  relationships: [
    { to: "anthropic", kind: "partners", note: "Up to 1M TPUv7 chips plus multi-GW expansion from 2027" },
    { to: "anthropic", kind: "funds", note: "Multi-billion equity investor; reported ~$40B total commitment around the TPU deal" },
    { to: "broadcom", kind: "depends_on", note: "TPU co-design and manufacture" },
    { to: "google-deepmind", kind: "partners", note: "Compute arm for Gemini training" },
    { to: "aws", kind: "competes" },
    { to: "microsoft", kind: "competes" },
  ],

  sources: [
    {
      label: "TIKR: Google Cloud $462B backlog at Q1 2026, conversion expectations",
      url: "https://www.tikr.com/blog/google-cloud-just-crossed-462-billion-in-backlog-heres-what-it-means-for-googl",
    },
    {
      label: "NextPlatform: Google Cloud Q4 2025, revenue +48%, TPU 8t specs",
      url: "https://www.nextplatform.com/cloud/2026/02/05/with-genai-turbochargers-google-is-shifting-its-cloud-into-a-higher-gear/4092191",
    },
    {
      label: "DCD: Alphabet 2026 capex $180-190B, significant 2027 increase",
      url: "https://www.datacenterdynamics.com/en/news/google-raises-2025-capex-estimate-again-to-91-93bn-significant-increase-in-data-center-spend-for-2026/",
    },
    {
      label: "Anthropic: Google and Broadcom multi-gigawatt TPU partnership",
      url: "https://www.anthropic.com/news/google-broadcom-partnership-compute",
    },
  ],
  asOf: "2026-06-09",
};

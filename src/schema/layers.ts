export interface LayerInfo {
  layer: number;
  name: string;
  summary: string;
}

export const LAYERS: LayerInfo[] = [
  { layer: 1, name: "Materials & inputs", summary: "Wafers, photoresist, specialty chemicals, rare earths." },
  { layer: 2, name: "Semiconductor capital equipment", summary: "Litho, etch, deposition, metrology — the machines that make chips." },
  { layer: 3, name: "Chip design (fabless) & memory", summary: "Accelerators, CPUs, networking silicon, IP licensing, HBM/DRAM." },
  { layer: 4, name: "Foundry & advanced packaging", summary: "Fabrication and the packaging bottleneck." },
  { layer: 5, name: "Networking & interconnect", summary: "Moving data within and between data centers." },
  { layer: 6, name: "Systems & ODMs", summary: "Server and rack builders." },
  { layer: 7, name: "Data centers (physical)", summary: "Hyperscale self-build, colocation, build-to-suit." },
  { layer: 8, name: "Power, cooling & utilities", summary: "Generation, grid, interconnection, cooling." },
  { layer: 9, name: "Cloud / compute providers", summary: "Hyperscalers and GPU neoclouds." },
  { layer: 10, name: "Foundation model labs", summary: "Training and inference." },
  { layer: 11, name: "Model infrastructure & tooling", summary: "Orchestration, inference, eval, data." },
  { layer: 12, name: "Applications", summary: "Copilots, agents, AI-native vertical software." },
  { layer: 13, name: "Capital & end demand", summary: "The capex cycle and financing dynamics tying it together." },
];

export function layerInfo(layer: number): LayerInfo {
  const info = LAYERS.find((l) => l.layer === layer);
  if (!info) throw new Error(`Unknown layer: ${layer}`);
  return info;
}

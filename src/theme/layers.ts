/**
 * Layer identity as a temperature ramp.
 *
 * Layers 1..13 run cold to warm: indigo at raw materials, amber at capital
 * markets. The ramp encodes position in the chain rather than just labelling
 * it -- the bottom is physical and cold, the top is financial and hot -- so a
 * reader can tell where they are from colour alone, in the sidebar, the
 * overview, a detail header, or a graph band.
 *
 * `fill` is mid-luminance and carries dark text; `text` is the lightened
 * variant that stays legible on the near-black ground.
 */
export interface LayerPalette {
  /** Badge and rail background. Pair with `--color-sunken` text. */
  fill: string;
  /** Lightened variant, legible as text on the dark ground. */
  text: string;
}

const RAMP: LayerPalette[] = [
  { fill: "#5b63b0", text: "#9aa0d8" }, // 1  materials
  { fill: "#506ab3", text: "#92a6da" }, // 2  equipment
  { fill: "#4574ae", text: "#86b0d4" }, // 3  chip design
  { fill: "#3d80a6", text: "#7dbacd" }, // 4  foundry
  { fill: "#38899b", text: "#79c2c1" }, // 5  networking
  { fill: "#38928c", text: "#79c9b5" }, // 6  systems
  { fill: "#3f9a7b", text: "#7fcfa8" }, // 7  data centers
  { fill: "#4da169", text: "#8bd39a" }, // 8  power
  { fill: "#63a557", text: "#9dd58d" }, // 9  cloud
  { fill: "#7da84e", text: "#b2d785" }, // 10 model labs
  { fill: "#9aa848", text: "#c8d67f" }, // 11 tooling
  { fill: "#b8a244", text: "#dcd07c" }, // 12 applications
  { fill: "#cf9440", text: "#e8c17a" }, // 13 capital
];

const FALLBACK: LayerPalette = { fill: "#2c3b49", text: "#9dacba" };

export function layerColor(layer: number): LayerPalette {
  return RAMP[layer - 1] ?? FALLBACK;
}

/**
 * Relationship edge kinds. Held apart from the layer ramp so an edge is never
 * mistaken for a layer, and semantic where it can be: green supplies, rust
 * competes, amber funds.
 *
 * `serves` is the graph's name for the supply direction; `supplies` is the
 * node-detail badge's name for the same relationship. Both map to one colour.
 */
export const EDGE_COLORS = {
  serves: "#4fb477",
  supplies: "#4fb477",
  competes: "#c4553d",
  funds: "#d9a441",
  depends_on: "#8b7fd4",
  partners: "#46a8c0",
} as const;

export type EdgeKind = keyof typeof EDGE_COLORS;

export function edgeColor(kind: string): string {
  return EDGE_COLORS[kind as EdgeKind] ?? "#6a7c8d";
}

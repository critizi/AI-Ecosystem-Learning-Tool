import type { EcosystemNode } from "../src/schema/node";
import { siliconWafers } from "./01-materials/silicon-wafers";
import { photoresistChemicals } from "./01-materials/photoresist-chemicals";
import { asml } from "./02-equipment/asml";
import { waferFabEquipment } from "./02-equipment/wafer-fab-equipment";
import { tsmc } from "./04-foundry-packaging/tsmc";
import { constellationEnergy } from "./08-power-cooling/constellation-energy";
import { anthropic } from "./10-model-labs/anthropic";

export const allNodes: EcosystemNode[] = [
  siliconWafers,
  photoresistChemicals,
  asml,
  waferFabEquipment,
  tsmc,
  constellationEnergy,
  anthropic,
];

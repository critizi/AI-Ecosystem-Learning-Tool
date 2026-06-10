import type { EcosystemNode } from "../src/schema/node";
import { siliconWafers } from "./01-materials/silicon-wafers";
import { photoresistChemicals } from "./01-materials/photoresist-chemicals";
import { asml } from "./02-equipment/asml";
import { waferFabEquipment } from "./02-equipment/wafer-fab-equipment";
import { nvidia } from "./03-chip-design/nvidia";
import { amd } from "./03-chip-design/amd";
import { broadcom } from "./03-chip-design/broadcom";
import { hbmMemory } from "./03-chip-design/hbm-memory";
import { tsmc } from "./04-foundry-packaging/tsmc";
import { samsungFoundry } from "./04-foundry-packaging/samsung-foundry";
import { intelFoundry } from "./04-foundry-packaging/intel-foundry";
import { advancedPackagingOsat } from "./04-foundry-packaging/advanced-packaging-osat";
import { aiNetworking } from "./05-networking/ai-networking";
import { systemsOdms } from "./06-systems-odms/systems-odms";
import { dataCenters } from "./07-data-centers/data-centers";
import { constellationEnergy } from "./08-power-cooling/constellation-energy";
import { vistra } from "./08-power-cooling/vistra";
import { talenEnergy } from "./08-power-cooling/talen-energy";
import { aws } from "./09-cloud/aws";
import { microsoft } from "./09-cloud/microsoft";
import { googleCloud } from "./09-cloud/google-cloud";
import { coreweave } from "./09-cloud/coreweave";
import { anthropic } from "./10-model-labs/anthropic";
import { openai } from "./10-model-labs/openai";
import { googleDeepmind } from "./10-model-labs/google-deepmind";
import { meta } from "./10-model-labs/meta";
import { modelTooling } from "./11-model-tooling/model-tooling";
import { applications } from "./12-applications/applications";
import { capitalEndDemand } from "./13-capital/capital-end-demand";

export const allNodes: EcosystemNode[] = [
  siliconWafers,
  photoresistChemicals,
  asml,
  waferFabEquipment,
  nvidia,
  amd,
  broadcom,
  hbmMemory,
  tsmc,
  samsungFoundry,
  intelFoundry,
  advancedPackagingOsat,
  aiNetworking,
  systemsOdms,
  dataCenters,
  constellationEnergy,
  vistra,
  talenEnergy,
  aws,
  microsoft,
  googleCloud,
  coreweave,
  anthropic,
  openai,
  googleDeepmind,
  meta,
  modelTooling,
  applications,
  capitalEndDemand,
];

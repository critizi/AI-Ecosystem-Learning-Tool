import { allNodes } from "../../content";
import type { EcosystemNode } from "../schema/node";

export const nodes: EcosystemNode[] = [...allNodes].sort(
  (a, b) => b.layer - a.layer || a.name.localeCompare(b.name),
);

export const nodeById = new Map(nodes.map((n) => [n.id, n]));

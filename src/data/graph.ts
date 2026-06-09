import { nodes, nodeById } from "./nodes";
import type { EcosystemNode } from "../schema/node";

export interface GraphNode {
  id: string;
  label: string;
  authored: boolean;
  nodeType?: EcosystemNode["type"];
  layer: number;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  kind: "serves" | "competes" | "funds" | "depends_on" | "partners";
}

export function buildGraphNodes(): GraphNode[] {
  // Map of id -> inferred layers from all references
  const inferredLayers = new Map<string, number[]>();

  // Process all authored nodes
  for (const node of nodes) {
    // serves: X.serves containing T → inferred T as X.layer + 1
    for (const servesId of node.serves) {
      if (!nodeById.has(servesId)) {
        if (!inferredLayers.has(servesId)) {
          inferredLayers.set(servesId, []);
        }
        inferredLayers.get(servesId)!.push(node.layer + 1);
      }
    }

    // suppliedBy: X.suppliedBy containing S → inferred S as X.layer - 1
    for (const supplierId of node.suppliedBy) {
      if (!nodeById.has(supplierId)) {
        if (!inferredLayers.has(supplierId)) {
          inferredLayers.set(supplierId, []);
        }
        inferredLayers.get(supplierId)!.push(node.layer - 1);
      }
    }

    // relationships
    for (const rel of node.relationships) {
      if (!nodeById.has(rel.to)) {
        if (!inferredLayers.has(rel.to)) {
          inferredLayers.set(rel.to, []);
        }
        let inferredLayer: number;
        if (rel.kind === "supplies") {
          inferredLayer = node.layer + 1;
        } else if (rel.kind === "depends_on") {
          inferredLayer = node.layer - 1;
        } else {
          // competes, partners, funds → same layer
          inferredLayer = node.layer;
        }
        inferredLayers.get(rel.to)!.push(inferredLayer);
      }
    }
  }

  // Build result: authored nodes first
  const result: GraphNode[] = [];

  // Add all authored nodes
  for (const node of nodes) {
    result.push({
      id: node.id,
      label: node.name,
      authored: true,
      nodeType: node.type,
      layer: node.layer,
    });
  }

  // Add ghost nodes with averaged/rounded/clamped layers
  for (const [id, layers] of inferredLayers) {
    const avgLayer = layers.reduce((sum, l) => sum + l, 0) / layers.length;
    const rounded = Math.round(avgLayer);
    const clamped = Math.max(1, Math.min(13, rounded));

    result.push({
      id,
      label: id,
      authored: false,
      layer: clamped,
    });
  }

  return result;
}

export function buildGraphEdges(): GraphEdge[] {
  const edgeSet = new Set<string>();
  const edges: GraphEdge[] = [];

  for (const node of nodes) {
    // X.serves containing T → edge X→T kind serves
    for (const targetId of node.serves) {
      const key = `${node.id}|${targetId}|serves`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push({
          id: key,
          source: node.id,
          target: targetId,
          kind: "serves",
        });
      }
    }

    // X.suppliedBy containing S → edge S→X kind serves
    for (const supplierId of node.suppliedBy) {
      const key = `${supplierId}|${node.id}|serves`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push({
          id: key,
          source: supplierId,
          target: node.id,
          kind: "serves",
        });
      }
    }

    // X.relationships
    for (const rel of node.relationships) {
      let kind: GraphEdge["kind"];
      const source = node.id;
      const target = rel.to;

      // supplies → X→to as kind serves
      if (rel.kind === "supplies") {
        kind = "serves";
      } else {
        // other kinds stay as is
        kind = rel.kind;
      }

      const key = `${source}|${target}|${kind}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push({
          id: key,
          source,
          target,
          kind,
        });
      }
    }
  }

  return edges;
}

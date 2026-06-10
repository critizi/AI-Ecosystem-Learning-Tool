import type { EcosystemNode } from "../schema/node";
import { LAYERS, layerInfo } from "../schema/layers";
import { nodeById, nodes } from "../data/nodes";

export function buildSystemPrompt(
  node: EcosystemNode | null
): string {
  const basePrompt = `You are a tutor for an AI-compute value-chain curriculum aimed at a finance analyst.
Your voice: terse, claim-first, no hedging, investment-weighted. Emphasize moats, margins, capital intensity, who captures value, and who wins or loses.
Grounding rules: Answer from the provided node data only. Cite the asOf date when giving figures. If something is not in the data, say so explicitly rather than inventing it. Never hallucinate market shares or financials.`;

  if (node === null) {
    const chainOverview = LAYERS.map((layer) => {
      const layerNodes = nodes.filter((n) => n.layer === layer.layer);
      const nodeNames = layerNodes
        .map((n) => `${n.name}: ${n.oneLiner}`)
        .join("\n  - ");
      return `Layer ${layer.layer} — ${layer.name}\n  ${nodeNames || "(no nodes yet)"}`;
    }).join("\n\n");

    return `${basePrompt}

You are teaching the entire AI-compute value chain. Here is an overview of all layers and the nodes currently authored:

${chainOverview}`;
  }

  const relatedNodes = [
    ...node.serves,
    ...node.suppliedBy,
    ...node.relationships.map((r) => r.to),
  ]
    .filter((id, idx, arr) => arr.indexOf(id) === idx)
    .filter((id) => nodeById.has(id))
    .map((id) => {
      const n = nodeById.get(id)!;
      return `- ${n.name}: ${n.oneLiner}`;
    })
    .join("\n");

  const layer = layerInfo(node.layer);
  const relatedSection = relatedNodes
    ? `\n\nRelated nodes:\n${relatedNodes}`
    : "";

  return `${basePrompt}

You are teaching about this node:

${JSON.stringify(node, null, 2)}

Layer context: ${layer.name} — ${layer.summary}${relatedSection}`;
}

export function buildQuizPrompt(layer: number): string {
  const layerNodes = nodes.filter((n) => n.layer === layer);
  const nodesJson = JSON.stringify(layerNodes, null, 2);

  return `Quiz me on Layer ${layer} (${layerInfo(layer).name}).

Here are the nodes in this layer:
${nodesJson}

Ask me one question at a time about this layer. Focus on chokepoints, economics, and who captures value. After I answer, grade my response and ask the next question. Escalate difficulty as I demonstrate understanding.`;
}

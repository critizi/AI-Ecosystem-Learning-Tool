import { useMemo, useState, type MouseEvent } from "react";
import {
  Handle,
  Position,
  MarkerType,
  Background,
  type NodeProps,
  type Node,
  type Edge,
  ReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { buildGraphNodes, buildGraphEdges } from "../data/graph";
import { nodeById } from "../data/nodes";
import { layerColor, edgeColor } from "../theme/layers";

interface RelationGraphProps {
  onSelect: (id: string) => void;
}

type GraphNodeData = { label: string; id: string };

function AuthoredNode({ data }: NodeProps<Node<GraphNodeData & Record<string, unknown>>>) {
  const node = nodeById.get(data.id);
  const palette = node ? layerColor(node.layer) : undefined;
  const ticker = node?.keyPlayers.find((p) => p.name === node.name)?.ticker;

  return (
    <div
      className="rounded bg-raised border border-rule border-t-2 px-3 py-2 text-left min-w-fit"
      style={palette ? { borderTopColor: palette.fill } : undefined}
    >
      <Handle type="source" position={Position.Top} style={{ opacity: 0 }} />
      <div className="flex items-baseline gap-2">
        <span className="text-[13px] font-semibold text-ink tracking-tight">{data.label}</span>
        {ticker && (
          <span className="font-mono text-[10px] font-bold text-accent tabular-nums">
            {ticker}
          </span>
        )}
      </div>
      {node && (
        <div className="label text-[9px] mt-1" style={{ color: palette?.text }}>
          L{node.layer} &middot; {node.type}
        </div>
      )}
      <Handle type="target" position={Position.Bottom} style={{ opacity: 0 }} />
    </div>
  );
}

function GhostNode({ data }: NodeProps<Node<GraphNodeData & Record<string, unknown>>>) {
  return (
    <div className="rounded border border-dashed border-rule-strong px-3 py-2 text-left min-w-fit">
      <Handle type="source" position={Position.Top} style={{ opacity: 0 }} />
      <div className="text-[12px] italic text-ink-3">{data.label}</div>
      <div className="label text-[8.5px] text-ink-3 mt-0.5 opacity-70">not yet authored</div>
      <Handle type="target" position={Position.Bottom} style={{ opacity: 0 }} />
    </div>
  );
}

const nodeTypes = {
  authored: AuthoredNode,
  ghost: GhostNode,
};

const BAND_HEIGHT = 170;
const NODE_SPACING = 230;

const EDGE_KINDS: { kind: string; label: string; dashed: boolean }[] = [
  { kind: "serves", label: "serves", dashed: false },
  { kind: "competes", label: "competes", dashed: true },
  { kind: "depends_on", label: "depends on", dashed: true },
  { kind: "partners", label: "partners", dashed: true },
  { kind: "funds", label: "funds", dashed: true },
];

type RFNode = Node & { type: string };
type RFEdge = Edge & {
  style?: { stroke: string; strokeDasharray: string; strokeWidth: number };
  markerEnd?: { type: MarkerType; color: string };
};

export default function RelationGraph({ onSelect }: RelationGraphProps) {
  const { graphNodes, graphEdges } = useMemo((): { graphNodes: RFNode[]; graphEdges: RFEdge[] } => {
    const builtNodes = buildGraphNodes();
    const builtEdges = buildGraphEdges();

    // Group nodes by layer for horizontal layout
    const nodesByLayer = new Map<number, typeof builtNodes>();
    for (const node of builtNodes) {
      if (!nodesByLayer.has(node.layer)) {
        nodesByLayer.set(node.layer, []);
      }
      nodesByLayer.get(node.layer)!.push(node);
    }

    // Sort within each layer: authored first, then by label
    for (const layer of nodesByLayer.values()) {
      layer.sort((a, b) => {
        if (a.authored !== b.authored) return b.authored ? -1 : 1;
        return a.label.localeCompare(b.label);
      });
    }

    // Convert to React Flow nodes with positions
    const rfNodes: RFNode[] = builtNodes.map((node) => {
      const layer = node.layer;
      const layerNodes = nodesByLayer.get(layer) || [];
      const indexInLayer = layerNodes.findIndex((n) => n.id === node.id);

      const y = (13 - layer) * BAND_HEIGHT;
      const x = 260 + indexInLayer * NODE_SPACING;

      return {
        id: node.id,
        data: { label: node.label, id: node.id },
        position: { x, y },
        type: node.authored ? "authored" : "ghost",
      };
    });

    const rfEdges: RFEdge[] = builtEdges.map((edge) => {
      const strokeColor = edgeColor(edge.kind);
      const solid = edge.kind === "serves";
      const arrowed = edge.kind !== "competes" && edge.kind !== "partners";

      const rfEdge: RFEdge = {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        style: {
          stroke: strokeColor,
          strokeDasharray: solid ? "0" : "5,5",
          strokeWidth: 1.5,
        },
      };

      if (arrowed) {
        rfEdge.markerEnd = { type: MarkerType.ArrowClosed, color: strokeColor };
      }

      return rfEdge;
    });

    return { graphNodes: rfNodes, graphEdges: rfEdges };
  }, []);

  // Open on desktop, collapsed on phones where it would cover the graph.
  const [legendOpen, setLegendOpen] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches,
  );

  const handleNodeClick = (_event: MouseEvent, node: RFNode) => {
    if (node.type === "authored") {
      onSelect(node.id);
    }
  };

  return (
    <div className="w-full h-full relative bg-ground">
      <ReactFlow
        nodes={graphNodes}
        edges={graphEdges}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        nodesDraggable={false}
        nodesConnectable={false}
        minZoom={0.08}
        fitView
      >
        <Background color="#1f2b36" gap={22} />

        {/* Legend. Collapsed by default on phones, where it would cover the graph. */}
        <details
          className="absolute bottom-3 right-3 z-10 rounded border border-rule bg-inset/95 backdrop-blur-sm"
          open={legendOpen}
          onToggle={(e) => setLegendOpen(e.currentTarget.open)}
        >
          <summary className="label text-[10px] text-ink-2 px-3 py-2 cursor-pointer select-none list-none">
            Edge kinds
          </summary>
          <div className="px-3 pb-2.5 pt-0.5 flex flex-col gap-1.5">
            {EDGE_KINDS.map(({ kind, label, dashed }) => (
              <div key={kind} className="flex items-center gap-2">
                <span
                  className="w-7 shrink-0"
                  style={{
                    borderBottom: `2px ${dashed ? "dashed" : "solid"} ${edgeColor(kind)}`,
                  }}
                />
                <span className="font-mono text-[11px] text-ink-3">{label}</span>
              </div>
            ))}
          </div>
        </details>
      </ReactFlow>
    </div>
  );
}

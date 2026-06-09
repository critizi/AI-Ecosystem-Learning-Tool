import { useMemo, type MouseEvent } from "react";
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

interface RelationGraphProps {
  onSelect: (id: string) => void;
}

type GraphNodeData = { label: string; id: string };

// Custom node types
function AuthoredNode({ data }: NodeProps<Node<GraphNodeData & Record<string, unknown>>>) {
  const node = nodeById.get(data.id);
  return (
    <div className="px-4 py-3 rounded bg-gray-800 border border-gray-600 text-left min-w-fit">
      <Handle type="source" position={Position.Top} style={{ opacity: 0 }} />
      <div className="text-sm font-medium text-gray-100">{data.label}</div>
      {node && (
        <div className="text-xs text-gray-400 mt-1">{node.type}</div>
      )}
      <Handle type="target" position={Position.Bottom} style={{ opacity: 0 }} />
    </div>
  );
}

function GhostNode({ data }: NodeProps<Node<GraphNodeData & Record<string, unknown>>>) {
  return (
    <div className="px-3 py-2 rounded border border-dashed border-gray-600 text-left min-w-fit">
      <Handle type="source" position={Position.Top} style={{ opacity: 0 }} />
      <div className="text-xs font-medium text-gray-500">{data.label}</div>
      <div className="text-xs text-gray-700 italic">not yet authored</div>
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

type RFNode = Node & { type: string };
type RFEdge = Edge & {
  style?: { stroke: string; strokeDasharray: string };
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
      let strokeColor = "#3b82f6"; // blue for serves
      let strokeDasharray = "0";
      let markerEndType: MarkerType | undefined = MarkerType.ArrowClosed;

      if (edge.kind === "serves") {
        strokeColor = "#3b82f6"; // blue
        strokeDasharray = "0";
        markerEndType = MarkerType.ArrowClosed;
      } else if (edge.kind === "competes") {
        strokeColor = "#ef4444"; // red
        strokeDasharray = "5,5";
        markerEndType = undefined;
      } else if (edge.kind === "depends_on") {
        strokeColor = "#a855f7"; // purple
        strokeDasharray = "5,5";
        markerEndType = MarkerType.ArrowClosed;
      } else if (edge.kind === "partners") {
        strokeColor = "#06b6d4"; // cyan
        strokeDasharray = "5,5";
        markerEndType = undefined;
      } else if (edge.kind === "funds") {
        strokeColor = "#eab308"; // yellow
        strokeDasharray = "5,5";
        markerEndType = MarkerType.ArrowClosed;
      }

      const rfEdge: RFEdge = {
        id: edge.id,
        source: edge.source,
        target: edge.target,
        style: {
          stroke: strokeColor,
          strokeDasharray,
        },
      };

      if (markerEndType) {
        rfEdge.markerEnd = { type: markerEndType, color: strokeColor };
      }

      return rfEdge;
    });

    return { graphNodes: rfNodes, graphEdges: rfEdges };
  }, []);

  const handleNodeClick = (_event: MouseEvent, node: RFNode) => {
    if (node.type === "authored") {
      onSelect(node.id);
    }
  };

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={graphNodes}
        edges={graphEdges}
        nodeTypes={nodeTypes}
        onNodeClick={handleNodeClick}
        nodesDraggable={false}
        nodesConnectable={false}
        fitView
      >
        <Background />

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-gray-800 border border-gray-700 rounded p-4 text-sm space-y-2 z-10">
          <div className="font-semibold text-gray-200 mb-3">Edge kinds</div>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-0.5"
              style={{ borderBottom: "2px solid #3b82f6" }}
            />
            <span className="text-gray-400">serves</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-0.5"
              style={{ borderBottom: "2px dashed #ef4444" }}
            />
            <span className="text-gray-400">competes</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-0.5"
              style={{ borderBottom: "2px dashed #a855f7" }}
            />
            <span className="text-gray-400">depends_on</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-0.5"
              style={{ borderBottom: "2px dashed #06b6d4" }}
            />
            <span className="text-gray-400">partners</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-0.5"
              style={{ borderBottom: "2px dashed #eab308" }}
            />
            <span className="text-gray-400">funds</span>
          </div>
        </div>
      </ReactFlow>
    </div>
  );
}

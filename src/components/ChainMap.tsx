import { useMemo } from "react";
import { ReactFlow, Background } from "@xyflow/react";
import type { Node, NodeProps } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { LAYERS } from "../schema/layers";
import { nodes } from "../data/nodes";

const BAND_HEIGHT = 120;
const BAND_WIDTH = 1280;
const LABEL_GUTTER = 260;
const ENTITY_NODE_SPACING = 200;

type LayerBandData = {
  layerNum: number;
  layerName: string;
  summary: string;
};

type EntityNodeData = {
  label: string;
  type: string;
};

const nodeTypes = {
  layerBand: LayerBandNode,
  entity: EntityNode,
};

function LayerBandNode({
  data,
}: NodeProps<Node<LayerBandData & Record<string, unknown>>>) {
  return (
    <div
      className="w-full h-full flex items-start px-4 pt-3 border-b border-gray-700 text-gray-400"
      style={{
        backgroundColor:
          data.layerNum % 2 === 0 ? "#111827" : "#0f172a",
      }}
    >
      <div className="w-64 pr-4 flex-shrink-0">
        <div className="text-xs font-semibold text-gray-500">
          L{data.layerNum} ·{" "}
          {data.layerName}
        </div>
        <div className="text-xs text-gray-600 mt-1 leading-tight">
          {data.summary}
        </div>
      </div>
    </div>
  );
}

function EntityNode({
  data,
}: NodeProps<Node<EntityNodeData & Record<string, unknown>>>) {
  return (
    <div className="px-3 py-2 rounded bg-gray-800 border border-gray-600 hover:border-blue-500 hover:bg-gray-700 transition-colors cursor-pointer">
      <div className="text-sm font-medium text-gray-100">
        {data.label}
      </div>
      <div className="text-xs text-gray-400 mt-1">{data.type}</div>
    </div>
  );
}

interface ChainMapProps {
  onSelect: (id: string) => void;
}

export default function ChainMap({ onSelect }: ChainMapProps) {
  const flowNodes = useMemo(() => {
    const allNodes: Node[] = [];

    // Create layer band nodes for all 13 layers
    for (const layer of LAYERS) {
      const yPos = (13 - layer.layer) * BAND_HEIGHT;
      const bandNode: Node = {
        id: `layer-band-${layer.layer}`,
        type: "layerBand",
        data: {
          layerNum: layer.layer,
          layerName: layer.name,
          summary: layer.summary,
        },
        position: { x: 0, y: yPos },
        draggable: false,
        selectable: false,
        zIndex: -1,
        style: {
          width: BAND_WIDTH,
          height: BAND_HEIGHT,
          pointerEvents: "none",
        },
      };
      allNodes.push(bandNode);
    }

    // Group content nodes by layer for layout
    const nodesByLayer = new Map<number, typeof nodes>();
    for (const node of nodes) {
      if (!nodesByLayer.has(node.layer)) {
        nodesByLayer.set(node.layer, []);
      }
      nodesByLayer.get(node.layer)!.push(node);
    }

    // Create entity nodes positioned within their layer bands
    for (const layer of LAYERS) {
      const layerNodes = nodesByLayer.get(layer.layer) || [];
      const yPos = (13 - layer.layer) * BAND_HEIGHT + BAND_HEIGHT / 2 - 20;

      for (let i = 0; i < layerNodes.length; i++) {
        const contentNode = layerNodes[i];
        const xPos = LABEL_GUTTER + i * ENTITY_NODE_SPACING;

        const entityNode: Node = {
          id: contentNode.id,
          type: "entity",
          data: {
            label: contentNode.name,
            type: contentNode.type,
          },
          position: { x: xPos, y: yPos },
          draggable: false,
          selectable: true,
        };
        allNodes.push(entityNode);
      }
    }

    return allNodes;
  }, []);

  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    if (node.type === "entity") {
      onSelect(node.id);
    }
  };

  return (
    <div className="h-full w-full">
      <ReactFlow
        nodes={flowNodes}
        onNodeClick={handleNodeClick}
        nodeTypes={nodeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        fitView
      >
        <Background />
      </ReactFlow>
    </div>
  );
}

import { nodes } from "../data/nodes";
import { layerInfo } from "../schema/layers";

interface NodeListProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function NodeList({ selectedId, onSelect }: NodeListProps) {
  // Group nodes by layer, ordered 13 down to 1
  const nodesByLayer = new Map<number, typeof nodes>();
  for (const node of nodes) {
    if (!nodesByLayer.has(node.layer)) {
      nodesByLayer.set(node.layer, []);
    }
    nodesByLayer.get(node.layer)!.push(node);
  }

  const layersWithNodes = Array.from(nodesByLayer.keys())
    .sort((a, b) => b - a); // Layer 13 at top

  return (
    <div className="p-4 space-y-6">
      {layersWithNodes.map((layer) => {
        const layer_ = layerInfo(layer);
        const layerNodes = nodesByLayer.get(layer) || [];

        return (
          <div key={layer}>
            {/* Layer header */}
            <div className="mb-2">
              <h2 className="text-sm font-semibold text-gray-300">
                L{layer} · {layer_.name}
              </h2>
            </div>

            {/* Layer items */}
            <div className="space-y-1">
              {layerNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => onSelect(node.id)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    selectedId === node.id
                      ? "bg-blue-600 text-white"
                      : "text-gray-200 hover:bg-gray-800"
                  }`}
                >
                  <span>{node.name}</span>
                  <span className="ml-2 inline-block text-xs px-1.5 py-0.5 rounded bg-gray-700 text-gray-300">
                    {node.type}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

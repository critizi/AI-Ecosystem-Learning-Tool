import { nodes } from "../data/nodes";
import { LAYERS } from "../schema/layers";

interface LayerStackProps {
  onSelect: (id: string) => void;
}

export default function LayerStack({ onSelect }: LayerStackProps) {
  // Group nodes by layer
  const nodesByLayer = new Map<number, typeof nodes>();
  for (const node of nodes) {
    if (!nodesByLayer.has(node.layer)) {
      nodesByLayer.set(node.layer, []);
    }
    nodesByLayer.get(node.layer)!.push(node);
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-full">
        {/* Caption */}
        <div className="px-8 py-4 text-sm text-gray-500">
          Each layer sells into the layer above it. Top of the chain first.
        </div>

        {/* Layers in order 13 to 1 */}
        {LAYERS.slice()
          .reverse()
          .map((layer) => {
            const layerNodes = nodesByLayer.get(layer.layer) || [];
            const isEven = layer.layer % 2 === 0;

            return (
              <div
                key={layer.layer}
                className={`border-l-4 ${
                  isEven ? "border-l-blue-600" : "border-l-gray-700"
                } ${isEven ? "bg-gray-900" : "bg-gray-950"} px-8 py-6`}
              >
                {/* Layer header */}
                <div className="mb-4 flex items-baseline gap-2">
                  <span className="inline-block text-xs font-semibold px-2 py-1 rounded bg-gray-800 text-gray-300">
                    L{layer.layer}
                  </span>
                  <span className="text-sm font-semibold text-gray-200">
                    {layer.name}
                  </span>
                  <span className="text-sm text-gray-500">{layer.summary}</span>
                </div>

                {/* Layer body */}
                {layerNodes.length > 0 ? (
                  <div className="flex flex-wrap gap-3">
                    {layerNodes.map((node) => (
                      <button
                        key={node.id}
                        onClick={() => onSelect(node.id)}
                        className="flex-shrink-0 px-4 py-3 rounded bg-gray-800 border border-gray-600 hover:border-blue-500 hover:bg-gray-700 transition-colors text-left w-72"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-100">
                              {node.name}
                            </div>
                            <div className="text-xs text-gray-400 line-clamp-2 mt-1">
                              {node.oneLiner}
                            </div>
                          </div>
                          <span className="flex-shrink-0 text-xs px-2 py-1 rounded bg-gray-700 text-gray-300 whitespace-nowrap">
                            {node.type}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-gray-600 italic">No nodes yet</div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}

import { nodes } from "../data/nodes";
import { layerInfo } from "../schema/layers";
import { layerColor } from "../theme/layers";

interface NodeListProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

/** A company node usually carries its own ticker in keyPlayers. Surface it. */
function selfTicker(node: (typeof nodes)[number]): string | undefined {
  return node.keyPlayers.find((p) => p.name === node.name)?.ticker;
}

export default function NodeList({ selectedId, onSelect }: NodeListProps) {
  const nodesByLayer = new Map<number, typeof nodes>();
  for (const node of nodes) {
    if (!nodesByLayer.has(node.layer)) {
      nodesByLayer.set(node.layer, []);
    }
    nodesByLayer.get(node.layer)!.push(node);
  }

  const layersWithNodes = Array.from(nodesByLayer.keys()).sort((a, b) => b - a);

  return (
    <div className="py-3">
      {layersWithNodes.map((layer) => {
        const info = layerInfo(layer);
        const palette = layerColor(layer);
        const layerNodes = nodesByLayer.get(layer) || [];

        return (
          <div key={layer} className="mb-5 last:mb-2">
            <div
              className="flex items-center gap-2 px-4 mb-1.5 border-l-2"
              style={{ borderColor: palette.fill }}
            >
              <span
                className="label text-[10px] tabular-nums"
                style={{ color: palette.text }}
              >
                L{layer}
              </span>
              <h2 className="text-[12.5px] font-semibold text-ink-2 leading-tight">
                {info.name}
              </h2>
            </div>

            <div className="px-2">
              {layerNodes.map((node) => {
                const active = selectedId === node.id;
                const ticker = selfTicker(node);
                return (
                  <button
                    key={node.id}
                    onClick={() => onSelect(node.id)}
                    className={`w-full flex items-center gap-2 text-left px-3 py-2.5 min-h-11 md:min-h-0 md:py-2 rounded text-sm transition-colors border-l-2 ${
                      active
                        ? "bg-raised text-ink"
                        : "border-l-transparent text-ink-2 hover:bg-raised/60 hover:text-ink"
                    }`}
                    style={active ? { borderLeftColor: palette.fill } : undefined}
                  >
                    <span className="flex-1 truncate">{node.name}</span>
                    {ticker ? (
                      <span className="font-mono text-[10.5px] font-bold tracking-wide text-accent shrink-0">
                        {ticker}
                      </span>
                    ) : (
                      <span className="label text-[9px] text-ink-3 shrink-0">
                        {node.type}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

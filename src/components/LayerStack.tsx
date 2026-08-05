import { nodes } from "../data/nodes";
import { LAYERS } from "../schema/layers";
import { layerColor } from "../theme/layers";

interface LayerStackProps {
  onSelect: (id: string) => void;
}

function selfTicker(node: (typeof nodes)[number]): string | undefined {
  return node.keyPlayers.find((p) => p.name === node.name)?.ticker;
}

export default function LayerStack({ onSelect }: LayerStackProps) {
  const nodesByLayer = new Map<number, typeof nodes>();
  for (const node of nodes) {
    if (!nodesByLayer.has(node.layer)) {
      nodesByLayer.set(node.layer, []);
    }
    nodesByLayer.get(node.layer)!.push(node);
  }

  return (
    <div className="h-full overflow-y-auto">
      <p className="px-4 md:px-8 py-4 text-[13px] text-ink-3 border-b border-rule">
        Each layer sells into the layer above it. Top of the chain first.
      </p>

      {LAYERS.slice()
        .reverse()
        .map((layer) => {
          const layerNodes = nodesByLayer.get(layer.layer) || [];
          const palette = layerColor(layer.layer);

          return (
            <section
              key={layer.layer}
              className="border-l-[3px] border-b border-b-rule bg-inset px-4 md:px-8 py-5"
              style={{ borderLeftColor: palette.fill }}
            >
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-3.5">
                <span
                  className="label text-[10px] tabular-nums px-1.5 py-0.5 rounded-sm text-sunken"
                  style={{ backgroundColor: palette.fill }}
                >
                  L{layer.layer}
                </span>
                <h2 className="text-[14px] font-semibold text-ink tracking-tight">
                  {layer.name}
                </h2>
                <p className="text-[13px] text-ink-3">{layer.summary}</p>
              </div>

              {layerNodes.length > 0 ? (
                <div className="flex flex-col md:flex-row md:flex-wrap gap-2.5">
                  {layerNodes.map((node) => {
                    const ticker = selfTicker(node);
                    return (
                      <button
                        key={node.id}
                        onClick={() => onSelect(node.id)}
                        className="w-full md:w-60 shrink-0 text-left rounded bg-raised border border-rule border-t-2 px-3 py-2.5 transition-colors hover:border-accent hover:bg-[#18212b]"
                        style={{ borderTopColor: palette.fill }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[13.5px] font-semibold text-ink tracking-tight">
                            {node.name}
                          </span>
                          {ticker ? (
                            <span className="font-mono text-[10.5px] font-bold tracking-wide text-accent shrink-0 pt-px">
                              {ticker}
                            </span>
                          ) : (
                            <span className="label text-[9px] text-ink-3 border border-rule-strong rounded-sm px-1.5 py-px shrink-0">
                              {node.type}
                            </span>
                          )}
                        </div>
                        <p className="text-[12px] leading-snug text-ink-2 mt-1.5">
                          {node.oneLiner}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-[12.5px] text-ink-3 border border-dashed border-rule rounded px-3 py-2.5">
                  No nodes authored in this layer yet.
                </p>
              )}
            </section>
          );
        })}
    </div>
  );
}

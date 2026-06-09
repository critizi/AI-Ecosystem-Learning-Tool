import type { EcosystemNode, Relationship } from "../schema/node";
import { layerInfo } from "../schema/layers";
import { nodeById } from "../data/nodes";

interface NodeDetailProps {
  node: EcosystemNode;
  onSelect: (id: string) => void;
}

function isStale(asOfString: string): boolean {
  const asOf = new Date(asOfString);
  const today = new Date();
  const daysSince = Math.floor((today.getTime() - asOf.getTime()) / (1000 * 60 * 60 * 24));
  return daysSince > 180;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

function ChipLink({ id, onSelect }: { id: string; onSelect: (id: string) => void }) {
  const node = nodeById.get(id);
  if (node) {
    return (
      <button
        onClick={() => onSelect(id)}
        className="inline-block px-2 py-1 mr-2 mb-2 rounded bg-blue-600 text-white text-sm hover:bg-blue-500 cursor-pointer"
      >
        {node.name}
      </button>
    );
  }
  return (
    <span className="inline-block px-2 py-1 mr-2 mb-2 rounded bg-gray-700 text-gray-400 text-sm">
      {id}
    </span>
  );
}

function RelationshipKindBadge({ kind }: { kind: Relationship["kind"] }) {
  const colors: Record<Relationship["kind"], string> = {
    supplies: "bg-green-700",
    competes: "bg-red-700",
    funds: "bg-yellow-700",
    depends_on: "bg-purple-700",
    partners: "bg-cyan-700",
  };
  return (
    <span className={`inline-block px-2 py-1 rounded text-xs text-white ${colors[kind]}`}>
      {kind.replace("_", " ")}
    </span>
  );
}

export default function NodeDetail({ node, onSelect }: NodeDetailProps) {
  const layer = layerInfo(node.layer);
  const isNodeStale = isStale(node.asOf);

  // Split multi-paragraph text by \n\n
  const splitParagraphs = (text: string) => text.split("\n\n");

  return (
    <div className="p-8 max-w-4xl">
      {/* 1. Header: name, layer badge, type, oneLiner */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-white mb-2">{node.name}</h1>
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 rounded bg-gray-800 text-sm text-gray-300">
            L{node.layer} · {layer.name}
          </span>
          <span className="px-3 py-1 rounded bg-gray-700 text-sm text-gray-300">
            {node.type}
          </span>
        </div>
        <p className="text-lg text-gray-300 italic">{node.oneLiner}</p>
      </div>

      {/* 2. asOf date with stale tag if > 180 days */}
      <div className="mb-6 text-right">
        <span className="text-sm text-gray-400">
          Last reviewed: {formatDate(node.asOf)}
          {isNodeStale && (
            <span className="ml-2 inline-block px-2 py-1 rounded bg-amber-900 text-amber-200 text-xs">
              stale — review
            </span>
          )}
        </span>
      </div>

      {/* 3. Function */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Function</h2>
        <div className="space-y-3 text-gray-300">
          {splitParagraphs(node.function).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* 4. Serves / Supplied by */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-3">Serves</h3>
        <div className="mb-4">
          {node.serves.length > 0 ? (
            node.serves.map((id) => (
              <ChipLink key={id} id={id} onSelect={onSelect} />
            ))
          ) : (
            <p className="text-gray-400 text-sm">None</p>
          )}
        </div>

        <h3 className="text-lg font-semibold text-white mb-3">Supplied by</h3>
        <div>
          {node.suppliedBy.length > 0 ? (
            node.suppliedBy.map((id) => (
              <ChipLink key={id} id={id} onSelect={onSelect} />
            ))
          ) : (
            <p className="text-gray-400 text-sm">None</p>
          )}
        </div>
      </section>

      {/* 5. Key players table */}
      {node.keyPlayers.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-3">Key players</h2>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-2 px-2 text-gray-400 font-semibold">Name</th>
                <th className="text-left py-2 px-2 text-gray-400 font-semibold">Ticker</th>
                <th className="text-left py-2 px-2 text-gray-400 font-semibold">Role</th>
                <th className="text-left py-2 px-2 text-gray-400 font-semibold">Position</th>
              </tr>
            </thead>
            <tbody>
              {node.keyPlayers.map((player, idx) => (
                <tr key={idx} className="border-b border-gray-800 hover:bg-gray-800">
                  <td className="py-2 px-2 text-gray-200">{player.name}</td>
                  <td className="py-2 px-2 text-gray-400">{player.ticker || "·"}</td>
                  <td className="py-2 px-2 text-gray-300">{player.role}</td>
                  <td className="py-2 px-2 text-gray-400">{player.position || "·"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* 6a. Chokepoint / moat */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Chokepoint / moat</h2>
        <div className="space-y-3 text-gray-300">
          {splitParagraphs(node.chokepointMoat).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* 6b. Economics */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Economics</h2>
        <div className="space-y-3 text-gray-300">
          {splitParagraphs(node.economics).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* 6c. Risks */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">Risks</h2>
        <div className="space-y-3 text-gray-300">
          {splitParagraphs(node.risks).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* 6d. Current dynamics with "refresh-prone" tag */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <h2 className="text-xl font-semibold text-white">Current dynamics</h2>
          <span className="px-2 py-0.5 rounded text-xs bg-amber-900 text-amber-200">
            refresh-prone
          </span>
        </div>
        <div className="space-y-3 text-gray-300">
          {splitParagraphs(node.currentDynamics).map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </section>

      {/* 7. How to track */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold text-white mb-3">How to track</h2>
        <ul className="space-y-2 text-gray-300">
          {node.howToTrack.map((item, idx) => (
            <li key={idx} className="flex gap-2">
              <span className="text-blue-400">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 8. Learn more and Sources */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">Learn more</h2>
          <ul className="space-y-2">
            {node.learnMore.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline text-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">Sources</h2>
          <ul className="space-y-2">
            {node.sources.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline text-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 9. Relationships */}
      {node.relationships.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-white mb-3">Relationships</h2>
          <div className="space-y-3">
            {node.relationships.map((rel, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="pt-1">
                  <RelationshipKindBadge kind={rel.kind} />
                </div>
                <div className="flex-1">
                  <ChipLink id={rel.to} onSelect={onSelect} />
                  {rel.note && <p className="text-sm text-gray-400 mt-1">{rel.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

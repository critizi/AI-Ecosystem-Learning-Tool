import { useState } from "react";
import { nodeById } from "./data/nodes";
import NodeList from "./components/NodeList";
import NodeDetail from "./components/NodeDetail";
import LayerStack from "./components/LayerStack";
import RelationGraph from "./components/RelationGraph";

type ViewMode = "overview" | "graph";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");
  const selectedNode = selectedId ? nodeById.get(selectedId) : null;

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-800 bg-gray-900 overflow-y-auto">
        <NodeList selectedId={selectedId} onSelect={setSelectedId} />
      </div>

      {/* Main panel */}
      <div className="flex-1 overflow-y-auto flex flex-col">
        {selectedNode ? (
          <>
            <button
              onClick={() => setSelectedId(null)}
              className="sticky top-0 px-8 py-3 text-sm font-medium text-blue-400 hover:text-blue-300 border-b border-gray-800 bg-gray-950 z-10"
            >
              {viewMode === "overview"
                ? "← Back to overview"
                : "← Back to graph"}
            </button>
            <div className="flex-1 overflow-y-auto">
              <NodeDetail node={selectedNode} onSelect={setSelectedId} />
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 border-b border-gray-800 bg-gray-950 px-8 py-3">
              <button
                onClick={() => setViewMode("overview")}
                className={`text-sm font-medium px-3 py-1 rounded transition-colors ${
                  viewMode === "overview"
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setViewMode("graph")}
                className={`text-sm font-medium px-3 py-1 rounded transition-colors ${
                  viewMode === "graph"
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Graph
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              {viewMode === "overview" ? (
                <LayerStack onSelect={setSelectedId} />
              ) : (
                <RelationGraph onSelect={setSelectedId} />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

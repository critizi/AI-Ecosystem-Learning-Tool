import { useState } from "react";
import { nodeById } from "./data/nodes";
import NodeList from "./components/NodeList";
import NodeDetail from "./components/NodeDetail";
import LayerStack from "./components/LayerStack";
import RelationGraph from "./components/RelationGraph";
import TutorPanel from "./components/TutorPanel";

type ViewMode = "overview" | "graph";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");
  const [tutorOpen, setTutorOpen] = useState(false);
  const selectedNode = selectedId ? nodeById.get(selectedId) : null;

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-800 bg-gray-900 overflow-y-auto">
        <NodeList selectedId={selectedId} onSelect={setSelectedId} />
      </div>

      {/* Main panel */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedNode ? (
          <>
            <div className="flex items-center justify-between px-8 py-3 border-b border-gray-800 bg-gray-950">
              <button
                onClick={() => setSelectedId(null)}
                className="text-sm font-medium text-blue-400 hover:text-blue-300"
              >
                {viewMode === "overview"
                  ? "← Back to overview"
                  : "← Back to graph"}
              </button>
              <button
                onClick={() => setTutorOpen(!tutorOpen)}
                className={`text-sm font-medium px-3 py-1 rounded transition-colors ${
                  tutorOpen
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Tutor
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NodeDetail node={selectedNode} onSelect={setSelectedId} />
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between border-b border-gray-800 bg-gray-950 px-8 py-3">
              <div className="flex items-center gap-2">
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
              <button
                onClick={() => setTutorOpen(!tutorOpen)}
                className={`text-sm font-medium px-3 py-1 rounded transition-colors ${
                  tutorOpen
                    ? "bg-blue-600 text-white"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                Tutor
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

      {/* Tutor panel */}
      {tutorOpen && (
        <div className="w-96 border-l border-gray-800 flex flex-col overflow-hidden">
          <TutorPanel node={selectedNode ?? null} />
        </div>
      )}
    </div>
  );
}

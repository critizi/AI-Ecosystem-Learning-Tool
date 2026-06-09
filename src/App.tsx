import { useState } from "react";
import { nodeById } from "./data/nodes";
import NodeList from "./components/NodeList";
import NodeDetail from "./components/NodeDetail";

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNode = selectedId ? nodeById.get(selectedId) : null;

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-800 bg-gray-900 overflow-y-auto">
        <NodeList selectedId={selectedId} onSelect={setSelectedId} />
      </div>

      {/* Main panel */}
      <div className="flex-1 overflow-y-auto">
        {selectedNode ? (
          <NodeDetail node={selectedNode} onSelect={setSelectedId} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <p>Select a node</p>
          </div>
        )}
      </div>
    </div>
  );
}

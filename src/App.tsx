import { useState } from "react";
import { nodeById } from "./data/nodes";
import NodeList from "./components/NodeList";
import NodeDetail from "./components/NodeDetail";
import LayerStack from "./components/LayerStack";
import RelationGraph from "./components/RelationGraph";
import TutorPanel from "./components/TutorPanel";

type ViewMode = "overview" | "graph";

// The tutor reaches Anthropic through the Vite dev-server proxy, which injects
// the API key server-side. That proxy does not exist in a static build, and a
// public site has nowhere safe to hold a key, so the tutor is dev-only.
const tutorAvailable = import.meta.env.DEV;

const VIEWS: { id: ViewMode; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "graph", label: "Graph" },
];

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("overview");
  const [tutorOpen, setTutorOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const selectedNode = selectedId ? nodeById.get(selectedId) : null;

  // Selecting from the mobile drawer should close it.
  const selectAndClose = (id: string) => {
    setSelectedId(id);
    setNavOpen(false);
  };

  // Switching view from the bottom bar returns to that view's root.
  const switchView = (id: ViewMode) => {
    setViewMode(id);
    setSelectedId(null);
  };

  const tutorToggle = tutorAvailable ? (
    <button
      onClick={() => setTutorOpen(!tutorOpen)}
      className={`label text-[11px] px-3 py-1.5 rounded transition-colors ${
        tutorOpen
          ? "bg-accent text-sunken"
          : "text-ink-3 hover:text-ink border border-rule"
      }`}
    >
      Tutor
    </button>
  ) : null;

  return (
    <div className="flex h-dvh bg-ground text-ink overflow-hidden">
      {/* Sidebar: permanent on desktop */}
      <aside className="hidden md:block w-80 shrink-0 border-r border-rule bg-inset overflow-y-auto">
        <NodeList selectedId={selectedId} onSelect={setSelectedId} />
      </aside>

      {/* Sidebar: drawer on phones */}
      {navOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <button
            aria-label="Close layer index"
            onClick={() => setNavOpen(false)}
            className="absolute inset-0 bg-black/65"
          />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-xs bg-inset border-r border-rule overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3 border-b border-rule sticky top-0 bg-inset z-10">
              <span className="label text-[11px] text-ink-3">Layer index</span>
              <button
                onClick={() => setNavOpen(false)}
                className="text-ink-3 hover:text-ink text-lg leading-none px-2 py-1"
                aria-label="Close layer index"
              >
                ×
              </button>
            </div>
            <NodeList selectedId={selectedId} onSelect={selectAndClose} />
          </div>
        </div>
      )}

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center gap-3 h-14 shrink-0 border-b border-rule bg-inset px-3 md:px-8">
          <button
            onClick={() => setNavOpen(true)}
            className="md:hidden flex flex-col gap-[3px] p-2 -ml-1 rounded"
            aria-label="Open layer index"
          >
            <span className="block w-4 h-px bg-ink-2" />
            <span className="block w-4 h-px bg-ink-2" />
            <span className="block w-4 h-px bg-ink-2" />
          </button>

          {selectedNode ? (
            <button
              onClick={() => setSelectedId(null)}
              className="text-sm font-medium text-link hover:text-link-hi truncate"
            >
              ← Back to {viewMode}
            </button>
          ) : (
            <>
              <div className="hidden md:flex items-center gap-1">
                {VIEWS.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setViewMode(v.id)}
                    className={`label text-[11px] px-3 py-1.5 rounded transition-colors ${
                      viewMode === v.id
                        ? "bg-accent text-sunken"
                        : "text-ink-3 hover:text-ink"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              <span className="md:hidden label text-[11px] text-ink-3">
                AI value chain
              </span>
            </>
          )}

          <div className="ml-auto flex items-center gap-2">{tutorToggle}</div>
        </header>

        <main className="flex-1 min-h-0 overflow-hidden">
          {selectedNode ? (
            <div className="h-full overflow-y-auto">
              <NodeDetail node={selectedNode} onSelect={setSelectedId} />
            </div>
          ) : viewMode === "overview" ? (
            <LayerStack onSelect={setSelectedId} />
          ) : (
            <RelationGraph onSelect={setSelectedId} />
          )}
        </main>

        {/* Bottom tab bar: phones only, thumb-reachable */}
        <nav className="md:hidden flex shrink-0 border-t border-rule bg-inset">
          {VIEWS.map((v) => {
            const active = !selectedNode && viewMode === v.id;
            return (
              <button
                key={v.id}
                onClick={() => switchView(v.id)}
                className={`flex-1 label text-[10px] py-3 transition-colors ${
                  active
                    ? "text-accent shadow-[inset_0_2px_0_var(--color-accent)]"
                    : "text-ink-3"
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tutor: overlay on phones, third column on desktop */}
      {tutorAvailable && tutorOpen && (
        <div className="fixed inset-0 z-50 md:static md:z-auto md:w-96 md:shrink-0 flex flex-col">
          <TutorPanel
            node={selectedNode ?? null}
            onClose={() => setTutorOpen(false)}
          />
        </div>
      )}
    </div>
  );
}

# Workplan — Phase 1 (complete) and Phase 2

> **Who this is for.** A worker model executing build phases of the project described
> in `CLAUDE.md`. Read `CLAUDE.md` first, then follow this document **in order**.
> A manager (a stronger model) reviews your output at each checkpoint.
> Phase 1 (Steps 0-6, Checkpoints A-E) is complete; it remains below as the contract
> for existing files. Phase 2 starts at Step 7.

---

## Worker rules (read before anything else)

1. **Do the steps in order.** Do not skip ahead, do not batch checkpoints.
2. **Stop at every CHECKPOINT** and report using the report format below. Wait for
   manager approval before continuing.
3. **Code marked `VERBATIM` must be copied exactly.** Do not rename, reformat,
   "improve", or add to it. These files are the project's contract.
4. **Never write curriculum content.** The three node content files are supplied by
   the manager at Checkpoint D. You paste them verbatim. You never edit prose,
   figures, company names, URLs, or dates inside `/content`. If a content file fails
   validation, report the exact error — do not fix it yourself.
5. **No extra dependencies.** Only the packages in `package.json` below. Adding any
   package requires manager approval first.
6. **No dead code, no placeholder comments, no TODO stubs** outside what this plan
   specifies.
7. If a command fails and the fix isn't obvious within one attempt, **stop and
   report** the full error. Do not try workarounds that change system state.

### Report format (use at every checkpoint)

```
CHECKPOINT <letter> REPORT
Commands run: <each command and its exit status>
Files created/changed: <list>
Verification: <output of the verification commands for this step>
Deviations from plan: <"none" or exact description>
Blockers: <"none" or exact error text>
```

---

## Step 0 — Environment check

Run:

```powershell
node --version
npm --version
```

- Need Node >= 20. If `npm` is not recognized, check whether
  `C:\Program Files\nodejs\node.exe` exists and report what you find.
- **Known issue:** in a previous session `npm` was not on the PowerShell PATH.
  If that happens, STOP and report. Installing or re-pathing Node is the user's
  call, not yours.

**Do not continue past this step with a broken toolchain.**

---

## Step 1 — Confirm existing scaffold files

These files already exist at the repo root (created by the manager). Verify each
exists and matches its description. Do not recreate or modify them.

| File | Purpose |
|---|---|
| `CLAUDE.md` | Project brief. Read-only. |
| `WORKPLAN.md` | This file. Read-only. |
| `package.json` | Deps: react, react-dom, zod. Dev: vite, typescript, tailwindcss, @tailwindcss/vite, @vitejs/plugin-react, tsx, @types/*. Scripts: `dev`, `build`, `preview`, `validate`. |
| `vite.config.ts` | React + Tailwind v4 plugins. |
| `tsconfig.json` | Strict mode, bundler resolution, includes `src`, `content`, `scripts`. |
| `index.html` | Vite entry, mounts `#root`, loads `/src/main.tsx`. |
| `.gitignore` | node_modules, dist, .env*. |

Then run:

```powershell
npm install
```

### ✅ CHECKPOINT A
`npm install` exits 0 and `node_modules` exists. Report.

---

## Step 2 — Schema and layer metadata

Create `src/schema/node.ts` — **VERBATIM**:

```ts
import { z } from "zod";

export const NODE_TYPES = ["company", "segment", "function"] as const;

export const RELATIONSHIP_KINDS = [
  "supplies",
  "competes",
  "funds",
  "depends_on",
  "partners",
] as const;

const slug = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "ids must be stable kebab-case slugs");

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "asOf must be an ISO date (YYYY-MM-DD)");

export const keyPlayerSchema = z.object({
  name: z.string().min(1),
  ticker: z.string().min(1).optional(),
  role: z.string().min(1),
  position: z.string().min(1).optional(),
});

export const relationshipSchema = z.object({
  to: slug,
  kind: z.enum(RELATIONSHIP_KINDS),
  note: z.string().min(1).optional(),
});

export const linkSchema = z.object({
  label: z.string().min(1),
  url: z.string().url(),
});

export const nodeSchema = z.object({
  id: slug,
  name: z.string().min(1),
  layer: z.number().int().min(1).max(13),
  type: z.enum(NODE_TYPES),
  oneLiner: z.string().min(1),
  function: z.string().min(1),
  serves: z.array(slug),
  suppliedBy: z.array(slug),
  keyPlayers: z.array(keyPlayerSchema),
  chokepointMoat: z.string().min(1),
  economics: z.string().min(1),
  risks: z.string().min(1),
  currentDynamics: z.string().min(1),
  howToTrack: z.array(z.string().min(1)),
  learnMore: z.array(linkSchema),
  relationships: z.array(relationshipSchema),
  sources: z.array(linkSchema).min(1),
  asOf: isoDate,
});

export type EcosystemNode = z.infer<typeof nodeSchema>;
export type KeyPlayer = z.infer<typeof keyPlayerSchema>;
export type Relationship = z.infer<typeof relationshipSchema>;
```

Create `src/schema/layers.ts` — **VERBATIM**:

```ts
export interface LayerInfo {
  layer: number;
  name: string;
  summary: string;
}

export const LAYERS: LayerInfo[] = [
  { layer: 1, name: "Materials & inputs", summary: "Wafers, photoresist, specialty chemicals, rare earths." },
  { layer: 2, name: "Semiconductor capital equipment", summary: "Litho, etch, deposition, metrology — the machines that make chips." },
  { layer: 3, name: "Chip design (fabless) & memory", summary: "Accelerators, CPUs, networking silicon, IP licensing, HBM/DRAM." },
  { layer: 4, name: "Foundry & advanced packaging", summary: "Fabrication and the packaging bottleneck." },
  { layer: 5, name: "Networking & interconnect", summary: "Moving data within and between data centers." },
  { layer: 6, name: "Systems & ODMs", summary: "Server and rack builders." },
  { layer: 7, name: "Data centers (physical)", summary: "Hyperscale self-build, colocation, build-to-suit." },
  { layer: 8, name: "Power, cooling & utilities", summary: "Generation, grid, interconnection, cooling." },
  { layer: 9, name: "Cloud / compute providers", summary: "Hyperscalers and GPU neoclouds." },
  { layer: 10, name: "Foundation model labs", summary: "Training and inference." },
  { layer: 11, name: "Model infrastructure & tooling", summary: "Orchestration, inference, eval, data." },
  { layer: 12, name: "Applications", summary: "Copilots, agents, AI-native vertical software." },
  { layer: 13, name: "Capital & end demand", summary: "The capex cycle and financing dynamics tying it together." },
];

export function layerInfo(layer: number): LayerInfo {
  const info = LAYERS.find((l) => l.layer === layer);
  if (!info) throw new Error(`Unknown layer: ${layer}`);
  return info;
}
```

Verify: `npx tsc -b` exits 0 (it is fine that there is no app code yet).

---

## Step 3 — Content registry and validator

Create `content/index.ts` — **VERBATIM** (the manager's content files will plug in
at Checkpoint D; until then the registry is empty):

```ts
import type { EcosystemNode } from "../src/schema/node";

export const allNodes: EcosystemNode[] = [];
```

Create `scripts/validate.ts` — **VERBATIM**:

```ts
import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { nodeSchema } from "../src/schema/node";
import { allNodes } from "../content";

const CONTENT_DIR = join(import.meta.dirname, "..", "content");

function contentFilesOnDisk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...contentFilesOnDisk(full));
    else if (entry.name.endsWith(".ts") && entry.name !== "index.ts")
      out.push(relative(CONTENT_DIR, full));
  }
  return out;
}

let errors = 0;
let warnings = 0;

const ids = new Set<string>();
for (const node of allNodes) {
  const result = nodeSchema.safeParse(node);
  if (!result.success) {
    errors++;
    console.error(`ERROR [${node?.id ?? "unknown"}]:`);
    for (const issue of result.error.issues) {
      console.error(`  ${issue.path.join(".")}: ${issue.message}`);
    }
    continue;
  }
  if (ids.has(node.id)) {
    errors++;
    console.error(`ERROR: duplicate node id "${node.id}"`);
  }
  ids.add(node.id);
}

for (const node of allNodes) {
  const refs = [
    ...node.serves,
    ...node.suppliedBy,
    ...node.relationships.map((r) => r.to),
  ];
  for (const ref of refs) {
    if (!ids.has(ref)) {
      warnings++;
      console.warn(
        `WARN [${node.id}]: references "${ref}" which has no node yet`,
      );
    }
  }
}

const filesOnDisk = contentFilesOnDisk(CONTENT_DIR);
if (filesOnDisk.length !== allNodes.length) {
  errors++;
  console.error(
    `ERROR: ${filesOnDisk.length} content file(s) on disk but ${allNodes.length} node(s) registered in content/index.ts`,
  );
}

console.log(
  `\n${allNodes.length} node(s) validated: ${errors} error(s), ${warnings} warning(s) (unresolved refs are expected while content is incomplete)`,
);
process.exit(errors > 0 ? 1 : 0);
```

Verify:

```powershell
npm run validate
```

Expected output: `0 node(s) validated: 0 error(s), 0 warning(s) ...`, exit 0.

### ✅ CHECKPOINT B
`npx tsc -b` and `npm run validate` both exit 0. Report.

---

## Step 4 — Data access layer and app shell

Create `src/data/nodes.ts` — **VERBATIM**:

```ts
import { allNodes } from "../../content";
import type { EcosystemNode } from "../schema/node";

export const nodes: EcosystemNode[] = [...allNodes].sort(
  (a, b) => b.layer - a.layer || a.name.localeCompare(b.name),
);

export const nodeById = new Map(nodes.map((n) => [n.id, n]));
```

Create `src/index.css` — **VERBATIM**:

```css
@import "tailwindcss";
```

Create `src/main.tsx` — **VERBATIM**:

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Now create `src/App.tsx` and two components. These are **SPEC, not verbatim** —
implement them yourself, but meet every requirement:

### `src/App.tsx`
- Holds one piece of state: `selectedId: string | null`.
- Layout: fixed left sidebar (≈300px, scrollable) + main panel.
- Sidebar = `<NodeList>`, main panel = `<NodeDetail>` for the selected node, or a
  short empty-state ("Select a node") when nothing is selected.
- Dark theme: near-black background, light text, one restrained accent color.
  Tailwind utilities only. No UI libraries.

### `src/components/NodeList.tsx`
- Props: `selectedId`, `onSelect(id)`.
- Groups `nodes` by layer, ordered layer 13 at top down to layer 1 (top of the
  value chain on top, matching the future map orientation).
- Each group header: layer number + layer name from `LAYERS`. Render only layers
  that have nodes.
- Each item: node name + its `type` as a small badge. Selected item visually
  distinct.

### `src/components/NodeDetail.tsx`
- Props: `node: EcosystemNode`, `onSelect(id)` (for cross-navigation).
- Renders **every** schema field, in this order:
  1. Header: name, ticker chips of key players are NOT here — just name, layer
     badge ("L4 · Foundry & advanced packaging"), `type`, then `oneLiner`.
  2. `asOf` date, right-aligned or under the header. If `asOf` is more than 180
     days before today, show an amber "stale — review" tag next to it.
  3. **Function** — paragraph.
  4. **Serves / Supplied by** — two chip rows. Each chip shows the referenced
     node's name when it exists in `nodeById` (clickable, calls `onSelect`),
     otherwise the raw id rendered muted and non-clickable.
  5. **Key players** — table: Name, Ticker, Role, Position. Missing optional
     fields render as an em-dash-free blank ("·" or empty), not "undefined".
  6. **Chokepoint / moat**, **Economics**, **Risks**, **Current dynamics** —
     four titled paragraph sections. `currentDynamics` gets a subtle
     "refresh-prone" tag per CLAUDE.md §6.
  7. **How to track** — bulleted list.
  8. **Learn more** and **Sources** — lists of external links, `target="_blank"`,
     showing the label.
  9. **Relationships** — list rows: kind badge + target (clickable chip, same
     resolution rule as #4) + optional note.
- Long text fields may contain multiple paragraphs separated by `\n\n` — split
  and render as separate `<p>` elements.
- No markdown rendering, no extra libraries.

Verify:

```powershell
npx tsc -b
npm run dev
```

Dev server must start clean. UI shows the sidebar with no layers (registry is
still empty) and the empty state.

### ✅ CHECKPOINT C
Typecheck clean, dev server runs, empty state renders. Report with a brief
description of what the UI shows.

---

## Step 5 — Insert manager-authored content

The manager will hand you exactly four things at this checkpoint:

1. `content/04-foundry-packaging/tsmc.ts`
2. `content/08-power-cooling/constellation-energy.ts`
3. `content/10-model-labs/anthropic.ts`
4. A replacement `content/index.ts` registering the three nodes.

Paste them **verbatim**. You may not edit any value inside them. If anything
fails to compile or validate, report the error text and stop.

Verify:

```powershell
npx tsc -b
npm run validate
npm run dev
```

- `validate` must report `3 node(s) validated: 0 error(s)` (warnings about
  unresolved refs to future nodes are expected and OK).
- In the browser: all three nodes appear under their layer groups; clicking each
  renders every section listed in the NodeDetail spec; cross-navigation chips
  work for ids that exist; external links open.

### ✅ CHECKPOINT D
All verification passes. Report, including one sentence per node confirming all
nine detail sections render.

---

## Step 6 — Build check and commit

```powershell
npm run build
git add -A
git commit -m "Phase 1: vertical slice - schema, validator, 3 sourced nodes, detail view"
```

`npm run build` must exit 0 before committing.

### ✅ CHECKPOINT E — Phase 1 complete
Report. **Stop here.** Phase 2 (the value-chain map) does not start until the
user reviews the slice, per CLAUDE.md §8.

---

## What the worker must NOT do (recap)

- No curriculum content authorship, ever. No "filling in" missing fields.
- No new dependencies beyond those this plan explicitly approves, no swapping
  libraries, no routing library.
- No changes to `CLAUDE.md`, `WORKPLAN.md`, or VERBATIM files after creation.
- No proceeding past a failed verification or an unanswered checkpoint.

---

# Phase 2 — Value-chain map

Goal (CLAUDE.md §8 Phase 2): the 13 layers as an interactive map, stacked with
layer 13 at the top and layer 1 at the bottom; clicking a node opens its detail
view. No edges yet — relationship edges are Phase 3.

Environment reminder: every PowerShell command using node/npm/npx MUST be
prefixed with `$env:Path = "C:\Program Files\nodejs;" + $env:Path; ` (the PATH
is stale in this environment; shell state does not persist between commands).

## Step 7 — Install the graph library

`@xyflow/react` is manager-approved for this phase (it is the stack named in
CLAUDE.md §7). Install it:

```powershell
npm install @xyflow/react
```

No other new dependencies. Verify exit 0 and that package.json gained exactly
one dependency.

## Step 8 — ChainMap component (SPEC)

Create `src/components/ChainMap.tsx`. Requirements:

- Props: `{ onSelect: (id: string) => void }`.
- Import `@xyflow/react/dist/style.css` in this file.
- Render a `<ReactFlow>` canvas that fills its container. The parent container
  in App provides the size; ChainMap's root must be `h-full w-full`.
- **Band layout.** Render ALL 13 layers from `LAYERS` (including layers that
  have no nodes yet) as horizontal bands. Layer 13 at the top, layer 1 at the
  bottom: `y = (13 - layer) * BAND_HEIGHT`. Use constants, suggested
  `BAND_HEIGHT = 120`, `BAND_WIDTH = 1280`, with a left label gutter of 260px.
- Each band is a React Flow node of custom type `"layerBand"`: full band width,
  non-interactive (`selectable: false`, `draggable: false`), rendered behind
  entity nodes (`zIndex: -1`). It shows "L{n} · {name}" and the layer summary
  (both from `LAYERS`) in the left gutter, muted text, subtle bottom border.
  Alternate band background shades slightly so the stack reads as bands.
- Each content node (from `nodes` in `src/data/nodes.ts`) is a React Flow node
  of custom type `"entity"`, positioned inside its layer's band, x-positions
  spread evenly starting right of the label gutter. It shows the node name and
  its `type` as a small badge, styled like the sidebar items (dark card, light
  text, accent border or hover).
- **Click handling.** Do NOT put callbacks inside node `data`. Use the
  `onNodeClick` prop on `<ReactFlow>`: if the clicked node's type is
  `"entity"`, call `onSelect(node.id)`; ignore clicks on band nodes. Entity
  React Flow node ids must be the content node ids so this works directly.
- Define the `nodeTypes` object once at module scope (not inside the component;
  React Flow re-renders badly otherwise).
- Canvas behavior: `nodesDraggable={false}`, `nodesConnectable={false}`,
  `fitView`, panning and zoom enabled. Keep the React Flow attribution visible.
- Dark theme to match the app (near-black canvas; bands in dark grays). Add a
  `<Background>` only if it stays subtle; otherwise omit.
- TypeScript strict must pass. Type custom node renderers with
  `NodeProps` from `@xyflow/react`. Keep all layout math in this file.

## Step 9 — Wire into App (SPEC)

Modify `src/App.tsx` only:

- When `selectedId` is null, the main panel renders `<ChainMap onSelect={setSelectedId} />`
  instead of the "Select a node" empty state. The map is the default view.
- When a node is selected, render `NodeDetail` as today, plus a small
  "← Back to map" button above the detail header that sets `selectedId` to null.
- Sidebar stays unchanged and continues to work.

Verify:

```powershell
npx tsc -b
npm run validate
npm run dev
```

Typecheck and validate must exit 0. Dev server must start clean. Describe what
renders (map with 13 bands, 3 entity cards in layers 4, 8, 10).

### ✅ CHECKPOINT F
Report (same report format as Phase 1). STOP for manager review. Do not commit.

## Step 10 — Build and commit (after manager approves Checkpoint F)

```powershell
npm run build
git add -A
git commit -m "Phase 2: value-chain map with 13 stacked layers"
```

### ✅ CHECKPOINT G — Phase 2 complete
Report. STOP. Phase 3 (relationship edges) does not start until the user
reviews the map.

---

# Phase 2 revision — Stacked layer panel replaces the canvas map

User feedback after reviewing Phase 2: the pan/zoom canvas reads as a sparse
diagram, not a curriculum. Decision: the chain overview becomes a normal
scrollable stacked panel built with plain HTML/CSS. `@xyflow/react` STAYS
installed; it will be used for the Phase 3 relationship graph only.

## Step 11 — Replace ChainMap with LayerStack (SPEC)

1. Delete `src/components/ChainMap.tsx`.
2. Create `src/components/LayerStack.tsx`:
   - Props: `{ onSelect: (id: string) => void }`.
   - A normally-scrolling vertical stack (no canvas, no pan, no zoom, no
     React Flow imports). Root fills width; parent provides scrolling.
   - A single caption line at the top, muted: "Each layer sells into the layer
     above it. Top of the chain first."
   - All 13 layers from `LAYERS`, ordered 13 at top to 1 at bottom. Each layer
     is a full-width row with:
     - Header: "L{n}" in a small badge, layer name, then the layer summary in
       muted text on the same line or directly below.
     - Body: the layer's nodes (from `nodes` in `src/data/nodes.ts`) as a
       horizontally wrapping row of clickable cards. Card shows node name,
       `type` badge, and the node's `oneLiner` clamped to two lines
       (`line-clamp-2`). Click calls `onSelect(node.id)`. Hover state visible.
     - Layers with no nodes render a compact row: header plus a single muted
       "No nodes yet" line. Visibly shorter than populated rows.
   - Distinguish rows with a subtle alternating background or a per-row left
     accent border; keep the existing dark theme (gray-950/900 family, one
     accent color).
3. Update `src/App.tsx`: import and render `LayerStack` where `ChainMap` was;
   change the back button label to "← Back to overview". No other changes.
4. Verify (PATH prefix on every command): `npx tsc -b` exit 0,
   `npm run validate` exit 0, `npm run dev` starts clean and serves HTTP 200.

### ✅ CHECKPOINT H
Report (standard format). STOP for manager review. Do not commit; the manager
commits after approval.

---

# Phase 3 — Relationship graph

Goal (CLAUDE.md §8 Phase 3): render `serves` / `suppliedBy` / `relationships`
as edges so the user can trace who serves whom across the chain. This view DOES
use `@xyflow/react` (already installed). The stacked overview from Step 11
stays; the graph is a second view.

Design decisions (binding):
- Content nodes reference ids that are not authored yet. These render as
  **ghost nodes**: dashed border, muted text, the raw id as label, a small
  "not yet authored" hint, not clickable. Without ghosts the graph would be
  three isolated cards.
- Vertical semantics match the overview: suppliers low, customers high.

Environment reminder: prefix every node/npm/npx PowerShell command with
`$env:Path = "C:\Program Files\nodejs;" + $env:Path; `.

## Step 12 — Graph data builder (SPEC)

Create `src/data/graph.ts` exporting two pure functions used by the component:

- `buildGraphNodes()`: returns an array of
  `{ id: string; label: string; authored: boolean; nodeType?: EcosystemNode["type"]; layer: number }`.
  - One entry per authored node (`layer` = its real layer, `label` = name).
  - One entry per unique referenced-but-unauthored id found in any authored
    node's `serves`, `suppliedBy`, or `relationships[].to`.
  - Ghost layer inference, per referencing edge, then averaged over all
    references and rounded, clamped to 1..13:
    - id appears in `X.serves` → inferred `X.layer + 1`
    - id appears in `X.suppliedBy` → inferred `X.layer - 1`
    - relationship kind `supplies` → `X.layer + 1`; kind `depends_on` →
      `X.layer - 1`; kinds `competes`, `partners`, `funds` → `X.layer`.
- `buildGraphEdges()`: returns deduplicated
  `{ id: string; source: string; target: string; kind: string }`.
  - `X.serves` containing T → edge X→T kind `serves`.
  - `X.suppliedBy` containing S → edge S→X kind `serves` (same semantic
    direction: supplier points at customer).
  - `X.relationships`: kind `supplies` → X→to as kind `serves`; other kinds
    keep their kind, direction X→to.
  - Dedupe on `source|target|kind`.

## Step 13 — RelationGraph component and view toggle (SPEC)

Create `src/components/RelationGraph.tsx`:

- Props: `{ onSelect: (id: string) => void }`.
- Imports `@xyflow/react/dist/style.css`.
- Layout: `y = (13 - layer) * 170`. Within a layer, spread nodes horizontally
  with even spacing (suggested 230px), sorted authored-first then by label.
- Two custom React Flow node types, `nodeTypes` object at module scope:
  - `"authored"`: dark card like the overview cards (name + type badge).
    Clickable via the `onNodeClick` prop on `<ReactFlow>` (no callbacks in
    node data), calling `onSelect(node.id)`.
  - `"ghost"`: dashed gray border, muted id text, smaller, plus a tiny
    "not yet authored" line. Clicks ignored.
  - BOTH node types must render React Flow `<Handle>` components or edges
    will not draw: a `source` handle at `Position.Top` and a `target` handle
    at `Position.Bottom`, styled invisible. Suppliers sit lower on screen, so
    an edge leaves the supplier's top side and enters the customer's bottom
    side, flowing upward. (Corrected by manager after Checkpoint I: the
    original spec had the two positions swapped, which makes every edge loop
    around its source card.)
- Edge styling by kind, with arrowheads (`markerEnd: MarkerType.ArrowClosed`):
  `serves` solid blue; `competes` dashed red, no arrowhead; `depends_on`
  dashed purple; `partners` dashed cyan, no arrowhead; `funds` dashed yellow.
- A small fixed legend box (plain HTML overlay in a corner) mapping the five
  colors to kind names.
- Canvas: `fitView`, `nodesDraggable={false}`, `nodesConnectable={false}`,
  panning and zoom enabled, attribution visible, dark background.

Modify `src/App.tsx`:

- Add view state: `"overview" | "graph"`, default `"overview"`, kept alongside
  `selectedId`.
- When no node is selected, show a slim top bar in the main panel with two
  toggle buttons, "Overview" and "Graph" (active one visually distinct), and
  render LayerStack or RelationGraph below it.
- Selecting a node (from sidebar, overview, or graph) shows NodeDetail as
  today; the back button returns to whichever view was last active, labeled
  "← Back to overview" or "← Back to graph" accordingly.

Verify (PATH prefix): `npx tsc -b` exit 0, `npm run validate` exit 0,
`npm run dev` starts clean and serves HTTP 200; stop the server you started.

### ✅ CHECKPOINT I
Report (standard format, including a paragraph describing the rendered graph:
how many authored nodes, how many ghosts, edge counts by kind). STOP for
manager review. Do not commit; the manager commits after approval.

---

# Phase 5 — AI tutor panel

Goal (CLAUDE.md §8 Phase 5): a panel that answers questions about any node via
the Anthropic Messages API, grounded in the node content, with follow-ups and
"quiz me on this layer." Architecture decision (manager): the API key lives in
`.env.local` as `ANTHROPIC_API_KEY` and is injected by a Vite dev-server proxy,
so it never reaches the browser bundle. No SDK, no backend: plain `fetch` to
the proxied path. Phase 4 is complete; 29 nodes exist.

Environment reminder: prefix every node/npm/npx PowerShell command with
`$env:Path = "C:\Program Files\nodejs;" + $env:Path; `.

## Step 14 — Proxy, API client, context builder, panel

### 14a. Replace `vite.config.ts` — VERBATIM:

```ts
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/anthropic": {
          target: "https://api.anthropic.com",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/anthropic/, ""),
          headers: {
            "x-api-key": env.ANTHROPIC_API_KEY ?? "",
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true",
          },
        },
      },
    },
  };
});
```

(Corrected by manager after live testing: the browser's Origin header is
forwarded by the proxy and Anthropic rejects Origin-bearing API-key requests
unless the `anthropic-dangerous-direct-browser-access` header is set. Safe
here: the key itself never reaches the browser.)

### 14b. Create `.env.example` — VERBATIM (two lines):

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
VITE_TUTOR_MODEL=claude-sonnet-4-6
```

Append `!.env.example` as a new line at the end of `.gitignore` (the existing
`.env.*` pattern would otherwise ignore it).

### 14c. Create `src/tutor/api.ts` (SPEC)

- `export interface ChatMessage { role: "user" | "assistant"; content: string }`
- `export async function askTutor(system: string, messages: ChatMessage[]): Promise<string>`
  - POST `/anthropic/v1/messages` with JSON body:
    `{ model, max_tokens: 1024, system, messages }` where `model` is
    `import.meta.env.VITE_TUTOR_MODEL` falling back to `"claude-sonnet-4-6"`.
  - `Content-Type: application/json` header. No API key here; the proxy adds it.
  - Non-OK response: throw an `Error` whose message includes the HTTP status
    and, for 401, the hint "check ANTHROPIC_API_KEY in .env.local".
  - Success: return the concatenation of all `text` blocks in `content`.
  - Type the response shape you use; no `any`.

### 14d. Create `src/tutor/context.ts` (SPEC)

- `export function buildSystemPrompt(node: EcosystemNode | null): string`
  - Always include: role ("You are a tutor for an AI-compute value-chain
    curriculum aimed at a finance analyst"), voice rules (terse, claim-first,
    no hedging, investment-weighted), and grounding rules: answer from the
    provided node data; cite the `asOf` date when giving figures; if something
    is not in the data, say so explicitly rather than inventing it.
  - If `node` is non-null: embed `JSON.stringify(node, null, 2)` plus its layer
    name/summary from `layerInfo`, plus a "related nodes" list: for every id in
    `serves`, `suppliedBy`, and `relationships[].to` that resolves in
    `nodeById`, include its `name` and `oneLiner`.
  - If `node` is null: embed a chain overview instead — for each of the 13
    layers, the layer name plus each authored node's `name` and `oneLiner`.
- `export function buildQuizPrompt(layer: number): string`
  - Returns a user-message string: ask one question at a time about the given
    layer, wait for the answer, grade it, then ask the next; escalate
    difficulty; focus on chokepoints, economics, and who captures value.
    Include the layer's nodes as JSON in the prompt.

### 14e. Create `src/components/TutorPanel.tsx` (SPEC)

- Props: `{ node: EcosystemNode | null }`.
- Fills its column, full height, flex column: header, scrollable message list,
  input row.
- Header: "Tutor", a context chip showing `node?.name ?? "Whole chain"`, and a
  clear-conversation button.
- Conversation state: `ChatMessage[]`. When the `node` prop changes id (or
  null-ness), reset the conversation.
- Message list: user messages right-aligned with the accent background,
  assistant messages left-aligned neutral; split assistant text on `\n\n` into
  paragraphs; auto-scroll to the newest message; while waiting, show a
  "thinking" indicator row.
- Errors from `askTutor` render inline as a visually distinct system row (amber
  or red text); the user's message stays in the transcript so they can retry.
- Input: textarea, Enter sends (Shift+Enter for newline), disabled while a
  request is in flight. Send appends the user message, calls
  `askTutor(buildSystemPrompt(node), fullConversation)`, appends the reply.
- A "Quiz me on this layer" button, visible only when `node` is non-null,
  which sends `buildQuizPrompt(node.layer)` as a user message through the same
  path.

### 14f. Modify `src/App.tsx` (SPEC)

- Add `tutorOpen` boolean state, default false.
- A "Tutor" toggle button appears in BOTH header rows (the Overview/Graph
  toggle bar, and the back-button row when a node is selected), right-aligned,
  visually active when open.
- When open, render a right column (~width 96, border-l, full height,
  independent of main panel scrolling) containing
  `<TutorPanel node={selectedNode ?? null} />`. Overview, graph, and detail
  views keep working with the panel open.

### Verification (PATH prefix on all commands)

`npx tsc -b` exit 0; `npm run validate` exit 0; `npm run dev` starts; UI:
panel toggles open from both header rows, shows the context chip, and sending
a message WITHOUT a key configured produces the friendly inline error (this
verifies the full request path without needing a real key). Do not commit.

### ✅ CHECKPOINT J
Report (standard format + one line per 14a-14f confirming compliance). STOP.
The manager reviews, tests live with a real key, and commits.

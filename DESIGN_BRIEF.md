# Design Brief — AI Ecosystem Learning Tool

> **Who this is for.** A designer (human or AI agent) doing a visual design pass on
> this app. Read this file fully before changing anything. `CLAUDE.md` describes the
> product; `WORKPLAN.md` records how it was built. You do not need either to start,
> but skim `CLAUDE.md` §1-§3 for voice and audience.

## What this app is

A local-first curriculum for learning the AI compute ecosystem as a 13-layer value
chain, from silicon wafers up to capital markets. 29 content nodes (companies,
segments, functions), each a structured, sourced writeup. The user is a finance
analyst: dense information, fast scanning, zero fluff. The app is a reading and
reference tool, not a dashboard and not a marketing site.

Run it: `npm run dev` → http://localhost:5173 (Node must be on PATH; on this
machine prefix commands with `$env:Path = "C:\Program Files\nodejs;" + $env:Path;`).

## The five surfaces to restyle

1. **Sidebar (`src/components/NodeList.tsx`)** — all nodes grouped by layer,
   layer 13 at top. Always visible.
2. **Overview (`src/components/LayerStack.tsx`)** — the default view: 13
   full-width stacked layer rows, node cards inside. This is the "map" of the
   curriculum and the first thing the user sees. It should feel like the spine of
   the product.
3. **Detail view (`src/components/NodeDetail.tsx`)** — the core reading surface.
   Nine sections per node: header, asOf/staleness tag, function, serves/supplied-by
   chips, key-players table, four analysis sections, how-to-track list, sources and
   links, relationships. Where the user spends most of their time. Typography and
   rhythm matter most here.
4. **Relationship graph (`src/components/RelationGraph.tsx`)** — React Flow canvas;
   nodes by layer, colored edges by kind, ghost nodes for unauthored references,
   legend overlay. Restyle the node cards, edge palette, and legend; do not change
   the layout math or graph behavior.
5. **Tutor panel (`src/components/TutorPanel.tsx`)** — right-side chat panel.

Plus `src/App.tsx` (frame: sidebar / main / tutor columns, header rows with view
toggles) and `src/index.css` (currently just the Tailwind import; you may add
`@theme` design tokens here).

## Process: propose two directions FIRST

Do not restyle anything yet. First deliver two concrete direction proposals, then
wait for the owner to pick one:

- **Direction A — refined terminal.** Evolve the current dark, dense,
  finance-terminal feel: better type hierarchy, a disciplined accent system
  (the current single blue-600 reads flat), tighter tables, sharper chips and
  badges. Bloomberg-adjacent, but designed rather than default.
- **Direction B — editorial.** Lighter, more print-like: reading-optimized
  typography, generous measure and rhythm in the detail view, restrained color
  used for meaning (layer identity, edge kinds, staleness), closer to a serious
  research publication than a terminal.

For each direction, the proposal must include: a color system (backgrounds, text
hierarchy, one or two accents, the five edge-kind colors, staleness amber), the
type scale, and a mockup of (a) one Overview layer row and (b) the top third of a
NodeDetail page. Mockups can be quick HTML/ASCII/described-in-detail, but concrete
enough to choose between. Implement only the chosen direction.

## Hard constraints (non-negotiable)

- **Never touch:** `/content`, `src/schema/`, `src/data/`, `scripts/`,
  `src/tutor/api.ts`, `src/tutor/context.ts`, `vite.config.ts`, `CLAUDE.md`,
  `WORKPLAN.md`. The curriculum text, data shapes, and plumbing are frozen.
- **No new dependencies.** Tailwind v4 utilities and `@theme` tokens in
  `src/index.css` only. No component libraries, no icon packs, no font packages;
  system fonts or font stacks only (no network font loading — the app is
  local-first).
- **Behavior is frozen.** Every interaction must keep working: node selection,
  view toggles, clickable chips with the resolved/ghost distinction, the
  180-day staleness tag, the refresh-prone tag, external links, graph click
  handling, tutor send/quiz/clear/reset. Restyle, don't rewire.
- **Verification after every change:**
  `npx tsc -b` exit 0, `npm run build` exit 0, `npm run validate` exit 0
  (it will report 9 warnings about unauthored references; that is expected).
- **Work on a branch** (`design-pass`), commit in coherent steps with clear
  messages.

## Design intent (both directions)

- Layer identity is the product's organizing idea. Today layers are
  distinguished only by alternating background. A subtle per-layer identity
  (e.g., a 13-step hue ramp used in row accents, sidebar groups, graph bands,
  and detail-header badges, consistently) would let the user feel *where they
  are in the chain* everywhere in the app.
- The detail view is a long-form read. Optimize line length, paragraph rhythm,
  and section scanning before decoration.
- Tables (key players) and chips (serves/supplied-by, relationships) carry real
  information; make their states legible: clickable vs ghost, ticker present vs
  absent.
- The staleness tag and refresh-prone tag are functional warnings; they should
  read as such at a glance.
- Empty states exist (layers with no nodes, tutor with no conversation); design
  them deliberately.
- Density is a feature for this user. Whitespace should aid scanning, not pad.

## Acceptance

The owner reviews the two proposals, picks a direction, reviews the implemented
result in the running app, and either accepts or iterates. Final state must pass
all three verification commands with a clean working tree on the branch.

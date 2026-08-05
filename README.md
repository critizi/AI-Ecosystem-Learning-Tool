# AI Ecosystem Learning Tool

### ▶ **[Open it in your browser →](https://critizi.github.io/AI-Ecosystem-Learning-Tool/)**

No install, no account, no API key. Just click.

---

An interactive curriculum for understanding the **AI compute ecosystem as a value chain** — from silicon wafers and lithography machines up through chips, data centers, power, cloud, model labs, applications, and the capital financing all of it.

It is written for readers who already understand finance and want the industrial map: where the chokepoints are, who captures value at each step, what the economics look like, and what breaks.

29 nodes across 13 layers. Every node is a structured, sourced writeup, not a paragraph of vibes.

## What makes this different from a market map

Most AI ecosystem diagrams are logo grids. This one is built around three questions per node:

- **Where is the chokepoint or moat?** ASML's EUV monopoly and Nvidia's CUDA lock-in are different kinds of leverage, and the difference matters.
- **What are the economics?** Margin profile, capital intensity, cyclicality. A foundry and a fabless designer are not the same business.
- **Who does it serve and who supplies it?** Every node declares its customers and suppliers by ID, so you can trace a dependency across the whole chain and see it rendered as a graph.

## The 13 layers

Each layer's customer is generally the layer above it.

| # | Layer | What sits here |
|---|-------|----------------|
| 1 | Materials & inputs | Silicon wafers, photoresist, specialty chemicals |
| 2 | Semiconductor capital equipment | ASML, wafer fab equipment (litho, etch, deposition, metrology) |
| 3 | Chip design (fabless) & memory | Nvidia, AMD, Broadcom, HBM/DRAM |
| 4 | Foundry & advanced packaging | TSMC, Samsung Foundry, Intel Foundry, OSAT and the packaging bottleneck |
| 5 | Networking & interconnect | Moving data within and between data centers |
| 6 | Systems & ODMs | Server and rack builders |
| 7 | Data centers (physical) | Hyperscale self-build, colocation, build-to-suit |
| 8 | Power, cooling & utilities | Constellation, Vistra, Talen — generation, grid, interconnection |
| 9 | Cloud / compute providers | AWS, Microsoft, Google Cloud, CoreWeave |
| 10 | Foundation model labs | OpenAI, Anthropic, Google DeepMind, Meta |
| 11 | Model infrastructure & tooling | Orchestration, inference, eval, data |
| 12 | Applications | Copilots, agents, AI-native vertical software |
| 13 | Capital & end demand | The capex cycle and financing dynamics tying it together |

## Three ways to navigate

- **Overview** — the default view. All 13 layers stacked bottom to top, node cards inside each. This is the map.
- **Detail view** — click any node. Function, key players table, chokepoint/moat, economics, risks, current dynamics, how to track it, and sources.
- **Relationship graph** — the `serves` / `suppliedBy` / `relationships` edges rendered as a graph, colored by edge kind, so you can trace supply and dependency across layers.

Best on a desktop or laptop screen. The layout is dense by design and is not yet optimized for phones.

## Running it locally

You only need this if you want to edit the content or use the AI tutor. Reading the curriculum needs nothing but the link above.

Requires [Node.js](https://nodejs.org/) 20 or later.

```bash
git clone https://github.com/critizi/AI-Ecosystem-Learning-Tool.git
cd AI-Ecosystem-Learning-Tool
npm install
npm run dev
```

Open http://localhost:5173.

### The AI tutor (local only)

Running locally unlocks a tutor panel that answers questions grounded in the node content and can quiz you on a layer. It needs your own [Anthropic API key](https://console.anthropic.com/).

```bash
cp .env.example .env.local
```

Then edit `.env.local`:

```
ANTHROPIC_API_KEY=sk-ant-your-actual-key
VITE_TUTOR_MODEL=claude-sonnet-4-6
```

Restart `npm run dev`. The key is injected by the Vite dev proxy server-side and never reaches the browser bundle. `.env.local` is gitignored — do not commit it.

**The tutor is deliberately absent from the hosted site.** It reaches Anthropic through the dev-server proxy, which does not exist in a static build, and a public page has nowhere safe to hold an API key. The Tutor button is compiled out of production builds rather than merely hidden.

## How the content is organized

Content is fully separated from presentation. The React app is a renderer over typed data, so the curriculum can grow one node at a time without touching UI code.

```
content/
  01-materials/        03-chip-design/      13-capital/
  02-equipment/        ...                  index.ts
src/
  schema/     Node type + layer definitions
  data/       loads content into typed nodes
  components/ LayerStack, NodeDetail, NodeList, RelationGraph, TutorPanel
  tutor/      Anthropic Messages API client
scripts/
  validate.ts schema + reference checker
```

Every node conforms to one TypeScript interface (`src/schema/node.ts`) with fields for `chokepointMoat`, `economics`, `risks`, `currentDynamics`, `howToTrack`, `sources`, typed `relationships`, and an `asOf` verification date.

## Adding or correcting a node

1. Add a `.ts` file under the right `content/NN-layer/` folder, exporting an `EcosystemNode`.
2. Register it in `content/index.ts`.
3. Run the checks:

```bash
npm run validate   # schema + cross-reference check
npm run build      # typecheck + production build
```

`npm run validate` reports warnings for references to nodes that do not exist yet (currently 9 — Apple, Oracle, Tesla, Carl Zeiss SMT, the nuclear fuel cycle). Those are deliberate: they render as "ghost nodes" in the graph and mark the obvious next things to write. Warnings are fine, errors are not.

Pushing to `main` rebuilds and redeploys the hosted site automatically.

## Accuracy, staleness, and scope

**Content was verified as of 2026-06-09.** Every node carries an `asOf` date, and the app tags anything older than 180 days as stale. Financial figures, market shares, and the `currentDynamics` sections are point-in-time snapshots of a fast-moving sector. Treat them as a starting point and check the primary sources — each node lists them, and `howToTrack` tells you which filings and disclosures to follow.

The project rule while writing was: never invent a figure. Where something was unknown it was left marked rather than guessed, because a hallucinated market share makes a tool like this worse than useless.

This is an educational reference and a personal research project. **It is not investment advice.**

## Known gaps

- Layers 5, 6, 7, 11, and 12 have one broad segment node each and deserve company-level depth.
- The 9 ghost-node references above are unwritten.
- A visual design pass is specified in `DESIGN_BRIEF.md` but has not been done.
- The layout is not yet responsive for phones.
- Live data hooks for refreshing the fast-changing fields are designed but not built.

## Project docs

- `CLAUDE.md` — the original product brief: goals, voice, node schema, phased build plan.
- `WORKPLAN.md` — how it was actually built, phase by phase.
- `DESIGN_BRIEF.md` — the spec for the pending visual design pass.

## Stack

Vite, React 19, TypeScript (strict), Tailwind v4, [@xyflow/react](https://reactflow.dev/) for the relationship graph, Zod for schema validation. Hosted on GitHub Pages via GitHub Actions.

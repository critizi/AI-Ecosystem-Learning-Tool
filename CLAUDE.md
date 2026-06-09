# AI Ecosystem Learning Tool — Project Brief

> **How to use this file.** Save it as `CLAUDE.md` at the repo root. Read it fully
> before writing any code. Do **not** build everything in one pass — follow the
> phased plan in §8 and verify each phase before moving on. When anything is
> ambiguous, propose a plan and ask before making large architectural changes.

---

## 1. Goal

Build a local-first interactive tool that teaches me the **AI compute ecosystem as a
value chain** — from raw materials and semiconductor equipment up through chips,
data centers, power, cloud, model labs, and applications. For every node in the
chain I want to understand: what it does, who the players are, who it serves, where
the chokepoint or moat sits, the economics, the key risks, and how I can go learn
more on my own.

The end state is something I open locally, click through visually, read like a
curriculum, and query like a tutor.

## 2. Defaults (flip any of these if I tell you to)

- **Form:** all three modes, phased — a clickable value-chain map, a structured
  markdown content layer, and an AI tutor panel.
- **Lens:** investment-weighted. I'm a finance analyst, not a beginner. Emphasize
  moats, margins, capital intensity, who captures value, and who wins/loses.
- **Data:** static curated content as the core, with clean hooks to refresh
  fast-changing fields later. Do not build live scrapers in early phases.

## 3. Audience & content voice

Write content for a sophisticated reader who knows finance. No ELI5 fluff, no filler.

- Short declarative sentences. Claim first, then the evidence.
- No hedging language. No em dashes.
- Explain the *technology* where it's needed; assume the *finance* is understood.
- Every nontrivial figure is sourced and dated. If a number is approximate, say so.
- Never invent data. If you don't know, leave the field marked `TODO` rather than
  guessing. Hallucinated market shares or financials make this tool worthless.

## 4. Core architecture principle

**Separate content from presentation.** Content lives as structured data files.
The React app is a renderer over that data. This lets the curriculum grow one node
at a time, stay version-controlled, and get regenerated or corrected without
touching UI code. Every feature reads from the same schema in §6.

## 5. The value chain (full scope)

Organize everything around these 13 layers, bottom to top. Each layer's *customer*
is generally the layer above it.

1. **Materials & inputs** — wafers, photoresist, specialty chemicals, rare earths.
2. **Semiconductor capital equipment** — the machines that make chips (litho, etch,
   deposition, metrology).
3. **Chip design (fabless) & memory** — accelerators, CPUs, networking silicon, IP
   licensing, HBM/DRAM.
4. **Foundry & advanced packaging** — fabrication and the packaging bottleneck.
5. **Networking & interconnect** — moving data within and between data centers.
6. **Systems & ODMs** — server and rack builders.
7. **Data centers (physical)** — hyperscale self-build, colocation, build-to-suit.
8. **Power, cooling & utilities** — generation, grid, interconnection, cooling.
9. **Cloud / compute providers** — hyperscalers and GPU neoclouds.
10. **Foundation model labs** — training and inference.
11. **Model infrastructure & tooling** — orchestration, inference, eval, data.
12. **Applications** — copilots, agents, AI-native vertical software.
13. **Capital & end demand** — the capex cycle and financing dynamics tying it all
    together.

## 6. Node schema (the heart of the project)

Every entity (a company, a sub-segment, or a function) is a **node**. Define this as
a strict TypeScript type and validate content against it. Use it everywhere.

```ts
interface Node {
  id: string;                 // slug, stable, e.g. "tsmc", "advanced-packaging"
  name: string;
  layer: number;              // 1–13 (see §5)
  type: "company" | "segment" | "function";
  oneLiner: string;           // what it does, in one sentence

  function: string;           // the role it performs in the chain
  serves: string[];           // node ids it sells to (its customers, usually layer+1)
  suppliedBy: string[];       // node ids it depends on (usually layer-1)

  keyPlayers: {
    name: string;
    ticker?: string;          // e.g. "NVDA"; omit if private
    role: string;             // what they specifically do here
    position?: string;        // share / standing, with a date — approximate is fine
  }[];

  chokepointMoat: string;     // where the leverage, bottleneck, or moat is
  economics: string;          // margin profile, capital intensity, cyclicality
  risks: string;              // geopolitical, technological, demand, overbuild
  currentDynamics: string;    // what's happening now — the refresh-prone field
  howToTrack: string[];       // filings, primary sources, data sources, analysts
  learnMore: { label: string; url: string }[];

  relationships: {
    to: string;               // target node id
    kind: "supplies" | "competes" | "funds" | "depends_on" | "partners";
    note?: string;
  }[];

  sources: { label: string; url: string }[];  // backing for the claims above
  asOf: string;               // ISO date the node content was last verified
}
```

Mark `currentDynamics`, `keyPlayers[].position`, and any figure as refresh-prone so a
later phase can flag stale content by `asOf` date.

## 7. Suggested tech stack & repo layout

Local-first, runs with `npm run dev`. Don't over-engineer.

- **Vite + React + TypeScript**, strict mode.
- **Tailwind** for styling.
- **@xyflow/react** (React Flow) for the value-chain map and relationship graph.
- Content as **markdown with typed frontmatter** or typed `.ts` data files, parsed
  into the `Node` schema at build time. Pick one and be consistent.
- Optional later: a small **FastAPI** service under `/server` for data refresh.

```
/
  CLAUDE.md
  /content            # the curriculum, one file per node, validated against schema
    /01-materials
    /02-equipment
    ...
  /src
    /schema           # Node type + a runtime validator
    /data             # loader that parses /content into typed nodes
    /components       # map, graph, node detail, search, tutor panel
    /pages
  /server             # (later) refresh hooks for fast-changing fields
```

## 8. Phased build plan

Build a thin vertical slice first and verify it before scaling content or features.

- **Phase 0 — Plan.** Read this file. Propose your plan and confirm the stack. Don't
  write feature code yet.
- **Phase 1 — Vertical slice.** Scaffold the app. Implement the `Node` schema + a
  validator. Author **three** real, fully-sourced nodes from different layers (one
  semiconductor, one power/utility, one model lab). Build a node detail view and
  basic navigation. **Stop and let me review** the slice end to end.
- **Phase 2 — Value-chain map.** The 13 layers as an interactive map; click a node to
  open its detail view. Layers visually stacked bottom-to-top.
- **Phase 3 — Relationship graph.** Render `serves` / `suppliedBy` / `relationships`
  as edges so I can trace who serves whom across the chain.
- **Phase 4 — Fill content.** Populate the remaining layers, node by node, schema-
  consistent and sourced. Commit per layer.
- **Phase 5 — AI tutor.** A panel that answers questions about any node using the
  **Anthropic Messages API** (model via env, e.g. `claude-sonnet`/`claude-opus`),
  reading my own API key from an environment variable. Ground answers in the node
  content; let me ask follow-ups and "quiz me on this layer."
- **Phase 6 — Live data hooks (optional).** Wire the refresh-prone fields to sources;
  flag stale content by `asOf` date.

## 9. Quality bar & guardrails

- No invented figures, shares, or financials. Cite sources inline; fill `sources`.
- Keep every node schema-consistent. Run the validator before committing content.
- Commit incrementally, one phase or one layer per commit, with clear messages.
- Verify the app runs after each phase before continuing.
- Ask before any large architectural change (swapping the graph lib, changing the
  content format, adding a backend).
- TypeScript strict; small focused components; no dead code.

## 10. First task

Read this file, then reply with: (a) your build plan, (b) the exact stack and content
format you'll use, and (c) the three Phase 1 nodes you intend to author. Wait for my
go-ahead before bulk content.

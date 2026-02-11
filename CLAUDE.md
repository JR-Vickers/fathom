# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Fathom is a navigable, AI-alive 3D knowledge space — not a website you read, but a world you explore. It maps a person's thinking (from Obsidian notes, AI conversation logs, blog posts, project write-ups) into a high-dimensional vector space, projected into a navigable 3D environment.

Key differentiator: **interstitial generation** — the AI generates content in real time as visitors navigate between nodes, synthesizing connections on demand rather than pre-documenting them.

## Project Status

Early stage. `docs/PLAN.md` contains the full project brief, architecture decisions, and build roadmap. `docs/conversations.json` contains the founding conversation transcript.

## Tech Stack

- **Client**: TypeScript + Vite + Three.js (`client/`)
- **Pipeline**: Python with uv (`pipeline/`) — OpenAI embeddings, UMAP projection
- **Package managers**: npm (client), uv (pipeline)

## Project Structure

```
fathom/
├── CLAUDE.md
├── docs/
│   ├── PLAN.md              # Project brief, architecture decisions, roadmap
│   └── conversations.json   # Founding conversation transcript
├── client/                   # Three.js visualization (TS + Vite)
│   └── src/
│       ├── scene/            # Three.js scene, camera, WASD controls
│       ├── nodes/            # Node rendering, selection, interaction
│       ├── generation/       # Interstitial generation (API calls, prompts)
│       └── ui/               # HUD, minimap, search overlay
├── pipeline/                 # Embedding & projection (Python)
└── data/
    ├── corpus/               # Raw source material (Obsidian exports, etc.)
    ├── embeddings/           # Generated vectors + 3D positions
    └── cache/                # Cached interstitial generations
```

## Commands

```bash
# Client
cd client && npm run dev      # Start dev server
cd client && npm run build    # Typecheck + build

# Pipeline
cd pipeline && uv run python <script>.py
```

## Architecture (summary — see docs/PLAN.md for full details)

- **Embeddings**: OpenAI API → UMAP → 3D coordinates. Embeddings define spatial layout.
- **Two node types**: Seed nodes (user content) and interstitial nodes (AI-generated).
- **Interstitial generation**: Manual trigger (button press). Nearby seed nodes' text is sent to an LLM, weighted by inverse distance. The LLM synthesizes connections. No embedding interpolation.
- **Caching**: Generated interstitials are cached to control cost.

## Design Principles

1. Aliveness over archival — the system must feel responsive, not static
2. Exploration over consumption — visitors navigate and discover via spatial interaction
3. AI-human collaboration is core identity, not hidden
4. Self-organizing via embeddings, not manual categorization/backlinks
5. The build process is itself content within Fathom
6. Personal (Jarrett's map), not universal
7. Impressionistic over reductive

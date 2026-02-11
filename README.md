# Fathom

A navigable, AI-alive 3D knowledge space. Not a website you read  a world you explore.

Fathom maps personal thinking (Obsidian notes, AI conversation logs, blog posts) into a high-dimensional vector space, projected into a navigable 3D environment built with Three.js. Its key feature is **interstitial generation**  an AI synthesizes connections between ideas in real time as you move through the space.

## Getting Started

```bash
# Client (Three.js + TypeScript + Vite)
cd client && npm install && npm run dev

# Pipeline (Python  embeddings & projection)
cd pipeline && uv sync
```

## Project Structure

- `client/`  Three.js visualization (TypeScript + Vite)
- `pipeline/`  Embedding & UMAP projection (Python + uv)
- `data/`  Corpus, embeddings, and cached generations
- `docs/`  Project brief and architecture decisions

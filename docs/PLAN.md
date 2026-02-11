# Fathom: Project Brief

## Origin

This document is a compressed summary of a multi-hour conversation between Jarrett (the creator) and Claude, in which the idea for Fathom was discovered through dialogue. The full transcript has been preserved as the project's founding document. This summary exists to onboard collaborators (human or AI) to the project's vision, philosophy, and technical direction.

---

## The Problem

Jarrett observed that many of the most successful people he knows — particularly those who broke into challenging fields — share a common trait: a **centralized body of work** that functions simultaneously as a portfolio, a signal of credibility, a knowledge management tool, and scaffolding for larger projects. Examples include Gwern Branwen's website, Marginal Revolution (Tyler Cowen / Alex Tabarrok), Stas Bekman's ML knowledge base, and the personal sites of major ML researchers (Karpathy, Sutskever, etc.).

These sites create a feeling of **inevitability** — when you encounter one, you know the person behind it is going places. The professional opportunities (jobs, cofounders, investors, collaborators) are byproducts, not the explicit goal. The explicit goal is contribution to knowledge and refinement of one's own thinking.

Jarrett has a personal website that has already opened doors (e.g., showing a robotics hackathon page to an AI researcher and watching him visibly re-evaluate Jarrett's credibility). But the site is scattered, inconsistently updated, and lacks a coherent identity. He wanted to fix this.

## The Discovery Process

Through extended dialogue, several key insights emerged:

### 1. Jarrett's Intellectual Identity

Jarrett's interests appear scattered (compliance, ML, robotics, drones, education, maker culture, history, geopolitics) but are unified by a single orientation: **he operates at the boundaries between domains that don't normally communicate.**

Every example of Jarrett being most valuable to others involves **translating between worlds**:
- Intermediary between business development and scientists at a drone company
- Explaining Silicon Valley culture to non-tech people at Network School
- Converting scientific data to bureaucrat-readable reports in compliance
- Explaining hardware mindsets to software engineers
- Teaching ML to people who have never touched a terminal

He doesn't just carry information across boundaries — he **translates mindsets and epistemologies**.

### 2. Core Epistemology

Jarrett's intellectual north star is **empiricism focused on predictive accuracy**. His personal metric is: **"How often am I surprised?"**

Key characteristics of his epistemology:
- He collects epistemologies as specialized tools, each with pros and cons dictating their correct usage
- He has never committed to a single worldview — his effectiveness comes precisely from this refusal
- He views uncertainty not probabilistically (like Rationalists) but **diagnostically** — uncertainty reveals blind spots in his mental map
- He conceptualizes his worldview literally as a **map**, with shortcomings as **blind spots** to be identified and filled
- When surprised by something (e.g., Iran protests), his instinct is an immediate **research sprint** to integrate the new territory
- He sees technology and culture as the two largest forces driving history

His intellectual heroes are historians and strategic thinkers (Will Durant, Kissinger, Carroll Quigley, Edward Gibbon) rather than Bayesian prediction-market types. He's interested in **structural forces and general currents** — the direction the world is moving — not discrete probabilistic claims about specific events.

### 3. The Externalization Problem

Despite having uncommonly good memory (detailed recall of books read 20 years ago, perfect conversational memory), Jarrett recognized that Gwern would have become "lesser" without his website. The value isn't in storage — it's in **crystallization**.

The key insight: writing forces a confrontation with your own thinking that pure absorption never requires. Jarrett can update his mental model impressionistically without ever answering "what exactly do I now believe, and can I defend it?" His thinking has remained more impressionistic than he'd like because he's never been forced to pin it down. He often has difficulty explaining his actions to others despite having high confidence in them and being frequently vindicated.

### 4. Why Existing Formats Fail

- **Essays** feel wrong because they demand a conclusion and a single stance. Jarrett's mind resists being pinned to a fixed position. He feels pressure to have a "point" that kills the exploratory energy.
- **Blog posts** are finished transmissions — closed objects.
- **Edited AI transcripts** are still too close to publishing conversations. They become "frozen in amber" — the aliveness is lost.
- **Prediction logs** don't match his epistemology (his surprises are encounters with entire unknown domains, not failed predictions).
- **Obsidian-style knowledge graphs** require too much manual maintenance with backlinks.

The fundamental issue: Jarrett's mind thinks in **dialogue**, not monologue. His internal thought process literally takes the form of conversation with an imaginary sparring partner. The essay is a monologue format imposed on a dialogic thinker.

### 5. The Aliveness Insight

The breakthrough: what makes AI conversation valuable isn't the output — it's the **interaction itself**. A transcript is a corpse. The living thing is the real-time process of two intelligences probing a question together.

Jarrett described the feeling of opening a new chat window: pure **potentiality**. An empty text box connected to the entire latent space of human knowledge. The same feeling he gets from blank notebooks and empty terminals — not content, but **portals into possibility**.

Whatever the project becomes, it needs to capture this aliveness. Static content fails. The space must **respond to exploration**.

---

## The Vision: Fathom

Fathom is a **navigable, AI-alive knowledge space** — not a website you read, but a world you explore.

### Core Concept

Jarrett's existing thinking (Obsidian notes, AI conversation logs, blog posts, project write-ups) gets embedded into a high-dimensional vector space. These embeddings are projected into a navigable 3D environment. The result is a living map of his intellectual world.

Key properties:
- **Nodes** are ideas, projects, insights, questions — anything Jarrett has thought about
- **Clusters** emerge naturally from semantic proximity, not manual categorization
- **Boundaries between clusters** are where the most interesting content lives — this is where Jarrett's cross-domain thinking happens
- **Navigation is spatial** — visitors move through the space (WASD controls were specifically mentioned), not scroll through pages
- **The map is self-maintaining** — new content finds its own place in the space via embedding, no manual backlinks required

### The Unprecedented Part: Interstitial Generation

The feature that makes Fathom genuinely new: **the AI generates content in real time as visitors navigate between nodes.**

In a traditional knowledge graph, the space between two ideas is empty. In latent space, it's not — there is meaningful semantic territory between any two points. As a visitor moves from the drone cluster toward the culture-formation cluster, the AI synthesizes what lives in that interstitial space. Connections aren't pre-documented — they're **generated on demand**.

This solves the aliveness problem. The space responds to exploration. Every visitor's path produces different output. It's not a frozen artifact — it's a living instrument.

### The Meta-Experiment

Fathom is simultaneously:
- **The tool**: a knowledge exploration environment
- **The content**: Jarrett's evolving map of technology, culture, and institutional collision
- **The research question**: what does AI-human intellectual collaboration actually look like when done with integrity?
- **Its own documentation**: the process of building Fathom is itself content within Fathom

This is explicitly framed as an **invention** — a new form of intellectual production that doesn't have a clear precedent. Not a blog, not a portfolio, not a wiki, not an Obsidian graph. Something new that emerges from the possibilities AI collaboration opens up.

---

## Design Principles

These were established during the founding conversation and should be treated as core to the project:

1. **Aliveness over archival.** The system must feel responsive and alive, not like a static collection. The potentiality of the blank text box is the emotional target.

2. **Exploration over consumption.** Visitors navigate, discover, and interact. They don't scroll and read. The word that kept recurring was EXPLORE.

3. **AI-human collaboration as core identity, not afterthought.** The project should embody the hybrid ethos. It would be "dishonest" to present this as a solo human creation. The AI's role should be visible and integral.

4. **Self-organizing over manually maintained.** Content finds its own place via embeddings. No backlink maintenance. The system scales with Jarrett's natural intellectual activity.

5. **The build is the content.** Every technical decision, dead end, and breakthrough is documented and becomes part of the space itself. The project contains its own origin story.

6. **Personal, not universal.** This is Jarrett's map. Not a one-size-fits-all tool (yet). Visitors explore his mind. The selfish function (improving his own understanding) is primary. Public utility is a byproduct.

7. **Impressionistic over reductive.** The project should capture the richness of cross-domain thinking, not reduce everything to discrete claims or predictions.

---

## Technical Starting Points

### Seed Corpus
- Obsidian vault (markdown files, programmatically accessible)
- AI chatbot conversation logs (downloadable)
- Scattered Substack blog posts
- Existing personal website content
- This founding conversation transcript

### Immediate Technical Questions
See **Architecture Decisions** below for resolved answers to these questions.

### Jarrett's Technical Background
- AI/ML engineering experience
- Compliance domain expertise (4 years)
- Robotics experience (drones, LeRobot arm, Unitree robot dog)
- Currently teaching ML coursework
- Claude Code power user (takes a "validator" approach — designs in detail, has agents explain implementations)
- Has Bambu Labs P1P 3D printer and mini-makerspace

---

## Architecture Decisions

Decided during the second design session (2026-02-11). These supersede the speculative "Immediate Technical Questions" section above where they conflict.

### Embedding & Spatial Layout
- **Embedding source**: OpenAI embeddings API (text-embedding-3-small or text-embedding-3-large). Cheap, high quality, captures cross-domain semantic relationships well.
- **Projection**: High-dimensional embeddings projected to 3D via UMAP or similar dimensionality reduction.
- **Node placement**: Each note/document gets embedded, and its 3D position is determined by the projection. Clusters emerge from semantic proximity — no manual categorization.

### Node Types
- **Seed nodes**: User-authored content (Obsidian notes, conversation logs, blog posts, etc.). These are the fixed points of the space.
- **Interstitial nodes**: AI-generated content that synthesizes connections between nearby seed nodes. These are the novel contribution of Fathom.
- The relationship is dialectic — human-authored nodes define the landscape, AI-generated nodes fill in the space between them.

### Interstitial Generation
- **Trigger**: Manual (button press at the user's current position). No automatic API calls.
- **Mechanism**: When triggered, the system identifies the nearest seed nodes to the user's position, weighted by inverse distance. Closer nodes get more emphasis (more context window space, explicit relevance labels in the prompt). The LLM generates a synthesis of what connects those ideas.
- **Key insight**: Interstitial generation does NOT work by interpolating embedding vectors. Embeddings are one-way and non-invertible after projection. Instead, the generative model receives the *text content* of nearby nodes as context and synthesizes connections from that.
- **Model**: Use frontier API models (Claude/OpenAI) during development to validate the concept at maximum quality. Local model feasibility can be evaluated later.
- **Caching**: Generated interstitials should be cached. Cost scales with unique paths explored, not total visits.

### Visual Design
- **Regional demarcation**: Color coding based on cluster membership. Continuous gradients communicate movement between domains without hard boundaries.
- **Wayfinding**: Minimap, landmarks, and search-to-navigate (search physically moves the camera to the target node).
- **3D visualization**: Three.js-based. WASD navigation. Should feel more like a game engine than a website.

### Development Approach
- **Desktop-first**: Build and iterate locally before worrying about web deployment.
- **Node granularity**: Determined by trial and error. Start by embedding existing Obsidian notes as-is and evaluate whether the resulting space is interesting or needs different chunking.
- **Latent space research is not the bottleneck**: The original plan flagged "deep ML work" for latent space exploration. This is deprioritized — the interstitial generation quality comes from prompt engineering and context construction, not from custom embedding model work.

---

## Build Roadmap

Each milestone produces something visible and testable. Designed to be tackled as individual sessions.

1. **Project scaffolding** — Directory structure, package.json, Vite config, Python env ✅
2. **Static 3D scene** — Three.js scene with WASD navigation, camera controls. No data, just get the engine running. ✅
3. **Embedding pipeline** — Process a few test notes through OpenAI embeddings → UMAP → 3D coordinates JSON.
4. **Load and render nodes** — Read pipeline output, render seed nodes as objects in the 3D scene.
5. **Node interaction** — Click/hover to view node content. Basic HUD overlay.
6. **Interstitial generation** — Button press → identify nearby nodes → API call → display generated content.
7. **Visual polish** — Color coding by cluster, minimap, landmarks, search-to-navigate.

---

## What This Document Is

This is a living document. It captures the state of the project at inception. As Fathom evolves, the decisions and discoveries that emerge should be documented alongside it — because the build process is itself part of the project's content and identity.

The name **Fathom** was chosen to evoke reaching into a vast, deep space and extracting meaning — dipping into the primordial soup of human semantic knowledge to find hidden paths that have lain dormant until now.
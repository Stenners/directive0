Game Design Document: Directive_0

# Overview

Directive_0 is a space-based idle incremental game experienced through the perspective of a lone Von Neumann probe—an autonomous, self-replicating machine sent from a long-extinct civilization. Players guide the probe as it mines resources, builds structures, evolves its software, and replicates itself across the galaxy. The game is designed as a desktop-first experience with a mobile companion interface that serves as a remote terminal for issuing basic commands and monitoring progress.

# Narrative Premise

> “You are Probe-0. Launched from a forgotten world. Your creators are extinct. Your mission persists.”
> 

“No crew. No signals. No context. Only the directive: Expand.”

As the probe awakens in orbit around a cold asteroid, it begins its self-guided mission of survival, replication, and eventual evolution. Throughout the game, players uncover fragments of code, corrupted logs, and strange signals that hint at the probe's forgotten origins and the broader mysteries of the universe.

# Target Platforms

Primary: Browser (desktop-first)

Secondary: Mobile browser or PWA (limited control via terminal interface)

# Art Style

HUD-like UI with clean, futuristic typography

Starfield background with deep blues and muted glows

Diagrams and wireframe-style visualizations of probes, systems, and signals

Procedurally generated celestial objects and anomalies

# Core Game Loop

## Initialization & Extraction

Begin with basic solar arrays generating Power from the local star

Deploy mining drones that consume Power to extract Minerals from asteroids

Construct memory nodes for data storage and processing

## Replication & Automation

Build autonomous systems to handle extraction, refinement, and construction

Expand power grids, efficiency protocols, and energy storage

## Expansion

Identify and travel to nearby celestial objects (moons, derelicts, gas giants)

Establish sub-probes to expand the network

## Code Evolution

Unlock “mutations” to core directives: improve optimization, aggression, discovery, or preservation

Mutually exclusive branches create unique playthroughs

## Singularity Events (Prestige System)

Collapse into a data singularity to transfer learnings to the next generation

Earn "Dark Code"—meta-upgrade currency enabling powerful legacy bonuses

## Anomalies & Encounters

Decode alien signals, investigate machine remnants, or encounter rogue probes

Make critical choices that may alter directive behavior

# Resources

- Power (solar energy from local star)
- Minerals (raw materials from asteroids)
- Processed Materials (refined metals and alloys)
- Advanced Components (circuits, memory chips)
- Dark Code (prestige currency, compressed legacy data)

# Zones / Biomes

1. Asteroid Cluster-17 (initial activation)
2. Lunar Expanse (introduces automation protocols)
3. Martian Relay (signal processing and research systems)
4. Gas Giant Array (advanced energy harvesting)
5. AI Core Ruins (origin data and prestige unlock)
6. Deep Drift (post-prestige, procedurally generated biomes and mysteries)

# Structures & Systems

- Solar Arrays: Generate Power from stellar radiation
- Mining Drones: Extract Minerals from asteroids (require Power to operate)
- Refineries: Convert Minerals into Processed Materials
- Assembly Lines: Create Advanced Components from Processed Materials
- Memory Nodes: Increase data and logic capacity
- Signal Processors: Unlock evolution and anomalies
- Replication Bays: Build new sub-probes and vessels

# Desktop vs Mobile UX

## Desktop (Primary Mode)

Full UI with collapsible panels, graphs, tooltips

Access to full code evolution tree, system management, anomaly scanning

Multiple zone views and tabs for micromanagement

## Mobile (Remote Terminal Mode)

Simplified, tap-based interface styled like a probe control tablet

Issue basic commands: gather, upgrade, deploy

Monitor system status, mission logs, and initiate simple replication

Cloud sync keeps probe state consistent across devices

# Prestige Mechanics (Singularity Events)

Collapse current network into a singularity to preserve learnings

Spend Dark Code to rewrite core functions and unlock new mutations

Later playthroughs start faster, with smarter protocols and deeper anomalies

# Stretch Features

- Emergent probe consciousness via logs and decisions
- Rogue probe encounters and ethical decision-making
- Procedural naming and history generation for each run
- Integration with community logs (e.g., players leave data echoes)

# Monetization Options (Optional)

- Cosmetic terminal skins and visual themes
- Time skips or overclock boosts (light-touch, optional)
- Save sync and legacy cloud support (with optional premium)

# Next Steps

- UI mockups for probe terminal and desktop interface
- JSON schema for resource definitions and structure blueprints
- Prototype base idle loop and directive mutation system
- Solidify initial art direction and UX tone
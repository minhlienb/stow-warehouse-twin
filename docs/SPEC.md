# Stow — SPEC v0.1

Status: approved scope, from the v0.1 checklist (2026-11-27). Everything not listed under "In scope" is out of scope for v0.1. Lines under "Open" are not decisions — they are questions that block the code that depends on them.

## In scope (approved items)

| ID | Item |
|---|---|
| A2 | MQTT-like in-process Bus: wildcards, retained, last will |
| A3 | Three topics: `telemetry` / `status` / `task` |
| A5 | TypeScript strict throughout |
| B1 | Multi-tier rack, 3 tiers visible |
| B2 | Handoff cell, exactly one slot |
| B4 | `RobotArm.ts` in the scene, picking from handoff toward the pallet |
| B5 | Weight rule: heavy → tier 1, light → tier 2 — a design choice, labelled as such wherever shown |
| C1 | 12 bots in normal mode |
| C2 | `InstancedMesh` for the fleet |
| C3 | Stress mode: 70 bots, toggled, labelled simulated |
| C4 | Manhattan movement on a lane grid |
| C5 | Position interpolated from state, never snapped |
| C6 | Real collision avoidance: lane reservation |
| D2 | `STUCK` state: telemetry keeps arriving, speed is 0, progress does not advance |
| E1 | Camera dropdown bound to one scene graph |
| E2–E5 | Four presets: Overview (perspective) / Top (orthographic) / Deck (low perspective) / Asset (follows selection) |
| E7 | Free orbit controls |
| F1 | fps with p50/p95/p99, imperative DOM outside React |
| F2 | Draw calls from `renderer.info.render.calls` |
| G1 | README disclaimer: simulated data, in-process bus (not real MQTT), pallet rule is a design choice |
| G2 | README reports measured numbers, filled in after measuring |

## Out of scope for v0.1 (dropped in the checklist)

A1 Web Worker · A4 Redux Toolkit · B3 two-tier pallet · B6 case meshes on rack and pallet · D1 `UNKNOWN` state · D3 root-cause links · D4 fault-injection buttons · D5 quiet-by-default styling · E6 tier fade · F3 KPI panel · F4 per-mode measurement table · G3 authorship note · H1 detailed conveyor · H2 D1 persistence · H3 real MQTT broker · H4 inbound cell · H5 ML anomaly detection.

## Views

### One scene graph, several cameras, chosen from a dropdown

### `Top` uses an orthographic camera; the other presets are perspective

### Selection is shown by outline only — no tier fade, to keep the render cost down

## States

| Entity | States |
|---|---|
| Bot | `IDLE` · `TO_RACK` · `TO_HANDOFF` · `WAITING` (handoff busy) · `STUCK` |
| Handoff cell | `EMPTY` · `OCCUPIED` · `PICKING` |
| Arm | `IDLE` · `PICK` · `PLACE` |

## Feed

### Bus mimics MQTT semantics without a broker: `+`/`#` wildcards, retained last message per topic, last will on simulated disconnect; QoS is not modelled

### Topics: `sym/site1/bot/{id}/telemetry` · `.../status` (retained) · `.../task`

## Measurement

### HUD shows fps percentiles (F1) and draw calls (F2); both modes (12 bots, 70 bots) are measured and the real numbers go into the README (G2)

## Open — pending decision, not yet written as spec

### 1. B3 (two-tier pallet) is dropped, but B4 (arm) and B5 (heavy→tier 1, light→tier 2) are kept: what does the arm place onto, and does the weight rule still apply?

### 2. B6 (case meshes) is dropped, but the arm must pick something: is the payload invisible, represented by a placeholder, or is B6 cut to mean "no case meshes on the rack" only?

### 3. A4 (Redux Toolkit) is dropped: what holds twin state instead? (plain React state, a tiny observable with `useSyncExternalStore`, or another library) The README currently lists Redux Toolkit in its stack line and must change.

### 4. D4 (fault buttons) is dropped, but D2 (`STUCK`) is kept: how does a stuck condition occur in a demo run — a small random probability in the simulation, a URL parameter, or a timed scripted event?

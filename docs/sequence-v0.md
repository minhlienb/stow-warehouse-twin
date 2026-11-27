# Sequence v0

Transcription of the two v0 sketches. Both describe a design choice, not Symbotic's internals.

## Runtime: engine → bus → store → renderer

```mermaid
sequenceDiagram
    participant E as Sim engine<br/>Web Worker
    participant B as Bus<br/>MQTT-style
    participant S as State store<br/>main thread
    participant R as Renderer<br/>N cameras

    Note over E,R: Each tick
    E->>E: Step bots, arm
    E->>B: publish 1 batch
    B->>S: deliver by topic
    S->>S: Apply, keep last ts

    Note over E,R: Per frame
    R->>S: read state
    S-->>R: positions, status
    R->>R: Interpolate, update instances
    Note over R: View 1 - 3D, perspective<br/>View 2 - plan, ortho top-down

    Note over E,R: On click
    R->>R: Pick, cursor's view
    R->>B: publish cmd/fault
    B->>E: deliver cmd
    E->>E: Next tick applies fault
```

## Case flow: bot → handoff → arm → pallet

```mermaid
sequenceDiagram
    participant B as Bot<br/>carries case
    participant H as Handoff<br/>one slot
    participant A as Arm<br/>3 joints
    participant P as Pallet<br/>2 tiers

    Note over B,P: Per case
    B->>H: place case
    H->>H: Slot busy, next bot waits
    H->>A: case ready
    A->>A: Pick, move to slot
    A-->>H: release slot
    H-->>B: bot may leave
    A->>P: place (t, k)
    P->>P: Check tier, full? open next

    Note over B,P: Per pallet
    P->>P: Tier 1 full, open tier 2
    P->>P: Both full, dispatch + new
```

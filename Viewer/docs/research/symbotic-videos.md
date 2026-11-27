# Symbotic System Videos — research notes

Sources: official YouTube descriptions (© Symbotic LLC). Facts and numbers only — no verbatim reuse in public docs.

| Video | ID | Key facts |
|---|---|---|
| Symbotic: End to End System | MgNEyEwrjaw | Retrieve any case < 3 min · bots 20+ mph · < 1 error per 1M cases |
| Symbotic System: Inbound | n9ohiJjL3b0 | Depalletize + singulate via computer vision · inbound cell = **1,700 cases/hour** · pallets broken into small case groups → vertical storage |
| Symbotic System: Store & Retrieve | w_rxqhM2MFE | **Tasking & routing software** plans and sequences work; orchestrates optimal picking order + route for the fleet · retrieved cases → **outbound lifts** → intelligent sequencing → outbound cells |
| Symbotic System: Outbound | v0PuvUGy1I0 | Palletization cells: **1,350 cases/hour** · density/stability-optimized pallets per store location |
| Symbotic: The Backbone of Commerce | mHff4z4IZoI | Overview film |
| Symbotic: Reimagine the Supply Chain | EAAV9JxdjF0 | Brand film — no tech numbers |

### Inbound cell — 5-stage breakdown (per Gemini video summary, timestamps from the video)

#### 1. Receive (0:05–0:10): inbound pallets brought in by forklift

#### 2. Depalletize (0:11–0:17): computer vision locates cases on the pallet, robotic arm de-stacks — QC + optimal unpacking

#### 3. Singulate (0:18–0:26): robots separate cases one by one onto the conveyor

#### 4. Orient & Align (0:27–0:36): each case oriented uniformly for downstream accuracy

#### 5. Store & Buffer (0:37–0:47): cases enter the vertical storage structure — max accessibility

### Store & Retrieve — flow breakdown (per Gemini video summary, timestamps from the video)

#### 1. Orchestration (0:00–0:40): order received -> the routing/planning software (the "brain") computes optimal routes and work sequencing for the whole fleet

#### 2. Retrieval (0:40–1:05): SymBots move inside the rack structure, hundreds in parallel without collisions — precise case retrieval

#### 3. Lift + sequencing (1:05–1:25): retrieved cases go to outbound lifts, which intelligently sequence them for palletizing

#### 4. Palletizing (1:25–1:35): sequenced cases reach outbound cells — a PAIR of palletizing robots coordinates to build store-optimized pallets

### Implications for Stow: the demo scene is inside the rack structure (not an open floor) · the orchestrator deserves visible presence in the demo (40% of their video is the brain) · deck scope ends at the outbound-lift handoff


## Implications for Stow

### The orchestrator concept in SPEC.md Mode 1 is Symbotic's "tasking & routing software" — adopt that name in interview language

### Ports on the transfer deck: slot-ports (storage faces) + outbound lift (vertical connection between tiers — confirms the multi-tier structure)

### KPI anchoring: demo reports moves/min alongside the real system's cell rates (1,700 in / 1,350 out) as scale context

### Inbound handoff: the deck's inbound edge receives cases AFTER the inbound cell's stage 5 (Store & Buffer) — the feed's arrival rate is a scaled-down 1,700 cases/cell/hour anchor

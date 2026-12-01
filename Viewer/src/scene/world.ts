import {
  AISLE_COUNT,
  CASE_INSET,
  CASE_SIZE,
  COLUMNS,
  DECK_CENTER_Z,
  DECK_Z0,
  LANE_W,
  LEVEL_COUNT,
  LEVEL_H,
  SLAB_T,
  SURFACE_LIFT,
  TIER_Y,
  X0,
  aisleX,
  columnZ,
  levelY,
} from './dimensions';

export type AisleId = string;
export type LevelId = string;
export type CaseId = string;
export type LiftId = string;
export type BotId = string;

export interface LevelEntity {
  id: LevelId;
  index: number;
  y: number;
}

export interface AisleEntity {
  id: AisleId;
  index: number;
  x: number;
}

export interface CaseEntity {
  id: CaseId;
  x: number;
  y: number;
  z: number;
  h: number;
  widthScale: number;
}

export interface LiftEntity {
  id: LiftId;
  x: number;
  z: number;
  height: number;
  platformY: number;
  loaded: boolean;
}

export interface BotEntity {
  id: BotId;
  name: string;
  x: number;
  y: number;
  z: number;
  yaw: number;
  lift: number;
  carrying: boolean;
}

export const LEVELS: LevelEntity[] = Array.from({ length: LEVEL_COUNT }, (_, index) => ({
  id: `L-${index + 1}`,
  index,
  y: levelY(index),
}));

export const AISLES: AisleEntity[] = Array.from({ length: AISLE_COUNT }, (_, index) => ({
  id: `A-${String(index + 1).padStart(2, '0')}`,
  index,
  x: aisleX(index),
}));

/** Deterministic PRNG so the same twin renders the same inventory every run. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seeded case occupancy: ~72% full, trayless, 10 mm apart. */
export const CASES: CaseEntity[] = (() => {
  const rng = mulberry32(0xc0ffee);
  const cases: CaseEntity[] = [];
  for (const level of LEVELS) {
    for (const aisle of AISLES) {
      for (const side of [-1, 1] as const) {
        for (let tier = 0; tier < TIER_Y.length; tier++) {
          for (let column = 0; column < COLUMNS; column++) {
            if (rng() > 0.72) continue;
            const h = CASE_SIZE.h * (0.82 + rng() * 0.18);
            cases.push({
              id: `${aisle.id}:${level.id}:${side === -1 ? 'W' : 'E'}:T${tier + 1}:c${column + 1}`,
              x: aisle.x + side * (LANE_W / 2 + CASE_INSET + CASE_SIZE.w / 2),
              y: level.y + TIER_Y[tier] + SLAB_T + h / 2 + SURFACE_LIFT,
              z: columnZ(column),
              h,
              widthScale: 0.92 + rng() * 0.08,
            });
          }
        }
      }
    }
  }
  return cases;
})();

const LIFT_TOP = LEVEL_COUNT * LEVEL_H + 0.9;

/** Bank of elevators connecting the levels, standing past the deck. */
export const LIFTS: LiftEntity[] = [1, 3, 5].map((aisleIndex, i) => ({
  id: `LIFT-${String(i + 1).padStart(2, '0')}`,
  x: aisleX(aisleIndex),
  z: DECK_Z0 - 1.0,
  height: LIFT_TOP,
  platformY: levelY(i) + 0.12,
  loaded: i !== 1,
}));

/** Shared fleet — robots belong to the structure, not to any one aisle. */
// lift 0/0.52/1 line up the carriage with tier surfaces (TIER_Y + SLAB_T).
export const BOTS: BotEntity[] = [
  { id: 'sym-01', name: 'SYM 01', x: aisleX(2), y: levelY(0), z: columnZ(4), yaw: 0, lift: 0.52, carrying: true },
  { id: 'sym-02', name: 'SYM 02', x: aisleX(5), y: levelY(0), z: columnZ(11), yaw: Math.PI, lift: 0, carrying: false },
  { id: 'sym-03', name: 'SYM 03', x: aisleX(4), y: levelY(1), z: columnZ(10), yaw: 0, lift: 0.52, carrying: true },
  { id: 'sym-04', name: 'SYM 04', x: aisleX(1), y: levelY(0), z: DECK_CENTER_Z, yaw: Math.PI / 2, lift: 0, carrying: false },
  { id: 'sym-05', name: 'SYM 05', x: aisleX(6), y: levelY(2), z: columnZ(6), yaw: Math.PI, lift: 1, carrying: false },
];

export interface PortEntity {
  id: string;
  kind: 'inbound' | 'outbound';
  x: number;
  z: number;
}

/** Inbound singulation cell and outbound pallet-build station flank the deck. */
export const PORTS: PortEntity[] = [
  { id: 'IP-01', kind: 'inbound', x: X0 + 1.0, z: DECK_Z0 - 1.0 },
  { id: 'OP-01', kind: 'outbound', x: -X0 - 1.0, z: DECK_Z0 - 1.0 },
];

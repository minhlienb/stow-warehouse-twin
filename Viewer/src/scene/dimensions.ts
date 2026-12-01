/** Storage grid modelled on the Symbotic structure: levels, transfer deck, robot aisles, lifts. */

export const LEVEL_COUNT = 3;
export const LEVEL_H = 2.6;

/** Robot aisles run along z; the transfer deck spans x in front of them. */
export const AISLE_COUNT = 8;
export const LANE_W = 1.0;
export const SHELF_DEPTH = 0.62;
export const AISLE_PITCH = SHELF_DEPTH * 2 + LANE_W;
export const AISLE_LEN = 10;

/** Native cases, stored 10 mm apart with no trays. */
export const CASE_SIZE = { w: 0.45, d: 0.55, h: 0.3 };
export const CASE_GAP = 0.01;
export const CELL_PITCH = CASE_SIZE.d + CASE_GAP;
export const COLUMNS = Math.floor(AISLE_LEN / CELL_PITCH);

/** Shelf slab thickness; resting items sit at TIER_Y + SLAB_T. */
export const SLAB_T = 0.05;
/** Shelf surface heights within a level, relative to the level floor. */
export const TIER_Y = [0.06, 0.78, 1.5];

/** Horizontal gap between the lane edge and a stored case. */
export const CASE_INSET = 0.02;
/** Keeps resting objects just above the surface they sit on. */
export const SURFACE_LIFT = 0.01;

export const DECK_DEPTH = 2.6;
export const DECK_Z0 = -DECK_DEPTH;
export const DECK_CENTER_Z = DECK_Z0 / 2;

export const STRUCT_W = AISLE_COUNT * AISLE_PITCH;
export const X0 = -STRUCT_W / 2;

const COLUMN_OFFSET = (AISLE_LEN - COLUMNS * CELL_PITCH) / 2 + CELL_PITCH / 2;

/** Centre x of the lane of aisle index i. */
export function aisleX(i: number): number {
  return X0 + AISLE_PITCH * (i + 0.5);
}

/** Floor y of level index l. */
export function levelY(l: number): number {
  return LEVEL_H * l;
}

/** Centre z of cell column c along an aisle. */
export function columnZ(c: number): number {
  return COLUMN_OFFSET + c * CELL_PITCH;
}

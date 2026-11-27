export const DECK = { x: -0.5, z: 0.55, width: 5.4, depth: 1, height: 0.06 };

export const RACK = { x: 1.2, z: -0.85, half: 1.12, depth: 0.32, postHeight: 2.04 };

export const TIERS = [0.55, 1.17, 1.79];

export const PALLET = { width: 0.66, depth: 0.54, board: 0.07, top: 0.03 };

export const SHELF = { width: 0.92, depth: 0.62, thickness: 0.025 };

export const ARM = {
  x: 1.2,
  z: -0.05,
  l1: 1,
  l2: 0.9,
  shoulderY: 0.42,
  rest: { a1: -1.2, a2: 2.2, grip: -1 },
};

export const ROBOT = { x: -0.9, z: 0.55, body: [0.44, 0.2, 0.36] as const };

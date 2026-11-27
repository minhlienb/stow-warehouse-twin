export const DECK = { x: -0.5, z: 0.55, width: 5.4, depth: 1, height: 0.06 };

export const RACK = {
  x: 1.2,
  z: -0.85,
  half: 1.12,
  depth: 0.32,
  postHeight: 2.04,
  post: 0.07,
  beam: { height: 0.11, flange: 0.05 },
  shelf: 0.025,
  brace: 0.03,
  braceLevels: [0.2, 0.75, 1.3, 1.9],
};

export const TIERS = [0.55, 1.17, 1.79];

export const PALLET = {
  width: 0.66,
  depth: 0.54,
  board: 0.022,
  stringer: { height: 0.09, width: 0.05 },
  deckBoards: 5,
  bottomBoards: 3,
};

export const ARM = {
  x: 1.2,
  z: -0.05,
  l1: 1,
  l2: 0.9,
  shoulderY: 0.42,
  rest: { a1: -1.2, a2: 2.2, grip: -1 },
};

export const ROBOT = { x: -0.9, z: 0.55, body: [0.44, 0.2, 0.36] as const };

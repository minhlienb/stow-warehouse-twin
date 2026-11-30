export const RACK = {
  x: 1.2,
  half: 1.12,
  depth: 0.32,
  postHeight: 2.04,
  post: 0.07,
  beam: { height: 0.11, flange: 0.05 },
  shelf: 0.025,
  brace: 0.03,
  braceLevels: [0.2, 0.75, 1.3, 1.9],
};

/** Rack centres: aisle = bot width plus 5 cm clearance per side. */
export const RACK_Z = [-(RACK.depth + 0.37), RACK.depth + 0.37];

export const TIERS = [0.55, 1.17, 1.79];

export const PALLET = {
  width: 0.66,
  depth: 0.54,
  board: 0.022,
  stringer: { height: 0.09, width: 0.05 },
  deckBoards: 5,
  bottomBoards: 3,
};

export const BOT = {
  x: RACK.x,
  z: 0,
  length: RACK.half * 2 * 0.8,
  width: RACK.depth * 2,
};

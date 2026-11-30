export type WheelSet = { x: number; z: number; radius: number; thickness: number };

export type BotDims = {
  body: { length: number; height: number; width: number };
  topPlate: { length: number; height: number; width: number; y: number };
  wheel: { front: WheelSet; rear: WheelSet };
  rail: { length: number; height: number; width: number; x: number; y: number; z: number };
  post: { size: number; height: number; x: number; y: number };
  head: { width: number; height: number; depth: number; x: number; y: number };
  led: { width: number; height: number; depth: number; x: number; y: number };
  plate: { width: number; height: number; x: number; y: number };
};

/** Builds every bot dimension from overall length and width; heights stay fixed. */
export function botDimsFor(length: number, width: number): BotDims {
  return {
    body: { length, height: 0.22, width },
    topPlate: { length: length * 0.92, height: 0.04, width: width * 0.9, y: 0.3 },
    wheel: {
      front: { x: length * 0.32, z: width * 0.55, radius: 0.1, thickness: 0.08 },
      rear: { x: length * 0.32, z: width * 0.55, radius: 0.1, thickness: 0.08 },
    },
    rail: { length: length * 0.7, height: 0.03, width: 0.08, x: length * 0.12, y: 0.335, z: width * 0.275 },
    post: { size: 0.04, height: 0.4, x: -length * 0.42, y: 0.5 },
    head: { width: 0.12, height: 0.06, depth: 0.1, x: -length * 0.42, y: 0.73 },
    led: { width: 0.02, height: 0.04, depth: width * 0.625, x: length / 2 + 0.01, y: 0.2 },
    plate: { width: width * 0.875, height: width * 0.219, x: -(length / 2) - 0.002, y: 0.17 },
  };
}

export type WheelSet = { x: number; z: number; radius: number; thickness: number };

export type CartonSize = { width: number; height: number; depth: number };

export type BotDims = {
  body: { length: number; height: number; width: number };
  wheel: { front: WheelSet; rear: WheelSet };
  mast: { post: number; height: number; x: number; spread: number; bar: number };
  carriage: { width: number; depth: number; height: number; x: number };
  lift: { minY: number; maxY: number };
  carton: CartonSize;
  led: { width: number; height: number; depth: number; x: number; y: number };
  plate: { width: number; height: number; x: number; y: number };
};

/**
 * Builds a carton-lift bot from chassis length/width and the carton it carries.
 * The mast and carriage live at the front (+x): the fork plate slides vertically
 * between `lift.minY` and `lift.maxY`, and the carton rests on top of it.
 */
export function botDimsFor(length: number, width: number, carton: CartonSize): BotDims {
  const lift = { minY: 0.1, maxY: 1.6 };
  return {
    body: { length, height: 0.16, width },
    wheel: {
      front: { x: length * 0.3, z: width * 0.5, radius: 0.06, thickness: 0.05 },
      rear: { x: length * 0.3, z: width * 0.5, radius: 0.06, thickness: 0.05 },
    },
    mast: {
      post: 0.05,
      height: lift.maxY + carton.height + 0.25,
      x: length * 0.34,
      spread: width * 0.86,
      bar: 0.06,
    },
    carriage: {
      width: Math.min(carton.width + 0.14, width * 0.96),
      depth: carton.depth + 0.12,
      height: 0.03,
      x: length * 0.34,
    },
    lift,
    carton,
    led: { width: 0.02, height: 0.04, depth: width * 0.6, x: length / 2 + 0.01, y: 0.14 },
    plate: { width: width * 0.8, height: width * 0.2, x: -(length / 2) - 0.002, y: 0.1 },
  };
}

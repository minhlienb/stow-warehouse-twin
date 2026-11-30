import { MATERIALS } from './materials';
import { PALLET, RACK, TIERS } from './dimensions';

type Point = [number, number];

/** One bar between two points in a rack's side plane, angled to fit. */
function Strut({ x, z, from, to, size }: { x: number; z: number; from: Point; to: Point; size: number }) {
  const dy = to[0] - from[0];
  const dz = to[1] - from[1];
  return (
    <mesh
      position={[x, (from[0] + to[0]) / 2, z + (from[1] + to[1]) / 2]}
      rotation={[Math.atan2(-dy, dz), 0, 0]}
      castShadow
      material={MATERIALS.rackFrame}
    >
      <boxGeometry args={[size, size, Math.hypot(dy, dz)]} />
    </mesh>
  );
}

/** One pallet sitting on the beam pair of a tier. */
function Pallet({ y, z }: { y: number; z: number }) {
  const { width, depth, board, stringer, deckBoards, bottomBoards } = PALLET;
  const boardWidth = (width / deckBoards) * 0.86;
  const stringerZ = [-depth / 2 + stringer.width, 0, depth / 2 - stringer.width];
  const deckY = board + stringer.height + board / 2;
  const bottomZ = [-depth / 2 + 0.05, 0, depth / 2 - 0.05].slice(0, bottomBoards);

  return (
    <group position={[RACK.x, y, z]}>
      {bottomZ.map((offset) => (
        <mesh key={`b-${offset}`} position={[0, board / 2, offset]} material={MATERIALS.woodEdge}>
          <boxGeometry args={[width, board, 0.07]} />
        </mesh>
      ))}
      {stringerZ.map((offset) => (
        <mesh key={`s-${offset}`} position={[0, board + stringer.height / 2, offset]} castShadow material={MATERIALS.wood}>
          <boxGeometry args={[width, stringer.height, stringer.width]} />
        </mesh>
      ))}
      {Array.from({ length: deckBoards }).map((_, index) => (
        <mesh
          key={`d-${index}`}
          position={[-width / 2 + (width / deckBoards) * (index + 0.5), deckY, 0]}
          castShadow
          material={MATERIALS.wood}
        >
          <boxGeometry args={[boardWidth, board, depth]} />
        </mesh>
      ))}
    </group>
  );
}

/** Pallet rack: braced upright frames, beam pairs, shelf surfaces and pallets. */
export function Rack({ z }: { z: number }) {
  const sides = [RACK.x - RACK.half, RACK.x + RACK.half];
  const back = -RACK.depth;
  const front = RACK.depth;

  return (
    <group position={[0, 0, z]}>
      {sides.map((x) => (
        <group key={x}>
          {[back, front].map((offset) => (
            <mesh key={offset} position={[x, RACK.postHeight / 2, offset]} castShadow material={MATERIALS.rackFrame}>
              <boxGeometry args={[RACK.post, RACK.postHeight, RACK.post]} />
            </mesh>
          ))}
          {RACK.braceLevels.map((y) => (
            <Strut key={`h-${y}`} x={x} z={0} from={[y, back]} to={[y, front]} size={RACK.brace} />
          ))}
          {RACK.braceLevels.slice(0, -1).map((y, index) => {
            const next = RACK.braceLevels[index + 1];
            const flip = index % 2 === 0;
            return (
              <Strut
                key={`d-${y}`}
                x={x}
                z={0}
                from={[y, flip ? back : front]}
                to={[next, flip ? front : back]}
                size={RACK.brace}
              />
            );
          })}
        </group>
      ))}

      {TIERS.map((y) => (
        <group key={y}>
          {[back, front].map((offset) => (
            <mesh
              key={offset}
              position={[RACK.x, y - RACK.beam.height / 2, offset]}
              castShadow
              material={MATERIALS.rackFrame}
            >
              <boxGeometry args={[RACK.half * 2 + 0.12, RACK.beam.height, RACK.beam.flange]} />
            </mesh>
          ))}
          <mesh position={[RACK.x, y + RACK.shelf / 2, 0]} castShadow receiveShadow material={MATERIALS.rackShelf}>
            <boxGeometry args={[RACK.half * 2, RACK.shelf, RACK.depth * 2]} />
          </mesh>
          <Pallet y={y + RACK.shelf} z={0} />
        </group>
      ))}
    </group>
  );
}

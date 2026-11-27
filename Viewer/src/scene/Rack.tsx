import { MATERIALS } from './materials';
import { PALLET, RACK, TIERS } from './dimensions';

type Point = [number, number];

/** One bar between two points in the rack's side plane, angled to fit. */
function Strut({ x, from, to, size }: { x: number; from: Point; to: Point; size: number }) {
  const dy = to[0] - from[0];
  const dz = to[1] - from[1];
  return (
    <mesh
      position={[x, (from[0] + to[0]) / 2, (from[1] + to[1]) / 2]}
      rotation={[Math.atan2(-dy, dz), 0, 0]}
      castShadow
      material={MATERIALS.rackFrame}
    >
      <boxGeometry args={[size, size, Math.hypot(dy, dz)]} />
    </mesh>
  );
}

/** One pallet sitting on the beam pair of a tier: bottom boards, stringers, deck boards. */
function Pallet({ y }: { y: number }) {
  const { width, depth, board, stringer, deckBoards, bottomBoards } = PALLET;
  const boardWidth = (width / deckBoards) * 0.86;
  const stringerZ = [-depth / 2 + stringer.width, 0, depth / 2 - stringer.width];
  const deckY = board + stringer.height + board / 2;
  const bottomZ = [-depth / 2 + 0.05, 0, depth / 2 - 0.05].slice(0, bottomBoards);

  return (
    <group position={[RACK.x, y, RACK.z]}>
      {bottomZ.map((z) => (
        <mesh key={`b-${z}`} position={[0, board / 2, z]} material={MATERIALS.woodEdge}>
          <boxGeometry args={[width, board, 0.07]} />
        </mesh>
      ))}
      {stringerZ.map((z) => (
        <mesh key={`s-${z}`} position={[0, board + stringer.height / 2, z]} castShadow material={MATERIALS.wood}>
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

/** Pallet rack: braced upright frames, beam pairs per tier, pallets resting on the beams. */
export function Rack() {
  const sides = [RACK.x - RACK.half, RACK.x + RACK.half];
  const back = RACK.z - RACK.depth;
  const front = RACK.z + RACK.depth;

  return (
    <group>
      {sides.map((x) => (
        <group key={x}>
          {[back, front].map((z) => (
            <mesh key={z} position={[x, RACK.postHeight / 2, z]} castShadow material={MATERIALS.rackFrame}>
              <boxGeometry args={[RACK.post, RACK.postHeight, RACK.post]} />
            </mesh>
          ))}
          {RACK.braceLevels.map((y) => (
            <Strut key={`h-${y}`} x={x} from={[y, back]} to={[y, front]} size={RACK.brace} />
          ))}
          {RACK.braceLevels.slice(0, -1).map((y, index) => {
            const next = RACK.braceLevels[index + 1];
            const flip = index % 2 === 0;
            return (
              <Strut
                key={`d-${y}`}
                x={x}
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
          {[back, front].map((z) => (
            <mesh
              key={z}
              position={[RACK.x, y - RACK.beam.height / 2, z]}
              castShadow
              material={MATERIALS.rackFrame}
            >
              <boxGeometry args={[RACK.half * 2 + 0.12, RACK.beam.height, RACK.beam.flange]} />
            </mesh>
          ))}
          <mesh position={[RACK.x, y + RACK.shelf / 2, RACK.z]} castShadow receiveShadow material={MATERIALS.rackShelf}>
            <boxGeometry args={[RACK.half * 2, RACK.shelf, RACK.depth * 2]} />
          </mesh>
          <Pallet y={y + RACK.shelf} />
        </group>
      ))}
    </group>
  );
}

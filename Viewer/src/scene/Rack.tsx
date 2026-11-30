import { MATERIALS } from './materials';
import { PALLET, RACK } from './dimensions';
import type { PalletEntity, RackEntity } from './world';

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
function Pallet({ pallet }: { pallet: PalletEntity }) {
  const { width, depth, board, stringer, deckBoards, bottomBoards } = PALLET;
  const boardWidth = (width / deckBoards) * 0.86;
  const stringerZ = [-depth / 2 + stringer.width, 0, depth / 2 - stringer.width];
  const deckY = board + stringer.height + board / 2;
  const bottomZ = [-depth / 2 + 0.05, 0, depth / 2 - 0.05].slice(0, bottomBoards);

  return (
    <group position={[RACK.x, pallet.y, 0]}>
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
export function Rack({ rack }: { rack: RackEntity }) {
  const sides = [RACK.x - RACK.half, RACK.x + RACK.half];
  const back = -RACK.depth;
  const front = RACK.depth;

  return (
    <group position={[0, 0, rack.z]}>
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

      {rack.pallets.map((pallet) => (
        <group key={pallet.id}>
          {[back, front].map((offset) => (
            <mesh
              key={offset}
              position={[RACK.x, pallet.y - RACK.beam.height / 2, offset]}
              castShadow
              material={MATERIALS.rackFrame}
            >
              <boxGeometry args={[RACK.half * 2 + 0.12, RACK.beam.height, RACK.beam.flange]} />
            </mesh>
          ))}
          <mesh position={[RACK.x, pallet.y + RACK.shelf / 2, 0]} castShadow receiveShadow material={MATERIALS.rackShelf}>
            <boxGeometry args={[RACK.half * 2, RACK.shelf, RACK.depth * 2]} />
          </mesh>
          <Pallet pallet={{ ...pallet, y: pallet.y + RACK.shelf }} />
        </group>
      ))}
    </group>
  );
}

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

/** One pallet sitting on the beam pair of a tier. */
function Pallet({ y }: { y: number }) {
  return (
    <group position={[RACK.x, y, RACK.z]}>
      <mesh position={[0, PALLET.board / 2, 0]} castShadow receiveShadow material={MATERIALS.wood}>
        <boxGeometry args={[PALLET.width, PALLET.board, PALLET.depth]} />
      </mesh>
      <mesh position={[0, PALLET.board + PALLET.top / 2, 0]} material={MATERIALS.woodEdge}>
        <boxGeometry args={[PALLET.width, PALLET.top, PALLET.depth]} />
      </mesh>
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
              material={MATERIALS.rackBeam}
            >
              <boxGeometry args={[RACK.half * 2 + 0.12, RACK.beam.height, RACK.beam.flange]} />
            </mesh>
          ))}
          <Pallet y={y} />
        </group>
      ))}
    </group>
  );
}

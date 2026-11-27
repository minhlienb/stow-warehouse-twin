import { MATERIALS } from './materials';
import { PALLET, RACK, SHELF, TIERS } from './dimensions';

/** One pallet resting on a rack tier. */
function Pallet({ y }: { y: number }) {
  return (
    <group position={[RACK.x, y - 0.08, RACK.z]}>
      <mesh castShadow receiveShadow material={MATERIALS.wood}>
        <boxGeometry args={[PALLET.width, PALLET.board, PALLET.depth]} />
      </mesh>
      <mesh position={[0, 0.05, 0]} material={MATERIALS.woodEdge}>
        <boxGeometry args={[PALLET.width, PALLET.top, PALLET.depth]} />
      </mesh>
    </group>
  );
}

/** Rack frame — four posts, a back beam and a shelf per tier, each carrying a pallet. */
export function Rack() {
  const posts = [RACK.x - RACK.half, RACK.x + RACK.half];
  const depths = [RACK.z - RACK.depth, RACK.z + RACK.depth];
  const back = RACK.z - RACK.depth;

  return (
    <group>
      {posts.map((x) =>
        depths.map((z) => (
          <mesh key={`${x}-${z}`} position={[x, RACK.postHeight / 2, z]} castShadow material={MATERIALS.steel}>
            <boxGeometry args={[0.07, RACK.postHeight, 0.07]} />
          </mesh>
        )),
      )}
      {TIERS.map((y) => (
        <group key={y}>
          <mesh position={[RACK.x, y - 0.115, RACK.z]} castShadow receiveShadow material={MATERIALS.shelf}>
            <boxGeometry args={[SHELF.width, SHELF.thickness, SHELF.depth]} />
          </mesh>
          <mesh position={[RACK.x, y - 0.09, back]} castShadow material={MATERIALS.steel}>
            <boxGeometry args={[RACK.half * 2, 0.05, 0.045]} />
          </mesh>
          <Pallet y={y} />
        </group>
      ))}
    </group>
  );
}

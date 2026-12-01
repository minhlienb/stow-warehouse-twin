import * as THREE from 'three';
import { AISLE_LEN, LANE_W, LEVEL_H, SHELF_DEPTH, SLAB_T, TIER_Y } from './dimensions';
import { MATERIALS } from './materials';
import { AISLES, LEVELS } from './world';

const TIER_SLAB = new THREE.BoxGeometry(SHELF_DEPTH, SLAB_T, AISLE_LEN);
const END_FRAME = new THREE.BoxGeometry(SHELF_DEPTH, LEVEL_H - 0.15, 0.1);
const BACK_PANEL = new THREE.BoxGeometry(0.05, LEVEL_H - 0.3, AISLE_LEN);

/** Shelf rows flanking every robot aisle: tier slabs, end frames, back panels. */
export function Aisles() {
  return (
    <group>
      {LEVELS.map((level) =>
        AISLES.map((aisle) => (
          <group key={`${level.id}:${aisle.id}`} position={[0, level.y, 0]}>
            {([-1, 1] as const).map((side) => {
              const x = aisle.x + side * (LANE_W / 2 + SHELF_DEPTH / 2);
              return (
                <group key={side} position={[x, 0, AISLE_LEN / 2]}>
                  {TIER_Y.map((y) => (
                    <mesh key={y} geometry={TIER_SLAB} material={MATERIALS.shelf} position={[0, y + SLAB_T / 2, 0]} receiveShadow />
                  ))}
                  <mesh geometry={BACK_PANEL} material={MATERIALS.frame} position={[side * (SHELF_DEPTH / 2 + 0.025), (LEVEL_H - 0.3) / 2, 0]} castShadow />
                  {[AISLE_LEN / 2, -AISLE_LEN / 2].map((z) => (
                    <mesh key={z} geometry={END_FRAME} material={MATERIALS.frame} position={[0, (LEVEL_H - 0.15) / 2, z]} castShadow />
                  ))}
                </group>
              );
            })}
          </group>
        )),
      )}
    </group>
  );
}

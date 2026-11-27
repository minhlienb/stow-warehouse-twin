import { ROBOT } from './dimensions';
import { MATERIALS } from './materials';

/** Single robot parked on the lane. */
export function Robot() {
  const [width, height, depth] = ROBOT.body;

  return (
    <group position={[ROBOT.x, 0, ROBOT.z]}>
      <mesh position={[0, height / 2 + 0.03, 0]} castShadow material={MATERIALS.robotBody}>
        <boxGeometry args={[width, height, depth]} />
      </mesh>
      <mesh position={[0, height + 0.05, 0]} castShadow material={MATERIALS.robotDeck}>
        <boxGeometry args={[0.3, 0.04, 0.24]} />
      </mesh>
      <mesh position={[0, 0.05, depth / 2 + 0.01]} castShadow material={MATERIALS.robotStripe}>
        <boxGeometry args={[0.36, 0.06, 0.02]} />
      </mesh>
    </group>
  );
}

import { ARM } from './dimensions';
import { MATERIALS } from './materials';

/** Two-link arm at rest: yawing base, shoulder, elbow and a vertical gripper. */
export function Arm() {
  const { l1, l2, rest } = ARM;

  return (
    <group position={[ARM.x, 0, ARM.z]}>
      <mesh position={[0, 0.09, 0]} castShadow receiveShadow material={MATERIALS.armBase}>
        <cylinderGeometry args={[0.16, 0.2, 0.18, 24]} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow material={MATERIALS.armLink}>
        <cylinderGeometry args={[0.11, 0.13, 0.24, 20]} />
      </mesh>
      <group position={[0, ARM.shoulderY, 0]} rotation={[rest.a1, 0, 0]}>
        <mesh position={[0, 0, l1 / 2]} castShadow material={MATERIALS.armLink}>
          <boxGeometry args={[0.1, 0.12, l1]} />
        </mesh>
        <group position={[0, 0, l1]} rotation={[rest.a2, 0, 0]}>
          <mesh castShadow material={MATERIALS.armJoint}>
            <sphereGeometry args={[0.075, 20, 20]} />
          </mesh>
          <mesh position={[0, 0, l2 / 2]} castShadow material={MATERIALS.armLink}>
            <boxGeometry args={[0.08, 0.1, l2]} />
          </mesh>
          <group position={[0, 0, l2]} rotation={[rest.grip, 0, 0]}>
            <mesh castShadow material={MATERIALS.armJoint}>
              <boxGeometry args={[0.16, 0.05, 0.12]} />
            </mesh>
            {[-0.09, 0.09].map((x) => (
              <mesh key={x} position={[x, -0.09, 0]} castShadow material={MATERIALS.armBase}>
                <boxGeometry args={[0.03, 0.18, 0.03]} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}

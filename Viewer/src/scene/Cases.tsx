import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { CASE_SIZE } from './dimensions';
import { MATERIALS } from './materials';
import { CASES } from './world';

const CASE_BOX = new THREE.BoxGeometry(CASE_SIZE.w, CASE_SIZE.h, CASE_SIZE.d);

/** Every stored case in one InstancedMesh — 1700+ cases, one draw call. */
export function Cases() {
  const mesh = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const target = mesh.current;
    if (!target) return;
    const rig = new THREE.Object3D();
    CASES.forEach((item, i) => {
      rig.position.set(item.x, item.y, item.z);
      rig.scale.set(item.widthScale, item.h / CASE_SIZE.h, 1);
      rig.updateMatrix();
      target.setMatrixAt(i, rig.matrix);
    });
    target.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh
      ref={mesh}
      args={[CASE_BOX, MATERIALS.caseKraft, CASES.length]}
      castShadow
      receiveShadow
    />
  );
}

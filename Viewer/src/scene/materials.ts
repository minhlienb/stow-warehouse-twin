import * as THREE from 'three';

/** Creates one standard material so meshes share GPU state instead of duplicating it. */
function mat(color: string, roughness: number, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

export const MATERIALS = {
  rackFrame: mat('#3d4a57', 0.55, 0.4),
  rackShelf: mat('#aeb6bf', 0.7, 0.25),
  wood: mat('#b48a57', 0.85),
  woodEdge: mat('#9a7444', 0.9),
  ground: mat('#dfe3e7', 1),
};

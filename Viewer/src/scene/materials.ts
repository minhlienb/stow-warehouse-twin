import * as THREE from 'three';

/** Creates one standard material so meshes share GPU state instead of duplicating it. */
function mat(color: string, roughness: number, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

export const MATERIALS = {
  steel: mat('#6f757d', 0.6, 0.35),
  rackFrame: mat('#3d4a57', 0.55, 0.4),
  rackBeam: mat('#c1702b', 0.55, 0.25),
  wood: mat('#b48a57', 0.85),
  woodEdge: mat('#9a7444', 0.9),
  deck: mat('#c9ced4', 0.85),
  ground: mat('#dfe3e7', 1),
  armBase: mat('#4a5058', 0.5, 0.4),
  armLink: mat('#3f444b', 0.45, 0.35),
  armJoint: mat('#2f343a', 0.4, 0.5),
  robotBody: mat('#2b3038', 0.55, 0.3),
  robotDeck: mat('#5b636d', 0.6),
  robotStripe: mat('#e8b53a', 0.5),
};

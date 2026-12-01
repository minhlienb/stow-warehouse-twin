import * as THREE from 'three';

/** Creates one standard material so meshes share GPU state instead of duplicating it. */
function mat(color: string, roughness: number, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

export const MATERIALS = {
  ground: mat('#dfe3e7', 1),
  deckPlate: mat('#8f9aa4', 0.6, 0.3),
  shelf: mat('#9aa4ad', 0.7, 0.25),
  frame: mat('#3d4a57', 0.55, 0.4),
  caseKraft: mat('#bd8f5e', 0.92),
  bot: mat('#2f3b47', 0.5, 0.35),
  botTop: mat('#e9edf1', 0.8),
  botLight: mat('#e0a83c', 0.45),
  charge: mat('#c9d0d6', 0.9),
  port: mat('#5b6570', 0.6, 0.2),
};

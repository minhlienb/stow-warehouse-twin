import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type View = 'overview' | 'top' | 'deck';

export type Preset = {
  label: string;
  ortho: boolean;
  position: [number, number, number];
  target: [number, number, number];
};

export const VIEWS: Record<View, Preset> = {
  overview: {
    label: 'Overview',
    ortho: false,
    position: [4.2, 3.4, 5.2],
    target: [0.2, 0.9, -0.2],
  },
  top: {
    label: 'Top (ortho)',
    ortho: true,
    position: [0, 8, -0.08],
    target: [0, 0, -0.08],
  },
  deck: {
    label: 'Deck',
    ortho: false,
    position: [3.6, 1.4, 3.5],
    target: [0.3, 0.75, -0.55],
  },
};

export const ORDER: View[] = ['overview', 'top', 'deck'];

export type Cameras = {
  persp: THREE.PerspectiveCamera;
  ortho: THREE.OrthographicCamera;
  controls: OrbitControls;
};

/** Builds both cameras and the orbit controls once per canvas. */
export function createCameras(domElement: HTMLElement): Cameras {
  const controls = new OrbitControls(new THREE.PerspectiveCamera(), domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 0.8;
  controls.maxDistance = 14;
  controls.maxPolarAngle = Math.PI / 2 - 0.02;

  return {
    persp: new THREE.PerspectiveCamera(45, 1, 0.05, 100),
    ortho: new THREE.OrthographicCamera(-1, 1, 1, -1, 0.05, 100),
    controls,
  };
}

/** Points the camera rig at one preset and returns the camera that is now active. */
export function applyPreset(cams: Cameras, preset: Preset, aspect: number) {
  const { persp, ortho, controls } = cams;
  const active = preset.ortho ? ortho : persp;

  if (preset.ortho) {
    const half = Math.max(1.2, 2.7 / aspect);
    ortho.up.set(0, 0, -1);
    ortho.left = -half * aspect;
    ortho.right = half * aspect;
    ortho.top = half;
    ortho.bottom = -half;
  } else {
    persp.up.set(0, 1, 0);
    persp.aspect = aspect;
  }

  controls.enableRotate = !preset.ortho;
  active.position.set(...preset.position);
  active.updateProjectionMatrix();
  controls.object = active as THREE.PerspectiveCamera;
  controls.target.set(...preset.target);
  controls.update();

  return active;
}

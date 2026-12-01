import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type View = 'overview' | 'top' | 'aisle';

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
    position: [-26, 20, 27],
    target: [0, 3, 2.5],
  },
  top: {
    label: 'Top (ortho)',
    ortho: true,
    position: [0, 30, 2.8],
    target: [0, 0, 2.8],
  },
  aisle: {
    label: 'Aisle (SymBot view)',
    ortho: false,
    position: [-3.2, 1.3, 2.0],
    target: [-2.2, 1.0, 5.0],
  },
};

export const ORDER: View[] = ['overview', 'top', 'aisle'];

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
  controls.minDistance = 0.25;
  controls.maxDistance = 160;
  controls.maxPolarAngle = Math.PI / 2 - 0.02;
  controls.minZoom = 0.1;
  controls.maxZoom = 8;

  return {
    persp: new THREE.PerspectiveCamera(45, 1, 0.05, 500),
    ortho: new THREE.OrthographicCamera(-1, 1, 1, -1, 0.05, 500),
    controls,
  };
}

/** Points the camera rig at one preset and returns the camera that is now active. */
export function applyPreset(cams: Cameras, preset: Preset, aspect: number) {
  const { persp, ortho, controls } = cams;
  const active = preset.ortho ? ortho : persp;

  if (preset.ortho) {
    const half = Math.max(8, 9.6 / aspect);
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

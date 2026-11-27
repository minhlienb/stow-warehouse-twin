import { useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { VIEWS, applyPreset, createCameras } from './presets';
import type { Cameras, View } from './presets';

/** Owns the cameras and orbit controls, swapping the active camera per view. */
export function CameraRig({ view }: { view: View }) {
  const { set, gl, size } = useThree();
  const [cams] = useState<Cameras>(() => createCameras(gl.domElement));

  useEffect(() => () => cams.controls.dispose(), [cams]);

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    set({ camera: applyPreset(cams, VIEWS[view], aspect) });
  }, [view, size, cams, set]);

  useFrame(() => cams.controls.update());

  return null;
}

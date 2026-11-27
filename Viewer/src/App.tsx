import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraRig } from './camera/CameraRig';
import type { View } from './camera/presets';
import { Scene } from './scene/Scene';
import { ViewSelect } from './ui/ViewSelect';

/** Shell: one canvas, one camera dropdown. */
export default function App() {
  const [view, setView] = useState<View>('overview');

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#e9ecef]">
      <ViewSelect value={view} onChange={setView} />
      <Canvas shadows dpr={[1, 2]}>
        <Scene shadows={view !== 'top'} />
        <CameraRig view={view} />
      </Canvas>
    </div>
  );
}

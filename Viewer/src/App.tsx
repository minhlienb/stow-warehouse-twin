import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { CameraRig } from './camera/CameraRig';
import type { View } from './camera/presets';
import { Scene } from './scene/Scene';
import { ViewSelect } from './ui/ViewSelect';

/** Shell: one canvas, one camera dropdown, a pan hint that follows the Ctrl key. */
export default function App() {
  const [view, setView] = useState<View>('overview');
  const [ctrlHeld, setCtrlHeld] = useState(false);
  const [dragging, setDragging] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (el) el.style.cursor = ctrlHeld ? (dragging ? 'grabbing' : 'grab') : '';
  }, [ctrlHeld, dragging]);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.key === 'Control') setCtrlHeld(true);
    };
    const up = (event: KeyboardEvent) => {
      if (event.key === 'Control') {
        setCtrlHeld(false);
        setDragging(false);
      }
    };
    const reset = () => {
      setCtrlHeld(false);
      setDragging(false);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', reset);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', reset);
    };
  }, []);

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#e9ecef]">
      <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
        <ViewSelect value={view} onChange={setView} />
        <span
          className={`rounded-lg border px-2.5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] backdrop-blur ${
            ctrlHeld
              ? 'border-[#3b82f6] bg-[#3b82f6] text-white'
              : 'border-[#d3d8dd] bg-white/90 text-[#6b737c]'
          }`}
        >
          Ctrl = Drag
        </span>
      </div>
      <Canvas
        ref={canvasRef}
        shadows
        dpr={[1, 2]}
        onPointerDown={(event) => {
          if (ctrlHeld && event.button === 0) setDragging(true);
        }}
        onPointerUp={() => setDragging(false)}
      >
        <Scene shadows={view !== 'top'} />
        <CameraRig view={view} />
      </Canvas>
    </div>
  );
}

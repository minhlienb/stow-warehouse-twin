import { MATERIALS } from './materials';
import { BOTS } from './world';
import { Aisles } from './Aisles';
import { Cases } from './Cases';
import { Decks, Lifts, Ports } from './Structure';
import { SymBots } from './SymBots';

/** World: a Symbotic-style structure — levels, transfer decks, robot aisles, lifts, shared fleet. */
export function Scene({ shadows }: { shadows: boolean }) {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#8d97a1', 1.05]} />
      <directionalLight
        position={[16, 22, 8]}
        intensity={1.7}
        castShadow={shadows}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-10}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.13, 2]} receiveShadow material={MATERIALS.ground}>
        <planeGeometry args={[60, 60]} />
      </mesh>

      <Decks />
      <Aisles />
      <Cases />
      <Lifts />
      <Ports />
      <SymBots bots={BOTS} />
    </>
  );
}

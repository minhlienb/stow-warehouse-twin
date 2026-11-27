import { DECK } from './dimensions';
import { MATERIALS } from './materials';
import { Arm } from './Arm';
import { Rack } from './Rack';
import { Robot } from './Robot';

/** World: lights, ground, deck and the three static entities. */
export function Scene({ shadows }: { shadows: boolean }) {
  return (
    <>
      <hemisphereLight args={['#ffffff', '#9aa3ad', 1.1]} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.8}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={MATERIALS.ground}>
        <planeGeometry args={[20, 20]} />
      </mesh>

      <mesh position={[DECK.x, DECK.height / 2, DECK.z]} receiveShadow material={MATERIALS.deck}>
        <boxGeometry args={[DECK.width, DECK.height, DECK.depth]} />
      </mesh>

      <Rack />
      <Arm />
      <Robot />
    </>
  );
}

import { BOTS, RACKS } from './world';
import { MATERIALS } from './materials';
import { Bot } from './Bot';
import { Rack } from './Rack';

/** World: lights, ground, two storage racks facing each other and the aisle between them. */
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

      {RACKS.map((rack) => (
        <Rack key={rack.id} rack={rack} />
      ))}
      {BOTS.map((bot) => (
        <Bot key={bot.id} bot={bot} />
      ))}
    </>
  );
}

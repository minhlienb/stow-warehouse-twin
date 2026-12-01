import * as THREE from 'three';
import { CASE_SIZE, SURFACE_LIFT } from './dimensions';
import { MATERIALS } from './materials';
import type { BotEntity } from './world';

const BODY = new THREE.BoxGeometry(0.5, 0.16, 0.72);
const TOP = new THREE.BoxGeometry(0.34, 0.03, 0.5);
const LIGHT = new THREE.BoxGeometry(0.08, 0.05, 0.08);
const CARRIED = new THREE.BoxGeometry(CASE_SIZE.w, CASE_SIZE.h, CASE_SIZE.d);

/** One SymBot-style flat robot: low body, top plate, underpick fork with an optional case. */
function SymBot({ bot }: { bot: BotEntity }) {
  return (
    <group position={[bot.x, bot.y + SURFACE_LIFT, bot.z]} rotation={[0, bot.yaw, 0]}>
      <mesh geometry={BODY} material={MATERIALS.bot} position={[0, 0.09, 0]} castShadow />
      <mesh geometry={TOP} material={MATERIALS.botTop} position={[0, 0.185, -0.05]} castShadow />
      <mesh geometry={LIGHT} material={MATERIALS.botLight} position={[0, 0.21, -0.28]} />
      {bot.carrying && (
        <mesh geometry={CARRIED} material={MATERIALS.caseKraft} position={[0, 0.2 + CASE_SIZE.h / 2 + 0.02, 0.16]} castShadow />
      )}
    </group>
  );
}

/** Shared fleet positions straight from the registry. */
export function SymBots({ bots }: { bots: BotEntity[] }) {
  return (
    <group>
      {bots.map((bot) => (
        <SymBot key={bot.id} bot={bot} />
      ))}
    </group>
  );
}

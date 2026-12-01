import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CASE_SIZE, SURFACE_LIFT } from './dimensions';
import { MobileBot } from './mobilebot/MobileBot';
import type { BotDims } from './mobilebot/botDims';
import { botDimsFor } from './mobilebot/botDims';
import type { BotEntity } from './world';

/** One SymBot chassis for the whole fleet: flat cart with a front lift mast. */
function useSymDims(): BotDims {
  return useMemo(
    () => botDimsFor(0.72, 0.5, { width: CASE_SIZE.w, height: CASE_SIZE.h, depth: CASE_SIZE.d }),
    [],
  );
}

function SymBot({ bot, dims }: { bot: BotEntity; dims: BotDims }) {
  const hostRef = useRef<THREE.Group>(null);
  const modelRef = useRef<MobileBot | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const model = new MobileBot({ entityId: bot.id, name: bot.name, dims });
    modelRef.current = model;
    host.add(model);
    return () => {
      host.remove(model);
      model.dispose();
      modelRef.current = null;
    };
  }, [bot.id, bot.name, dims]);

  useEffect(() => {
    const host = hostRef.current;
    const model = modelRef.current;
    if (!host || !model) return;
    host.position.set(bot.x, bot.y + SURFACE_LIFT, bot.z);
    host.rotation.y = bot.yaw - Math.PI / 2;
    model.lift01 = bot.lift;
    model.cartonVisible = bot.carrying;
  }, [bot]);

  return <group ref={hostRef} />;
}

/** Shared fleet positions straight from the registry. */
export function SymBots({ bots }: { bots: BotEntity[] }) {
  const dims = useSymDims();
  return (
    <group>
      {bots.map((bot) => (
        <SymBot key={bot.id} bot={bot} dims={dims} />
      ))}
    </group>
  );
}

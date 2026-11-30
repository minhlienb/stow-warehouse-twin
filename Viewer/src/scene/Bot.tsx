import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { MobileBot } from './mobilebot/MobileBot';
import { botDimsFor } from './mobilebot/botDims';
import { BOT } from './dimensions';
import type { BotEntity } from './world';

/** Places one identified bot model at its entity position. */
export function Bot({ bot }: { bot: BotEntity }) {
  const hostRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const model = new MobileBot({ entityId: bot.id, name: bot.label, dims: botDimsFor(BOT.length, BOT.width) });
    host.add(model);
    return () => {
      host.remove(model);
      model.dispose();
    };
  }, [bot]);

  return <group ref={hostRef} position={[bot.x, 0, bot.z]} />;
}

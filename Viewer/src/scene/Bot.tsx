import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { MobileBot } from './mobilebot/MobileBot';
import { botDimsFor } from './mobilebot/botDims';
import { BOT } from './dimensions';

/** The single storage bot, built from the shared MobileBot model. */
export function Bot() {
  const hostRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const bot = new MobileBot({ name: 'BOT 01', dims: botDimsFor(BOT.length, BOT.width) });
    host.add(bot);
    return () => {
      host.remove(bot);
      bot.dispose();
    };
  }, []);

  return <group ref={hostRef} position={[BOT.x, 0, BOT.z]} />;
}

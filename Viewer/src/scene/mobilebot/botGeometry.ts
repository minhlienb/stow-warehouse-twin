import * as THREE from 'three';
import type { BotDims } from './botDims';

const WHITE = 0xf2f2f0;
const DARK = 0x222220;
const GREY = 0x9a9a96;

interface Part {
  geo: THREE.BufferGeometry;
  x: number;
  y: number;
  z: number;
  color: number;
}

/** Merges indexed geometries into one buffer with per-vertex colours. */
function mergeColored(parts: readonly Part[]): THREE.BufferGeometry {
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const idx: number[] = [];
  let offset = 0;
  for (const part of parts) {
    const g = part.geo.clone().translate(part.x, part.y, part.z);
    const index = g.getIndex();
    if (!index) throw new Error('mergeColored needs indexed geometries');
    const p = g.getAttribute('position');
    const n = g.getAttribute('normal');
    const c = new THREE.Color(part.color);
    for (let i = 0; i < p.count; i++) {
      pos.push(p.getX(i), p.getY(i), p.getZ(i));
      nor.push(n.getX(i), n.getY(i), n.getZ(i));
      col.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < index.count; i++) idx.push(index.getX(i) + offset);
    offset += p.count;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  out.setIndex(idx);
  return out;
}

/**
 * Builds the static chassis (merged, coloured), the two parts that must move or
 * toggle independently — carriage plate and carton — plus led and name plate.
 */
export function createBotGeometries(dims: BotDims) {
  const { body, wheel, mast, carriage, carton, led, plate } = dims;
  const sources: THREE.BufferGeometry[] = [];
  const track = <T extends THREE.BufferGeometry>(g: T): T => {
    sources.push(g);
    return g;
  };
  const wheelGeo = track(
    new THREE.CylinderGeometry(wheel.front.radius, wheel.front.radius, wheel.front.thickness, 24).rotateX(Math.PI / 2),
  );
  const postGeo = track(new THREE.BoxGeometry(mast.post, mast.height, mast.post));

  const merged = mergeColored([
    {
      geo: track(new THREE.BoxGeometry(body.length, body.height, body.width)),
      x: 0,
      y: wheel.front.radius + 0.02 + body.height / 2,
      z: 0,
      color: WHITE,
    },
    { geo: wheelGeo, x: wheel.front.x, y: wheel.front.radius, z: -wheel.front.z, color: DARK },
    { geo: wheelGeo, x: wheel.front.x, y: wheel.front.radius, z: wheel.front.z, color: DARK },
    { geo: wheelGeo, x: -wheel.rear.x, y: wheel.rear.radius, z: -wheel.rear.z, color: DARK },
    { geo: wheelGeo, x: -wheel.rear.x, y: wheel.rear.radius, z: wheel.rear.z, color: DARK },
    { geo: postGeo, x: mast.x, y: mast.height / 2, z: -mast.spread / 2, color: GREY },
    { geo: postGeo, x: mast.x, y: mast.height / 2, z: mast.spread / 2, color: GREY },
    {
      geo: track(new THREE.BoxGeometry(mast.post, mast.bar, mast.spread + mast.post)),
      x: mast.x,
      y: mast.height - mast.bar / 2,
      z: 0,
      color: GREY,
    },
  ]);
  sources.forEach((g) => g.dispose());

  return {
    merged,
    carriage: new THREE.BoxGeometry(carriage.depth, carriage.height, carriage.width),
    carton: new THREE.BoxGeometry(carton.depth, carton.height, carton.width),
    led: new THREE.BoxGeometry(led.width, led.height, led.depth),
    plate: new THREE.PlaneGeometry(plate.width, plate.height),
  };
}

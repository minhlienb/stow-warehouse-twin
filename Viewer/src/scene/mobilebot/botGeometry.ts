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

/** Builds the three bot geometries: merged body, status light and name plate. */
export function createBotGeometries(dims: BotDims) {
  const { body, topPlate, wheel, rail, post, head, led, plate } = dims;
  const sources: THREE.BufferGeometry[] = [];
  const track = <T extends THREE.BufferGeometry>(g: T): T => {
    sources.push(g);
    return g;
  };
  const frontWheel = track(
    new THREE.CylinderGeometry(wheel.front.radius, wheel.front.radius, wheel.front.thickness, 24).rotateX(Math.PI / 2),
  );
  const rearWheel = track(
    new THREE.CylinderGeometry(wheel.rear.radius, wheel.rear.radius, wheel.rear.thickness, 24).rotateX(Math.PI / 2),
  );
  const railGeo = track(new THREE.BoxGeometry(rail.length, rail.height, rail.width));

  const merged = mergeColored([
    { geo: track(new THREE.BoxGeometry(body.length, body.height, body.width)), x: 0, y: 0.17, z: 0, color: WHITE },
    { geo: track(new THREE.BoxGeometry(topPlate.length, topPlate.height, topPlate.width)), x: 0, y: topPlate.y, z: 0, color: DARK },
    { geo: frontWheel, x: wheel.front.x, y: wheel.front.radius, z: -wheel.front.z, color: DARK },
    { geo: frontWheel, x: wheel.front.x, y: wheel.front.radius, z: wheel.front.z, color: DARK },
    { geo: rearWheel, x: -wheel.rear.x, y: wheel.rear.radius, z: -wheel.rear.z, color: DARK },
    { geo: rearWheel, x: -wheel.rear.x, y: wheel.rear.radius, z: wheel.rear.z, color: DARK },
    { geo: railGeo, x: rail.x, y: rail.y, z: -rail.z, color: GREY },
    { geo: railGeo, x: rail.x, y: rail.y, z: rail.z, color: GREY },
    { geo: track(new THREE.BoxGeometry(post.size, post.height, post.size)), x: post.x, y: post.y, z: 0, color: DARK },
    { geo: track(new THREE.BoxGeometry(head.width, head.height, head.depth)), x: head.x, y: head.y, z: 0, color: DARK },
  ]);
  sources.forEach((g) => g.dispose());

  return {
    merged,
    led: new THREE.BoxGeometry(led.width, led.height, led.depth),
    plate: new THREE.PlaneGeometry(plate.width, plate.height),
  };
}

import * as THREE from 'three';
import type { BotDims } from './botDims';
import { createBotGeometries } from './botGeometry';
import { createPlate, sanitize, type Plate } from './botPlate';

export type BotStatus = 'normal' | 'unknown' | 'stalled';

export const STATUS_STYLE: Record<BotStatus, { color: number; opacity: number }> = {
  normal: { color: 0x1d9e75, opacity: 1 },
  unknown: { color: 0x888780, opacity: 0.45 },
  stalled: { color: 0xe24b4a, opacity: 1 },
};

export interface MobileBotOptions {
  entityId: string;
  name?: string;
  status?: BotStatus;
  maxAnisotropy?: number;
  dims: BotDims;
}

/** Low mobile warehouse robot: merged body, status light and a rear name plate. */
export class MobileBot extends THREE.Group {
  readonly entityId: string;
  private readonly bodyMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  private readonly ledMat = new THREE.MeshBasicMaterial({ color: STATUS_STYLE.normal.color });
  private readonly plateMat: THREE.MeshBasicMaterial;
  private readonly plate: Plate;
  private readonly geometries: THREE.BufferGeometry[] = [];
  private text: string;
  private current: BotStatus = 'normal';

  constructor(opts: MobileBotOptions) {
    super();

    this.entityId = opts.entityId;
    const { merged, led, plate } = createBotGeometries(opts.dims);
    this.geometries.push(merged, led, plate);

    this.plate = createPlate(opts.maxAnisotropy ?? 1);
    this.plateMat = new THREE.MeshBasicMaterial({ map: this.plate.texture });

    const lightMesh = new THREE.Mesh(led, this.ledMat);
    lightMesh.position.set(opts.dims.led.x, opts.dims.led.y, 0);
    const plateMesh = new THREE.Mesh(plate, this.plateMat);
    plateMesh.position.set(opts.dims.plate.x, opts.dims.plate.y, 0);
    plateMesh.rotation.y = -Math.PI / 2;
    this.add(new THREE.Mesh(merged, this.bodyMat), lightMesh, plateMesh);

    this.text = sanitize(opts.name ?? 'BOT');
    this.plate.draw(this.text);
    this.status = opts.status ?? 'normal';
  }

  get plateText(): string {
    return this.text;
  }

  set plateText(value: string) {
    const clean = sanitize(value);
    if (clean === this.text) return;
    this.text = clean;
    this.plate.draw(clean);
  }

  get status(): BotStatus {
    return this.current;
  }

  set status(s: BotStatus) {
    this.current = s;
    const { color, opacity } = STATUS_STYLE[s];
    this.ledMat.color.setHex(color);
    for (const m of [this.bodyMat, this.ledMat, this.plateMat]) {
      m.transparent = opacity < 1;
      m.opacity = opacity;
      m.needsUpdate = true;
    }
  }

  /** Advances the stalled blink; other statuses are static. */
  update(timeMs: number): void {
    if (this.current !== 'stalled') return;
    this.ledMat.color
      .setHex(STATUS_STYLE.stalled.color)
      .multiplyScalar(0.35 + 0.65 * (0.5 + 0.5 * Math.sin(timeMs * 0.008)));
  }

  dispose(): void {
    this.geometries.forEach((g) => g.dispose());
    this.bodyMat.dispose();
    this.ledMat.dispose();
    this.plateMat.dispose();
    this.plate.texture.dispose();
  }
}

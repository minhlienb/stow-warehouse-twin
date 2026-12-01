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

/**
 * Warehouse robot with a front carton-lift mast: the carriage plate slides
 * vertically between lift.minY and lift.maxY; a carton sits on top of it.
 * `lift01` sets the lift position (0 = lowered, 1 = full mast height) and
 * `cartonVisible` toggles the payload, mirroring an underpick in progress.
 */
export class MobileBot extends THREE.Group {
  readonly entityId: string;
  readonly dims: BotDims;
  private readonly bodyMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  private readonly carriageMat = new THREE.MeshLambertMaterial({ color: 0x9a9a96 });
  private readonly cartonMat = new THREE.MeshLambertMaterial({ color: 0xbd8f5e });
  private readonly ledMat = new THREE.MeshBasicMaterial({ color: STATUS_STYLE.normal.color });
  private readonly plateMat: THREE.MeshBasicMaterial;
  private readonly plate: Plate;
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly carriage: THREE.Group;
  private readonly cartonMesh: THREE.Mesh;
  private text: string;
  private current: BotStatus = 'normal';
  private liftProgress = 0;

  constructor(opts: MobileBotOptions) {
    super();

    this.entityId = opts.entityId;
    this.dims = opts.dims;
    const { merged, carriage, carton, led, plate } = createBotGeometries(opts.dims);
    this.geometries.push(merged, carriage, carton, led, plate);

    this.plate = createPlate(opts.maxAnisotropy ?? 1);
    this.plateMat = new THREE.MeshBasicMaterial({ map: this.plate.texture });

    const lightMesh = new THREE.Mesh(led, this.ledMat);
    lightMesh.position.set(opts.dims.led.x, opts.dims.led.y, 0);
    const plateMesh = new THREE.Mesh(plate, this.plateMat);
    plateMesh.position.set(opts.dims.plate.x, opts.dims.plate.y, 0);
    plateMesh.rotation.y = -Math.PI / 2;

    this.carriage = new THREE.Group();
    this.carriage.position.set(opts.dims.mast.x, opts.dims.lift.minY, 0);
    const platform = new THREE.Mesh(carriage, this.carriageMat);
    platform.position.y = -opts.dims.carriage.height / 2;
    platform.castShadow = true;
    this.cartonMesh = new THREE.Mesh(carton, this.cartonMat);
    this.cartonMesh.position.y = opts.dims.carton.height / 2;
    this.cartonMesh.castShadow = true;
    this.cartonMesh.visible = false;
    this.carriage.add(platform, this.cartonMesh);

    this.add(new THREE.Mesh(merged, this.bodyMat), lightMesh, plateMesh, this.carriage);

    this.text = sanitize(opts.name ?? 'BOT');
    this.plate.draw(this.text);
    this.status = opts.status ?? 'normal';
  }

  /** Lift position 0..1 along the mast. */
  get lift01(): number {
    return this.liftProgress;
  }

  set lift01(t: number) {
    const clamped = Math.min(Math.max(t, 0), 1);
    this.liftProgress = clamped;
    const { minY, maxY } = this.dims.lift;
    this.carriage.position.y = minY + clamped * (maxY - minY);
  }

  get cartonVisible(): boolean {
    return this.cartonMesh.visible;
  }

  set cartonVisible(on: boolean) {
    this.cartonMesh.visible = on;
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
    for (const m of [this.bodyMat, this.carriageMat, this.cartonMat, this.ledMat, this.plateMat]) {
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
    this.carriageMat.dispose();
    this.cartonMat.dispose();
    this.ledMat.dispose();
    this.plateMat.dispose();
    this.plate.texture.dispose();
  }
}

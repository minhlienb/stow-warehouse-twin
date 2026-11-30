import * as THREE from 'three';

export const MAX_NAME_LENGTH = 12;

export type Plate = {
  texture: THREE.CanvasTexture;
  draw: (text: string) => void;
};

/** Trims a name to the plate width budget, falling back to "BOT". */
export function sanitize(raw: string): string {
  const clean = raw.trim().slice(0, MAX_NAME_LENGTH);
  return clean || 'BOT';
}

/** Creates the rear name plate texture and its redraw routine. */
export function createPlate(maxAnisotropy: number): Plate {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is not available');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;

  const draw = (text: string) => {
    ctx.fillStyle = '#222220';
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#f2f2f0';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 116);

    let size = 84;
    ctx.font = `bold ${size}px sans-serif`;
    while (ctx.measureText(text).width > 460 && size > 24) {
      size -= 4;
      ctx.font = `bold ${size}px sans-serif`;
    }
    ctx.fillStyle = '#f2f2f0';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 68);
    texture.needsUpdate = true;
  };

  return { texture, draw };
}

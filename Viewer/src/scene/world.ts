import { BOT, RACK_Z, TIERS } from './dimensions';

export type RackId = string;
export type PalletId = string;
export type BotId = string;

export interface PalletEntity {
  id: PalletId;
  tier: number;
  y: number;
}

export interface RackEntity {
  id: RackId;
  z: number;
  pallets: PalletEntity[];
}

export interface BotEntity {
  id: BotId;
  label: string;
  x: number;
  z: number;
}

/** Builds a rack entity with one identified pallet per tier. */
function rack(id: RackId, z: number): RackEntity {
  return {
    id,
    z,
    pallets: TIERS.map((y, index) => ({ id: `${id}:p${index + 1}`, tier: index + 1, y })),
  };
}

export const RACKS: RackEntity[] = [rack('rack-01', RACK_Z[0]), rack('rack-02', RACK_Z[1])];

export const BOTS: BotEntity[] = [{ id: 'bot-01', label: 'BOT 01', x: BOT.x, z: BOT.z }];

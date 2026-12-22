import type { Room, RoomType } from './types';

export interface RoomPlacement {
  room: Room;
  x: number;
  z: number;
  width: number;
  depth: number;
}

export function layoutRooms(
  rooms: Room[],
  footprintWidth: number,
  footprintDepth: number,
): RoomPlacement[] {
  const placements: RoomPlacement[] = [];
  let x = 0;
  let z = 0;
  let rowDepth = 0;
  for (const room of rooms) {
    const w = Math.min(room.width, footprintWidth);
    const d = Math.min(room.depth, footprintDepth);
    if (x > 0 && x + w > footprintWidth) {
      x = 0;
      z += rowDepth;
      rowDepth = 0;
    }
    placements.push({ room, x, z, width: w, depth: d });
    x += w;
    rowDepth = Math.max(rowDepth, d);
  }
  return placements;
}

export const ROOM_COLORS: Record<RoomType, string> = {
  living: '#4f9dd6',
  bedroom: '#8e6fc0',
  bathroom: '#4fb8a8',
  kitchen: '#d69a4f',
  other: '#9a9a9a',
};

export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  living: 'Living',
  bedroom: 'Bedroom',
  bathroom: 'Bathroom',
  kitchen: 'Kitchen',
  other: 'Other',
};

export const DEFAULT_ROOM_SIZE: Record<RoomType, { width: number; depth: number }> = {
  living: { width: 5, depth: 4 },
  bedroom: { width: 3.5, depth: 3 },
  bathroom: { width: 2.2, depth: 2.2 },
  kitchen: { width: 3, depth: 3 },
  other: { width: 2.5, depth: 2.5 },
};

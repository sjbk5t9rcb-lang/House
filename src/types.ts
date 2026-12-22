export type RoomType = 'living' | 'bedroom' | 'bathroom' | 'kitchen' | 'other';

export interface Room {
  id: string;
  name: string;
  type: RoomType;
  floor: number;
  width: number;
  depth: number;
}

export interface HouseParams {
  lotWidth: number;
  lotDepth: number;
  houseWidth: number;
  houseDepth: number;
  floors: number;
  floorHeight: number;
  frontSetback: number;
  rooms: Room[];
}

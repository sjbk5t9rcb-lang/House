import type { HouseParams, RoomType } from './types';

export interface DesignBrief {
  maxLotCoverage: number;
  maxFloors: number;
  maxBuildingHeight: number;
  minFloorHeight: number;
  maxFloorHeight: number;
  minSetbackFront: number;
  minSetbackBack: number;
  minSetbackSide: number;
  minRoomArea: Record<RoomType, number>;
  minRoomDimension: number;
}

export const DESIGN_BRIEF: DesignBrief = {
  maxLotCoverage: 0.4,
  maxFloors: 2,
  maxBuildingHeight: 6.5,
  minFloorHeight: 2.4,
  maxFloorHeight: 3.2,
  minSetbackFront: 5,
  minSetbackBack: 3,
  minSetbackSide: 2,
  minRoomArea: {
    living: 16,
    bedroom: 9,
    bathroom: 4.5,
    kitchen: 6,
    other: 4,
  },
  minRoomDimension: 2,
};

export interface ConstraintResult {
  id: string;
  label: string;
  required: string;
  actual: string;
  pass: boolean;
}

export function validateDesignBrief(
  p: HouseParams,
  brief: DesignBrief = DESIGN_BRIEF,
): ConstraintResult[] {
  const results: ConstraintResult[] = [];

  const lotArea = p.lotWidth * p.lotDepth;
  const footprint = p.houseWidth * p.houseDepth;
  const coverage = lotArea > 0 ? footprint / lotArea : Infinity;
  results.push({
    id: 'lot-coverage',
    label: 'Lot coverage',
    required: `<= ${brief.maxLotCoverage * 100}% of lot`,
    actual: `${(coverage * 100).toFixed(1)}%`,
    pass: coverage <= brief.maxLotCoverage,
  });

  results.push({
    id: 'floors',
    label: 'Number of floors',
    required: `1 to ${brief.maxFloors}`,
    actual: `${p.floors}`,
    pass: p.floors >= 1 && p.floors <= brief.maxFloors,
  });

  const height = p.floors * p.floorHeight;
  results.push({
    id: 'building-height',
    label: 'Building height',
    required: `<= ${brief.maxBuildingHeight} m`,
    actual: `${height.toFixed(2)} m`,
    pass: height <= brief.maxBuildingHeight,
  });

  results.push({
    id: 'floor-height',
    label: 'Floor height',
    required: `${brief.minFloorHeight} to ${brief.maxFloorHeight} m`,
    actual: `${p.floorHeight.toFixed(2)} m`,
    pass: p.floorHeight >= brief.minFloorHeight && p.floorHeight <= brief.maxFloorHeight,
  });

  const sideSetback = (p.lotWidth - p.houseWidth) / 2;
  const backSetback = p.lotDepth - p.houseDepth - p.frontSetback;
  results.push({
    id: 'setback-front',
    label: 'Front setback',
    required: `>= ${brief.minSetbackFront} m`,
    actual: `${p.frontSetback.toFixed(2)} m`,
    pass: p.frontSetback >= brief.minSetbackFront,
  });
  results.push({
    id: 'setback-back',
    label: 'Rear setback',
    required: `>= ${brief.minSetbackBack} m`,
    actual: `${backSetback.toFixed(2)} m`,
    pass: backSetback >= brief.minSetbackBack,
  });
  results.push({
    id: 'setback-side',
    label: 'Side setbacks (house centered)',
    required: `>= ${brief.minSetbackSide} m each`,
    actual: `${sideSetback.toFixed(2)} m each`,
    pass: sideSetback >= brief.minSetbackSide,
  });

  for (const room of p.rooms) {
    const area = room.width * room.depth;
    const minArea = brief.minRoomArea[room.type];
    results.push({
      id: `room-area-${room.id}`,
      label: `Room area: ${room.name}`,
      required: `>= ${minArea} m2 (${room.type})`,
      actual: `${area.toFixed(1)} m2`,
      pass: area >= minArea,
    });
    results.push({
      id: `room-dims-${room.id}`,
      label: `Room fit: ${room.name}`,
      required: `dims >= ${brief.minRoomDimension} m, fits on floor ${room.floor + 1}`,
      actual: `${room.width.toFixed(1)} x ${room.depth.toFixed(1)} m`,
      pass:
        room.width >= brief.minRoomDimension &&
        room.depth >= brief.minRoomDimension &&
        room.width <= p.houseWidth &&
        room.depth <= p.houseDepth &&
        room.floor >= 0 &&
        room.floor < p.floors,
    });
  }

  for (let f = 0; f < p.floors; f++) {
    const total = p.rooms
      .filter((r) => r.floor === f)
      .reduce((sum, r) => sum + r.width * r.depth, 0);
    if (total === 0) continue;
    results.push({
      id: `floor-area-${f}`,
      label: `Floor ${f + 1} total room area`,
      required: `<= ${footprint.toFixed(1)} m2 footprint`,
      actual: `${total.toFixed(1)} m2`,
      pass: total <= footprint,
    });
  }

  return results;
}

export const DEFAULT_PARAMS: HouseParams = {
  lotWidth: 20,
  lotDepth: 25,
  houseWidth: 10,
  houseDepth: 8,
  floors: 1,
  floorHeight: 2.8,
  frontSetback: 6,
  rooms: [
    { id: 'room-1', name: 'Living room', type: 'living', floor: 0, width: 5, depth: 4 },
    { id: 'room-2', name: 'Bedroom', type: 'bedroom', floor: 0, width: 3.5, depth: 3 },
    { id: 'room-3', name: 'Bathroom', type: 'bathroom', floor: 0, width: 2.2, depth: 2.2 },
  ],
};

import { useMemo, useState } from 'react';
import { ConstraintsPanel } from './components/ConstraintsPanel';
import { ControlsPanel } from './components/ControlsPanel';
import { HouseCanvas } from './components/HouseCanvas';
import { RoomPanel } from './components/RoomPanel';
import { DEFAULT_PARAMS, DESIGN_BRIEF, validateDesignBrief } from './constraints';
import { DEFAULT_ROOM_SIZE, ROOM_COLORS, ROOM_TYPE_LABELS } from './layout';
import type { HouseParams, Room, RoomType } from './types';

export default function App() {
  const [params, setParams] = useState<HouseParams>(DEFAULT_PARAMS);
  const results = useMemo(() => validateDesignBrief(params), [params]);
  const failures = results.filter((r) => !r.pass).length;

  const patch = (p: Partial<HouseParams>) => setParams((prev) => ({ ...prev, ...p }));

  const setFloors = (floors: number) =>
    setParams((prev) => ({
      ...prev,
      floors,
      rooms: prev.rooms.map((r) => ({ ...r, floor: Math.min(r.floor, floors - 1) })),
    }));

  const addRoom = (type: RoomType) =>
    setParams((prev) => ({
      ...prev,
      rooms: [
        ...prev.rooms,
        {
          id: `room-${Math.random().toString(36).slice(2, 9)}`,
          name: ROOM_TYPE_LABELS[type],
          type,
          floor: 0,
          ...DEFAULT_ROOM_SIZE[type],
        },
      ],
    }));

  const updateRoom = (id: string, roomPatch: Partial<Room>) =>
    setParams((prev) => ({
      ...prev,
      rooms: prev.rooms.map((r) => (r.id === id ? { ...r, ...roomPatch } : r)),
    }));

  const removeRoom = (id: string) =>
    setParams((prev) => ({ ...prev, rooms: prev.rooms.filter((r) => r.id !== id) }));

  return (
    <div className="app">
      <header className="app-header">
        <h1>3D House Builder</h1>
        <span className={failures === 0 ? 'summary pass' : 'summary fail'}>
          {failures === 0 ? 'Design brief compliant' : `${failures} violation(s)`}
        </span>
      </header>
      <div className="main">
        <aside className="panel panel-left">
          <ControlsPanel params={params} onPatch={patch} onFloorsChange={setFloors} />
          <RoomPanel
            rooms={params.rooms}
            floors={params.floors}
            onAdd={addRoom}
            onUpdate={updateRoom}
            onRemove={removeRoom}
          />
        </aside>
        <section className="canvas-wrap">
          <HouseCanvas params={params} />
          <div className="legend">
            {(Object.keys(ROOM_COLORS) as RoomType[]).map((type) => (
              <span key={type} className="legend-item">
                <span className="legend-swatch" style={{ background: ROOM_COLORS[type] }} />
                {ROOM_TYPE_LABELS[type]}
              </span>
            ))}
          </div>
        </section>
        <aside className="panel panel-right">
          <ConstraintsPanel results={results} brief={DESIGN_BRIEF} />
        </aside>
      </div>
    </div>
  );
}

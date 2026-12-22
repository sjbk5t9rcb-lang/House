import { DEFAULT_ROOM_SIZE, ROOM_TYPE_LABELS } from '../layout';
import type { Room, RoomType } from '../types';

interface RoomPanelProps {
  rooms: Room[];
  floors: number;
  onAdd: (type: RoomType) => void;
  onUpdate: (id: string, patch: Partial<Room>) => void;
  onRemove: (id: string) => void;
}

const ROOM_TYPES = Object.keys(ROOM_TYPE_LABELS) as RoomType[];

export function RoomPanel({ rooms, floors, onAdd, onUpdate, onRemove }: RoomPanelProps) {
  return (
    <section className="panel-section">
      <h2>Rooms</h2>
      <div className="add-room-row">
        {ROOM_TYPES.map((type) => (
          <button key={type} className="add-room" onClick={() => onAdd(type)}>
            + {ROOM_TYPE_LABELS[type]}
          </button>
        ))}
      </div>
      {rooms.length === 0 && <p className="hint">No rooms yet. Add one above.</p>}
      {rooms.map((room) => (
        <div key={room.id} className="room-row">
          <div className="room-row-top">
            <input
              className="room-name"
              type="text"
              value={room.name}
              onChange={(e) => onUpdate(room.id, { name: e.target.value })}
            />
            <button className="remove-room" title="Remove room" onClick={() => onRemove(room.id)}>
              ×
            </button>
          </div>
          <div className="room-row-fields">
            <select
              value={room.type}
              onChange={(e) => onUpdate(room.id, { type: e.target.value as RoomType })}
            >
              {ROOM_TYPES.map((type) => (
                <option key={type} value={type}>
                  {ROOM_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
            <select
              value={room.floor}
              onChange={(e) => onUpdate(room.id, { floor: Number(e.target.value) })}
            >
              {Array.from({ length: floors }, (_, f) => (
                <option key={f} value={f}>
                  Floor {f + 1}
                </option>
              ))}
            </select>
            <label className="room-dim">
              W
              <input
                type="number"
                value={room.width}
                min={0.5}
                max={40}
                step={0.1}
                onChange={(e) => onUpdate(room.id, { width: Number(e.target.value) })}
              />
            </label>
            <label className="room-dim">
              D
              <input
                type="number"
                value={room.depth}
                min={0.5}
                max={40}
                step={0.1}
                onChange={(e) => onUpdate(room.id, { depth: Number(e.target.value) })}
              />
            </label>
          </div>
        </div>
      ))}
      <p className="hint">
        New rooms use default sizes, e.g. bedroom {DEFAULT_ROOM_SIZE.bedroom.width} ×{' '}
        {DEFAULT_ROOM_SIZE.bedroom.depth} m. Minimum areas come from the design brief.
      </p>
    </section>
  );
}

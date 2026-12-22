import { Canvas } from '@react-three/fiber';
import { Edges, Html, OrbitControls } from '@react-three/drei';
import { DESIGN_BRIEF } from '../constraints';
import { layoutRooms, ROOM_COLORS } from '../layout';
import type { HouseParams } from '../types';

interface HouseCanvasProps {
  params: HouseParams;
}

export function HouseCanvas({ params }: HouseCanvasProps) {
  const {
    lotWidth,
    lotDepth,
    houseWidth,
    houseDepth,
    floors,
    floorHeight,
    frontSetback,
    rooms,
  } = params;

  const houseZ = -lotDepth / 2 + frontSetback + houseDepth / 2;
  const brief = DESIGN_BRIEF;
  const buildableWidth = lotWidth - 2 * brief.minSetbackSide;
  const buildableDepth = lotDepth - brief.minSetbackFront - brief.minSetbackBack;
  const buildableZ =
    -lotDepth / 2 + brief.minSetbackBack + buildableDepth / 2;
  const gridSize = Math.max(lotWidth, lotDepth) * 3;

  return (
    <Canvas camera={{ position: [18, 16, 18], fov: 45 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[12, 20, 8]} intensity={1.1} />
      <OrbitControls makeDefault target={[0, 1, 0]} />

      <gridHelper args={[gridSize, gridSize / 2, '#555566', '#33333d']} position={[0, 0.01, 0]} />

      {/* Lot */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[lotWidth, 0.2, lotDepth]} />
        <meshStandardMaterial color="#5d7a45" />
      </mesh>

      {/* Buildable envelope per design brief minimum setbacks */}
      <mesh position={[0, 0.03, buildableZ]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[buildableWidth, buildableDepth]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
      </mesh>

      {/* House floors */}
      {Array.from({ length: floors }, (_, f) => (
        <group key={f} position={[0, f * floorHeight, houseZ]}>
          <mesh position={[0, 0.06, 0]}>
            <boxGeometry args={[houseWidth, 0.12, houseDepth]} />
            <meshStandardMaterial color="#b8b8c0" />
            <Edges color="#77777f" />
          </mesh>
          <mesh position={[0, floorHeight / 2, 0]}>
            <boxGeometry args={[houseWidth, floorHeight, houseDepth]} />
            <meshStandardMaterial color="#dfe6ee" transparent opacity={0.08} />
            <Edges color="#9aa4b0" />
          </mesh>

          {/* Rooms on this floor as colored floor patches */}
          {layoutRooms(
            rooms.filter((r) => r.floor === f),
            houseWidth,
            houseDepth,
          ).map((p) => (
            <group
              key={p.room.id}
              position={[
                -houseWidth / 2 + p.x + p.width / 2,
                0.16,
                -houseDepth / 2 + p.z + p.depth / 2,
              ]}
            >
              <mesh>
                <boxGeometry args={[Math.max(p.width - 0.06, 0.1), 0.06, Math.max(p.depth - 0.06, 0.1)]} />
                <meshStandardMaterial color={ROOM_COLORS[p.room.type]} />
              </mesh>
              <Html position={[0, 0.35, 0]} distanceFactor={14} zIndexRange={[20, 0]}>
                <div className="room-label">{p.room.name}</div>
              </Html>
            </group>
          ))}
        </group>
      ))}
    </Canvas>
  );
}

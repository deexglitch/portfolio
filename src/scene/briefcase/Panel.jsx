import { COLORS } from '../../config/theme';

// A single flat piece of the case (a wall, a slab). Used by Base and Lid.
export default function Panel({ position, args, color = COLORS.wood, roughness = 0.4 }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} roughness={roughness} />
    </mesh>
  );
}

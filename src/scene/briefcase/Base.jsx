import { COLORS } from '../../config/theme';
import { W, D, H, T } from '../../config/dimensions';
import Panel from './Panel';

// The open tray: a bottom slab plus four walls.
export default function Base() {
  return (
    <group>
      <Panel position={[0, T / 2, 0]} args={[W, T, D]} />                      {/* bottom */}
      <Panel position={[0, H / 2, D / 2 - T / 2]} args={[W, H, T]} />          {/* front */}
      <Panel position={[0, H / 2, -D / 2 + T / 2]} args={[W, H, T]} />         {/* back */}
      <Panel position={[-W / 2 + T / 2, H / 2, 0]} args={[T, H, D - 2 * T]} /> {/* left */}
      <Panel position={[W / 2 - T / 2, H / 2, 0]} args={[T, H, D - 2 * T]} />  {/* right */}

      {/* front latch */}
      <mesh position={[0, H - 0.3, D / 2]} castShadow>
        <boxGeometry args={[1.4, 0.35, 0.3]} />
        <meshStandardMaterial color={COLORS.strap} roughness={0.3} />
      </mesh>
    </group>
  );
}

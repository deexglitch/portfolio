import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCursor } from '@react-three/drei';
import { MathUtils } from 'three';
import { COLORS } from '../../config/theme';
import { W, D, H, T, LID_H } from '../../config/dimensions';
import Panel from './Panel';

const OPEN_ANGLE = -Math.PI * 0.55; // negative = front edge lifts up

// The hollow, hinged lid.
// Local space: the origin is the hinge (top back edge of the tray). The lid
// extends +z toward the front and +y upward, and is open at the bottom.
export default function Lid({ open, onToggle }) {
  const pivot = useRef();
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  useFrame((_, delta) => {
    pivot.current.rotation.x = MathUtils.damp(
      pivot.current.rotation.x,
      open ? OPEN_ANGLE : 0,
      4,
      delta
    );
  });

  const lid = { color: COLORS.lid, roughness: 0.3 };

  return (
    <group
      ref={pivot}
      position={[0, H, -D / 2]}
      onClick={(e) => { e.stopPropagation(); onToggle(); }}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* shell: top, front, back, left, right */}
      <Panel {...lid} position={[0, LID_H - T / 2, D / 2]} args={[W, T, D]} />
      <Panel {...lid} position={[0, LID_H / 2, D - T / 2]} args={[W, LID_H, T]} />
      <Panel {...lid} position={[0, LID_H / 2, T / 2]} args={[W, LID_H, T]} />
      <Panel {...lid} position={[-W / 2 + T / 2, LID_H / 2, D / 2]} args={[T, LID_H, D - 2 * T]} />
      <Panel {...lid} position={[W / 2 - T / 2, LID_H / 2, D / 2]} args={[T, LID_H, D - 2 * T]} />

      {/* inner lining: where the document pockets will mount */}
      <mesh position={[0, LID_H - T - 0.01, D / 2]} receiveShadow>
        <boxGeometry args={[W - 2 * T, 0.02, D - 2 * T]} />
        <meshStandardMaterial color={COLORS.lining} roughness={0.9} />
      </mesh>

      {/* straps: a band over the top and a tab down the front */}
      {[-W / 4, W / 4].map((x) => (
        <group key={x}>
          <mesh position={[x, LID_H + 0.03, D / 2]} castShadow>
            <boxGeometry args={[0.4, 0.06, D + 0.1]} />
            <meshStandardMaterial color={COLORS.strap} roughness={0.3} />
          </mesh>
          <mesh position={[x, LID_H / 2, D + 0.03]} castShadow>
            <boxGeometry args={[0.4, LID_H, 0.06]} />
            <meshStandardMaterial color={COLORS.strap} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* light that rides with the lid so its inside glows when opened */}
      <pointLight
        position={[0, LID_H * 0.4, D / 2]}
        intensity={open ? 3 : 0}
        color={COLORS.glow}
        distance={8}
      />
    </group>
  );
}

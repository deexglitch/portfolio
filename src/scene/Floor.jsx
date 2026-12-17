import { COLORS } from '../config/theme';

export default function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color={COLORS.floor} />
    </mesh>
  );
}

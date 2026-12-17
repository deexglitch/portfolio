import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { COLORS } from '../config/theme';
import Lights from './Lights';
import Floor from './Floor';
import Briefcase from './briefcase/Briefcase';

// Everything inside the 3D canvas: camera, background, lights, objects.
export default function Scene({ onSelectTrinket }) {
  return (
    <Canvas shadows camera={{ position: [7, 5, 9], fov: 45 }}>
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 14, 32]} />

      <Lights />
      <Briefcase onSelectTrinket={onSelectTrinket} />
      <Floor />

      <OrbitControls target={[0, 1, 0]} maxPolarAngle={Math.PI / 2 - 0.05} />
    </Canvas>
  );
}

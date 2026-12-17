import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function TrinketBox() {
  return (
    <group> // bundles meshes to move/rotate the object as one
      {/* base */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow> //castshadow/receiveshadow turns on shadows
        <boxGeometry args={[3, 1, 2]} />
        <meshStandardMaterial color="#8b5e3c" roughness={0.7} />
      </mesh>
      {/* lid (closed for now) */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[3.1, 0.2, 2.1]} />
        <meshStandardMaterial color="#a0714a" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial color="#2a2236" />
    </mesh>
  );
}

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas shadows camera={{ position: [4, 3, 6], fov: 45 }}>
        <color attach="background" args={['#1a1425']} />
        <fog attach="fog" args={['#1a1425', 10, 25]} />

        <ambientLight intensity={0.4} />
        <directionalLight
          position={[4, 6, 3]}
          intensity={2}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />

        <TrinketBox />
        <Floor />
        <OrbitControls target={[0, 0.8, 0]} />
      </Canvas>
    </div>
  );
}
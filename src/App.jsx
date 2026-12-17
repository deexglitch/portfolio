import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { MathUtils } from 'three';

const WOOD = '#935e36';
const LID = '#a0714a';
const BLUE = '#2e56ae';

// Box dimensions: change these and everything adjusts
const W = 6;      // width (left to right)
const D = 4.5;    // depth (front to back)
const H = 1.6;    // tray height, i.e. how deep the inside is
const T = 0.12;   // wall thickness
const LID_H = 0.8;

function Wall({ position, args }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={WOOD} roughness={0.4} />
    </mesh>
  );
}

function Base() {
  return (
    <group>
      <Wall position={[0, T / 2, 0]} args={[W, T, D]} />                    {/* bottom */}
      <Wall position={[0, H / 2, D / 2 - T / 2]} args={[W, H, T]} />        {/* front */}
      <Wall position={[0, H / 2, -D / 2 + T / 2]} args={[W, H, T]} />       {/* back */}
      <Wall position={[-W / 2 + T / 2, H / 2, 0]} args={[T, H, D - 2 * T]} />
      <Wall position={[W / 2 - T / 2, H / 2, 0]} args={[T, H, D - 2 * T]} />

      {/* front latch */}
      <mesh position={[0, H - 0.3, D / 2]} castShadow>
        <boxGeometry args={[1.4, 0.35, 0.3]} />
        <meshStandardMaterial color={BLUE} roughness={0.3} />
      </mesh>
    </group>
  );
}

function LidPanel({ position, args }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={args} />
      <meshStandardMaterial color={LID} roughness={0.3} />
    </mesh>
  );
}

function Lid({ open, onToggle }) {
  const pivot = useRef();

  useFrame((_, delta) => {
    const target = open ? -Math.PI * 0.55 : 0; // negative = front edge lifts up
    pivot.current.rotation.x = MathUtils.damp(
      pivot.current.rotation.x, target, 4, delta
    );
  });

  // Lid local space: the origin is the hinge, the lid extends +z (toward the front)
  // and +y (up). The shell is open at the bottom (y = 0), just like the tray is
  // open at the top, so the two halves close together like a clamshell.
  return (
    <group
      ref={pivot}
      position={[0, H, -D / 2]}
      onClick={(e) => { e.stopPropagation(); onToggle(); }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      {/* top panel (the outside of the lid) */}
      <LidPanel position={[0, LID_H - T / 2, D / 2]} args={[W, T, D]} />
      {/* front and back walls */}
      <LidPanel position={[0, LID_H / 2, D - T / 2]} args={[W, LID_H, T]} />
      <LidPanel position={[0, LID_H / 2, T / 2]} args={[W, LID_H, T]} />
      {/* side walls */}
      <LidPanel position={[-W / 2 + T / 2, LID_H / 2, D / 2]} args={[T, LID_H, D - 2 * T]} />
      <LidPanel position={[W / 2 - T / 2, LID_H / 2, D / 2]} args={[T, LID_H, D - 2 * T]} />

      {/* inner lining: a dark felt panel on the underside of the top, where pockets will mount */}
      <mesh position={[0, LID_H - T - 0.01, D / 2]} receiveShadow>
        <boxGeometry args={[W - 2 * T, 0.02, D - 2 * T]} />
        <meshStandardMaterial color="#3a1f2b" roughness={0.9} />
      </mesh>

      {/* straps: a thin band over the top and a short tab down the front */}
      {[-W / 4, W / 4].map((x) => (
        <group key={x}>
          <mesh position={[x, LID_H + 0.03, D / 2]} castShadow>
            <boxGeometry args={[0.4, 0.06, D + 0.1]} />
            <meshStandardMaterial color={BLUE} roughness={0.3} />
          </mesh>
          <mesh position={[x, LID_H / 2, D + 0.03]} castShadow>
            <boxGeometry args={[0.4, LID_H, 0.06]} />
            <meshStandardMaterial color={BLUE} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* light that rides with the lid so the inside faces glow when opened */}
      <pointLight
        position={[0, LID_H * 0.4, D / 2]}
        intensity={open ? 3 : 0}
        color="#ffb347"
        distance={8}
      />
    </group>
  );
}

function TrinketBox() {
  const [open, setOpen] = useState(false);
  return (
    <group>
      <Base />
      <Lid open={open} onToggle={() => setOpen((o) => !o)} />
      <pointLight position={[0, H * 0.7, 0]} intensity={open ? 6 : 0} color="#ffb347" />
    </group>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#2a2236" />
    </mesh>
  );
}

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas shadows camera={{ position: [7, 5, 9], fov: 45 }}>
        <color attach="background" args={['#1a1425']} />
        <fog attach="fog" args={['#1a1425', 14, 32]} />
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 8, 4]}
          intensity={2}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
        />
        <TrinketBox />
        <Floor />
        <OrbitControls target={[0, 1, 0]} maxPolarAngle={Math.PI / 2 - 0.05} />
      </Canvas>
    </div>
  );
}
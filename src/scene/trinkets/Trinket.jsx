import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCursor } from '@react-three/drei';
import { MathUtils } from 'three';

// One placeholder trinket. Swap the mesh for a .glb model later;
// the hover and click behavior stays the same.
export default function Trinket({ data, enabled, onSelect }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);
  const active = hovered && enabled;
  useCursor(active);

  useFrame((_, delta) => {
    const lift = active ? 0.3 : 0;
    ref.current.position.y = MathUtils.damp(
      ref.current.position.y,
      data.position[1] + lift,
      6,
      delta
    );
    ref.current.rotation.y += delta * (active ? 1.8 : 0.3);
  });

  return (
    <mesh
      ref={ref}
      position={data.position}
      castShadow
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => { e.stopPropagation(); if (enabled) onSelect(data.id); }}
    >
      <icosahedronGeometry args={[0.45, 0]} />
      <meshStandardMaterial
        color={data.color}
        emissive={data.color}
        emissiveIntensity={active ? 0.5 : 0}
        roughness={0.3}
      />
    </mesh>
  );
}

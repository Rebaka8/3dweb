import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function DockingBay() {
  const gateRef = useRef();
  const lightsRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (gateRef.current) {
      gateRef.current.rotation.z = Math.sin(t * 0.3) * 0.05;
    }
  });

  return (
    <group position={[0, 0, -182]}>
      {/* Docking Gateway Hexagonal Outer Airlock Frame */}
      <group ref={gateRef}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0, 0, -i * 3]}>
            <torusGeometry args={[5.5 - i * 0.3, 0.08, 6, 6]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#00f2fe' : '#ff007a'}
              emissive={i % 2 === 0 ? '#00f2fe' : '#ff007a'}
              emissiveIntensity={1.2}
              metalness={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* Runway Flight Deck Landing Strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, -6]}>
        <planeGeometry args={[6, 24]} />
        <meshStandardMaterial
          color="#060b1e"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Runway Center Glow Guide Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.18, -6]}>
        <planeGeometry args={[0.25, 24]} />
        <meshBasicMaterial color="#00f2fe" transparent opacity={0.8} />
      </mesh>

      {/* Runway Edge Beacons */}
      {[-2.8, 2.8].map((x, side) =>
        [0, 1, 2, 3, 4, 5, 6].map((i) => (
          <mesh key={`${side}-${i}`} position={[x, -3.1, -i * 3.5]}>
            <boxGeometry args={[0.15, 0.1, 0.4]} />
            <meshStandardMaterial
              color="#ff007a"
              emissive="#ff007a"
              emissiveIntensity={2.5}
            />
          </mesh>
        ))
      )}

      {/* Terminal Command Core Hub (Far Wall) */}
      <group position={[0, 0, -16]}>
        <mesh>
          <ringGeometry args={[2.0, 2.8, 32]} />
          <meshBasicMaterial
            color="#7928ca"
            side={THREE.DoubleSide}
            transparent
            opacity={0.7}
          />
        </mesh>
        <mesh>
          <circleGeometry args={[1.8, 32]} />
          <meshStandardMaterial
            color="#030712"
            emissive="#00f2fe"
            emissiveIntensity={0.2}
          />
        </mesh>
        {/* Core Laser Node */}
        <mesh position={[0, 0, 0.1]}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#ffffff" emissive="#00f2fe" emissiveIntensity={3} />
        </mesh>
      </group>
    </group>
  );
}

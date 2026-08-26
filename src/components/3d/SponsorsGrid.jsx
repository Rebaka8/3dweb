import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function SponsorsGrid() {
  const gridRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (gridRef.current) {
      gridRef.current.position.z = -140 + Math.sin(t * 0.5) * 1.5;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group position={[0, 0, -142]}>
      {/* Cybernetic Energy Ground Plane Grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -6, 0]}>
        <planeGeometry args={[40, 40, 20, 20]} />
        <meshBasicMaterial
          color="#00f2fe"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      {/* Vertical Laser Light Pillars */}
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <mesh key={i} position={[x, 0, -5 + (i % 2) * 4]}>
          <cylinderGeometry args={[0.04, 0.04, 14, 8]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? '#00f2fe' : '#ff007a'}
            transparent
            opacity={0.35}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Floating Sponsor Monolith Cubes */}
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.5}>
        <group ref={gridRef}>
          {[-5, 0, 5].map((x, idx) => (
            <group key={idx} position={[x, (idx === 1 ? 1.5 : -1), 0]}>
              <mesh>
                <boxGeometry args={[2.2, 1.4, 0.3]} />
                <meshStandardMaterial
                  color="#0b112c"
                  emissive={idx === 1 ? '#00f2fe' : idx === 0 ? '#7928ca' : '#ff007a'}
                  emissiveIntensity={0.4}
                  roughness={0.2}
                  metalness={0.8}
                />
              </mesh>
              <mesh>
                <boxGeometry args={[2.26, 1.46, 0.28]} />
                <meshBasicMaterial
                  color={idx === 1 ? '#00f2fe' : idx === 0 ? '#7928ca' : '#ff007a'}
                  wireframe
                  transparent
                  opacity={0.6}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      {/* Giant Rotating Alliance Matrix Ring */}
      <group ref={ringRef} position={[0, 0, 4]}>
        <mesh>
          <torusGeometry args={[12, 0.05, 8, 64]} />
          <meshStandardMaterial color="#7928ca" emissive="#7928ca" emissiveIntensity={0.8} wireframe />
        </mesh>
      </group>
    </group>
  );
}

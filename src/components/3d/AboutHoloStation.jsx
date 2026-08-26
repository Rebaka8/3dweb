import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function AboutHoloStation() {
  const globeGroupRef = useRef();
  const wireGlobeRef = useRef();
  const stationRef = useRef();
  const radarWaveRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += delta * 0.18;
    }

    if (wireGlobeRef.current) {
      wireGlobeRef.current.rotation.y -= delta * 0.1;
      wireGlobeRef.current.rotation.x = Math.sin(t * 0.4) * 0.08;
    }

    if (stationRef.current) {
      // Orbit around the planet
      const angle = t * 0.5;
      const radius = 5.2;
      stationRef.current.position.x = Math.cos(angle) * radius;
      stationRef.current.position.z = Math.sin(angle) * radius;
      stationRef.current.position.y = Math.sin(t * 1.2) * 0.8;
      stationRef.current.rotation.y = -angle + Math.PI / 2;
    }

    if (radarWaveRef.current) {
      const s = 1.0 + (t % 2.5) * 1.2;
      radarWaveRef.current.scale.set(s, s, s);
      radarWaveRef.current.material.opacity = Math.max(0, 0.6 - (t % 2.5) * 0.24);
    }
  });

  return (
    <group position={[0, 0, -25]}>
      <Float speed={2.0} rotationIntensity={0.3} floatIntensity={0.5}>
        {/* Hologram Planetary Core */}
        <group ref={globeGroupRef}>
          {/* Inner Glow Sphere */}
          <mesh>
            <sphereGeometry args={[2.4, 32, 32]} />
            <meshStandardMaterial
              color="#0b112c"
              emissive="#00f2fe"
              emissiveIntensity={0.3}
              roughness={0.4}
              metalness={0.8}
            />
          </mesh>

          {/* Wireframe Hologram Continents Grid */}
          <mesh ref={wireGlobeRef}>
            <sphereGeometry args={[2.55, 24, 24]} />
            <meshBasicMaterial
              color="#00f2fe"
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>

          {/* Equator & Meridian Hologram Rings */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.7, 2.75, 64]} />
            <meshBasicMaterial color="#ff007a" side={THREE.DoubleSide} transparent opacity={0.6} />
          </mesh>
          <mesh rotation={[0, Math.PI / 4, 0]}>
            <ringGeometry args={[2.7, 2.73, 64]} />
            <meshBasicMaterial color="#7928ca" side={THREE.DoubleSide} transparent opacity={0.5} />
          </mesh>

          {/* IIT Bombay Location Marker Pin (approx India coords on globe) */}
          <group position={[1.4, 1.2, 1.5]}>
            <mesh>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#ff007a" emissive="#ff007a" emissiveIntensity={3} />
            </mesh>
            <mesh position={[0, 0.4, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
              <meshBasicMaterial color="#00f2fe" />
            </mesh>
          </group>

          {/* Global Node Beacons */}
          {[
            [-1.8, 0.8, 1.3],
            [1.2, -1.5, 1.4],
            [-0.5, 2.1, -0.9],
            [2.0, 0.4, -1.2],
            [-1.6, -1.2, -1.3],
          ].map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <octahedronGeometry args={[0.08, 0]} />
              <meshStandardMaterial color="#00f2fe" emissive="#00f2fe" emissiveIntensity={2} />
            </mesh>
          ))}
        </group>

        {/* Sonar Radar Wave Pulse */}
        <mesh ref={radarWaveRef} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.8, 2.88, 48]} />
          <meshBasicMaterial
            color="#00f2fe"
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Orbiting Space Station Satellite */}
        <group ref={stationRef}>
          {/* Main Module Hull */}
          <mesh>
            <cylinderGeometry args={[0.25, 0.25, 0.9, 12]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Solar Panel Wing Left */}
          <mesh position={[-0.8, 0, 0]}>
            <boxGeometry args={[0.9, 0.03, 0.35]} />
            <meshStandardMaterial color="#0284c7" emissive="#00f2fe" emissiveIntensity={0.6} metalness={0.8} />
          </mesh>
          {/* Solar Panel Wing Right */}
          <mesh position={[0.8, 0, 0]}>
            <boxGeometry args={[0.9, 0.03, 0.35]} />
            <meshStandardMaterial color="#0284c7" emissive="#00f2fe" emissiveIntensity={0.6} metalness={0.8} />
          </mesh>
          {/* Comm Dish */}
          <mesh position={[0, 0.55, 0]} rotation={[0.4, 0, 0]}>
            <coneGeometry args={[0.2, 0.15, 12]} />
            <meshStandardMaterial color="#ff007a" emissive="#ff007a" emissiveIntensity={1} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function HeroQuantumCore({ onTriggerEasterEgg }) {
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const ring3Ref = useRef();
  const cageRef = useRef();
  const particlesRef = useRef();

  const [hovered, setHovered] = useState(false);
  const [pulseScale, setPulseScale] = useState(1);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (hovered ? 0.8 : 0.35);
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.15;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.6;
      ring1Ref.current.rotation.y += delta * 0.4;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.5;
      ring2Ref.current.rotation.z += delta * 0.3;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.7;
      ring3Ref.current.rotation.x -= delta * 0.2;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y += delta * 0.2;
      cageRef.current.rotation.z = Math.cos(t * 0.8) * 0.1;
      const targetScale = (hovered ? 1.15 : 1.0) + Math.sin(t * 3) * 0.04;
      cageRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.4;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.6} floatIntensity={0.8}>
      <group
        ref={coreRef}
        position={[0, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => {
          setPulseScale(1.3);
          if (onTriggerEasterEgg) onTriggerEasterEgg();
        }}
        cursor="pointer"
      >
        {/* Inner Glowing Plasma Energy Sphere */}
        <mesh>
          <sphereGeometry args={[0.95, 32, 32]} />
          <meshStandardMaterial
            color="#00f2fe"
            emissive="#00f2fe"
            emissiveIntensity={hovered ? 2.5 : 1.6}
            roughness={0.1}
            metalness={0.9}
            wireframe={false}
          />
        </mesh>

        {/* Pulsating Corona Aura */}
        <mesh scale={[1.15, 1.15, 1.15]}>
          <sphereGeometry args={[1.0, 24, 24]} />
          <meshBasicMaterial
            color="#7928ca"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            wireframe
          />
        </mesh>

        {/* Outer Icosahedron Tech Cage */}
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#ff007a"
            emissive="#ff007a"
            emissiveIntensity={hovered ? 1.2 : 0.6}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Gyro Ring 1 - Cyan Neon */}
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[2.2, 0.045, 16, 64]} />
            <meshStandardMaterial
              color="#00f2fe"
              emissive="#00f2fe"
              emissiveIntensity={hovered ? 2.0 : 1.2}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          {/* Orbital Sensor Satellite Node */}
          <mesh position={[2.2, 0, 0]}>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial color="#ffffff" emissive="#00f2fe" emissiveIntensity={2.5} />
          </mesh>
        </group>

        {/* Gyro Ring 2 - Violet Neon */}
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[2.6, 0.04, 16, 64]} />
            <meshStandardMaterial
              color="#a855f7"
              emissive="#7928ca"
              emissiveIntensity={1.2}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[-2.6, 0, 0]}>
            <octahedronGeometry args={[0.15, 0]} />
            <meshStandardMaterial color="#ffffff" emissive="#ff007a" emissiveIntensity={2.5} />
          </mesh>
        </group>

        {/* Gyro Ring 3 - Outer Hexagonal Grid */}
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[3.0, 0.035, 8, 48]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.8}
              wireframe
            />
          </mesh>
        </group>

        {/* Orbiting Tech Dust Ring */}
        <points ref={particlesRef}>
          <ringGeometry args={[1.8, 3.4, 48]} />
          <pointsMaterial
            size={0.06}
            color="#00f2fe"
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Floating Holo-HUD Bracket Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.4, 3.44, 64]} />
          <meshBasicMaterial
            color="#00f2fe"
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </Float>
  );
}

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Starfield({ count = 1800, warpFactor = 1.0 }) {
  const pointsRef = useRef();
  const dustRef = useRef();

  // Generate star field points with random colors (cyan, purple, white, warm)
  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const sz = new Float32Array(count);

    const palette = [
      new THREE.Color('#00f2fe'),
      new THREE.Color('#7928ca'),
      new THREE.Color('#ff007a'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#93c5fd'),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // Cylinder distribution along flight path Z: 15 to -220
      const radius = 8 + Math.random() * 55;
      const angle = Math.random() * Math.PI * 2;

      pos[i3] = Math.cos(angle) * radius;
      pos[i3 + 1] = Math.sin(angle) * radius * 0.75 + (Math.random() - 0.5) * 10;
      pos[i3 + 2] = 20 - Math.random() * 240;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;

      sz[i] = Math.random() * 2.2 + 0.8;
    }

    return { positions: pos, colors: col, sizes: sz };
  }, [count]);

  // Floating cosmic dust particles
  const dustPositions = useMemo(() => {
    const pos = new Float32Array(600 * 3);
    for (let i = 0; i < 600; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 60;
      pos[i3 + 1] = (Math.random() - 0.5) * 50;
      pos[i3 + 2] = 10 - Math.random() * 200;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      // Gentle cosmic rotation
      pointsRef.current.rotation.z += delta * 0.015;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y += delta * 0.008;
    }
  });

  return (
    <group>
      {/* Primary Starfield */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[sizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={1.5}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Atmospheric Cosmic Dust */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={2.5}
          sizeAttenuation
          color="#8b5cf6"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Distant Cosmic Nebula Glow Orbs */}
      <mesh position={[25, 10, -50]}>
        <sphereGeometry args={[16, 16, 16]} />
        <meshBasicMaterial color="#7928ca" transparent opacity={0.06} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[-30, -15, -120]}>
        <sphereGeometry args={[22, 16, 16]} />
        <meshBasicMaterial color="#00f2fe" transparent opacity={0.05} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[20, -10, -180]}>
        <sphereGeometry args={[26, 16, 16]} />
        <meshBasicMaterial color="#ff007a" transparent opacity={0.04} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

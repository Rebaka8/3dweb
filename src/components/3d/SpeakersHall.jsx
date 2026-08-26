import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SPEAKERS_DATA } from '../../data/speakersData';

function SpeakerMonolith({ speaker, onSelect, onHoverChirp }) {
  const monolithRef = useRef();
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (monolithRef.current) {
      monolithRef.current.rotation.y = speaker.rotation[1] + Math.sin(t * 0.5 + speaker.position[0]) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (hovered ? 1.0 : 0.3);
    }
  });

  return (
    <Float speed={2.0} rotationIntensity={0.2} floatIntensity={0.4}>
      <group
        position={speaker.position}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          if (onHoverChirp) onHoverChirp();
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          if (onSelect) onSelect(speaker);
        }}
        cursor="pointer"
      >
        {/* Hologram Monolith Slab */}
        <group ref={monolithRef}>
          {/* Main Glass Monolith */}
          <mesh>
            <boxGeometry args={[1.8, 2.8, 0.12]} />
            <meshPhysicalMaterial
              color={hovered ? '#1e1b4b' : '#0a0d24'}
              emissive={speaker.color}
              emissiveIntensity={hovered ? 0.8 : 0.25}
              roughness={0.1}
              metalness={0.8}
              transmission={0.6}
              thickness={0.5}
              transparent
              opacity={0.88}
            />
          </mesh>

          {/* Neon Border Frame */}
          <mesh>
            <boxGeometry args={[1.86, 2.86, 0.08]} />
            <meshStandardMaterial
              color={speaker.color}
              emissive={speaker.color}
              emissiveIntensity={hovered ? 2.5 : 1.2}
              wireframe
            />
          </mesh>

          {/* Hologram Projector Beacon on Top */}
          <mesh position={[0, 1.5, 0]}>
            <octahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial color="#ffffff" emissive={speaker.color} emissiveIntensity={3} />
          </mesh>

          {/* Hologram Light Cone */}
          <mesh position={[0, 0, 0.35]} rotation={[0, 0, 0]}>
            <planeGeometry args={[1.6, 2.4]} />
            <meshBasicMaterial
              color={speaker.color}
              transparent
              opacity={hovered ? 0.2 : 0.08}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        {/* Base Energy Emitter Ring */}
        <group ref={ringRef} position={[0, -1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh>
            <ringGeometry args={[1.2, 1.3, 32]} />
            <meshBasicMaterial
              color={speaker.color}
              side={THREE.DoubleSide}
              transparent
              opacity={hovered ? 0.9 : 0.4}
            />
          </mesh>
        </group>

        {/* 2D HTML Name Tag */}
        <Html
          position={[0, -2.1, 0]}
          center
          distanceFactor={18}
          zIndexRange={[100, 0]}
        >
          <div
            className={`pointer-events-auto cursor-pointer transition-all duration-300 transform select-none ${
              hovered ? 'scale-110 -translate-y-1' : 'scale-95 opacity-85'
            }`}
            onClick={() => onSelect(speaker)}
          >
            <div
              className="px-3 py-1.5 rounded-lg text-center shadow-lg"
              style={{
                background: 'rgba(6, 11, 30, 0.9)',
                border: `1px solid ${speaker.color}`,
                boxShadow: `0 0 15px ${speaker.color}40`,
              }}
            >
              <div className="text-xs font-orbitron font-bold text-white tracking-wide">{speaker.name}</div>
              <div className="text-[10px] font-mono text-cyan-300 truncate max-w-[140px]">{speaker.badge}</div>
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
}

export function SpeakersHall({ onSelectSpeaker, onHoverChirp }) {
  return (
    <group>
      {/* Curved Cyber Pillar Corridor */}
      {[-1, 1].map((side) =>
        [0, 1, 2, 3, 4].map((i) => (
          <mesh key={`${side}-${i}`} position={[side * 8, -4 + i * 1.5, -95 - i * 8]}>
            <cylinderGeometry args={[0.08, 0.08, 12, 8]} />
            <meshStandardMaterial
              color="#00f2fe"
              emissive="#00f2fe"
              emissiveIntensity={0.6}
              transparent
              opacity={0.3}
            />
          </mesh>
        ))
      )}

      {/* Render Speaker Monoliths */}
      {SPEAKERS_DATA.map((speaker) => (
        <SpeakerMonolith
          key={speaker.id}
          speaker={speaker}
          onSelect={onSelectSpeaker}
          onHoverChirp={onHoverChirp}
        />
      ))}
    </group>
  );
}

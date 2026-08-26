import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { EVENTS_DATA } from '../../data/eventsData';

// Individual 3D Interactive Event Pod
function EventPod({ event, onSelect, onHoverChirp }) {
  const meshRef = useRef();
  const ringRef = useRef();
  const subGeoRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (hovered ? 1.2 : 0.4);
      meshRef.current.rotation.x = Math.sin(t * 0.8 + event.position[0]) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * (hovered ? 1.5 : 0.6);
    }
    if (subGeoRef.current) {
      subGeoRef.current.rotation.y -= delta * 0.8;
    }
  });

  const renderSignatureGeometry = () => {
    switch (event.id) {
      case 'robowars':
        // Combat sawblade & heavy armor pod
        return (
          <group>
            <mesh>
              <dodecahedronGeometry args={[0.9, 0]} />
              <meshStandardMaterial
                color="#ff007a"
                emissive="#ff007a"
                emissiveIntensity={hovered ? 2.5 : 1.2}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            {/* Spinning combat blades */}
            <mesh ref={subGeoRef} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[1.3, 1.3, 0.05, 6]} />
              <meshStandardMaterial color="#f43f5e" wireframe />
            </mesh>
          </group>
        );

      case 'idrl':
        // Drone quad rotor pod
        return (
          <group>
            <mesh>
              <octahedronGeometry args={[0.8, 0]} />
              <meshStandardMaterial
                color="#00f2fe"
                emissive="#00f2fe"
                emissiveIntensity={hovered ? 2.5 : 1.2}
                metalness={0.8}
              />
            </mesh>
            {/* Quad Arms */}
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[2.2, 0.08, 0.08]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[2.2, 0.08, 0.08]} />
              <meshBasicMaterial color="#38bdf8" />
            </mesh>
          </group>
        );

      case 'technoholix':
        // Laser prism & starburst
        return (
          <group>
            <mesh>
              <icosahedronGeometry args={[0.95, 0]} />
              <meshStandardMaterial
                color="#7928ca"
                emissive="#a855f7"
                emissiveIntensity={hovered ? 2.2 : 1.0}
                roughness={0.1}
                metalness={0.9}
              />
            </mesh>
            <mesh ref={subGeoRef}>
              <sphereGeometry args={[1.3, 12, 12]} />
              <meshBasicMaterial color="#c084fc" wireframe transparent opacity={0.5} />
            </mesh>
          </group>
        );

      case 'aeromodelling':
        // Delta wing supersonic glider
        return (
          <group>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <coneGeometry args={[0.7, 1.8, 4]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#0284c7"
                emissiveIntensity={hovered ? 2.0 : 1.0}
                metalness={0.8}
              />
            </mesh>
            <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <boxGeometry args={[2.4, 0.05, 0.6]} />
              <meshStandardMaterial color="#00f2fe" wireframe />
            </mesh>
          </group>
        );

      case 'hackai':
        // Quantum AI data matrix cube
        return (
          <group>
            <mesh>
              <boxGeometry args={[1.2, 1.2, 1.2]} />
              <meshStandardMaterial
                color="#10b981"
                emissive="#10b981"
                emissiveIntensity={hovered ? 2.2 : 1.0}
                wireframe
              />
            </mesh>
            <mesh ref={subGeoRef}>
              <boxGeometry args={[0.7, 0.7, 0.7]} />
              <meshStandardMaterial
                color="#34d399"
                emissive="#059669"
                emissiveIntensity={1.8}
              />
            </mesh>
          </group>
        );

      default:
        // Sci-Tech Expo capsule
        return (
          <group>
            <mesh>
              <torusKnotGeometry args={[0.6, 0.22, 64, 8]} />
              <meshStandardMaterial
                color="#f59e0b"
                emissive="#f59e0b"
                emissiveIntensity={hovered ? 2.2 : 1.0}
                metalness={0.9}
              />
            </mesh>
          </group>
        );
    }
  };

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={0.7}>
      <group
        position={event.position}
        scale={hovered ? [1.25, 1.25, 1.25] : [1, 1, 1]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          if (onHoverChirp) onHoverChirp();
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          if (onSelect) onSelect(event);
        }}
        cursor="pointer"
      >
        {/* Core Model Group */}
        <group ref={meshRef}>
          {renderSignatureGeometry()}
        </group>

        {/* Orbiting Neon Targeting Ring */}
        <group ref={ringRef}>
          <mesh>
            <ringGeometry args={[1.55, 1.6, 32]} />
            <meshBasicMaterial
              color={event.color}
              side={THREE.DoubleSide}
              transparent
              opacity={hovered ? 0.9 : 0.4}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh position={[1.58, 0, 0]}>
            <boxGeometry args={[0.15, 0.15, 0.15]} />
            <meshStandardMaterial color="#ffffff" emissive={event.color} emissiveIntensity={3} />
          </mesh>
        </group>

        {/* Floating Cyber HTML Tag */}
        <Html
          position={[0, 1.7, 0]}
          center
          distanceFactor={18}
          zIndexRange={[100, 0]}
        >
          <div
            className={`pointer-events-auto cursor-pointer transition-all duration-300 transform select-none ${
              hovered ? 'scale-110 -translate-y-1' : 'scale-95 opacity-85'
            }`}
            onClick={() => onSelect(event)}
          >
            <div
              className="px-3 py-1.5 rounded-lg text-xs font-orbitron font-bold tracking-wider uppercase whitespace-nowrap shadow-lg flex items-center gap-1.5"
              style={{
                background: 'rgba(6, 11, 30, 0.85)',
                border: `1px solid ${event.color}`,
                boxShadow: `0 0 15px ${event.color}40`,
                color: '#ffffff',
              }}
            >
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: event.color }} />
              {event.title}
              <span className="text-[10px] opacity-75 font-mono ml-1 text-slate-300">[{event.prize}]</span>
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
}

export function EventsConstellation({ onSelectEvent, onHoverChirp }) {
  const tunnelRef = useRef();

  useFrame((state, delta) => {
    if (tunnelRef.current) {
      tunnelRef.current.rotation.z += delta * 0.1;
    }
  });

  return (
    <group>
      {/* Waypoint Constellation Ring Guide */}
      <group ref={tunnelRef} position={[0, 0, -68]}>
        {[0, 1, 2, 3].map((idx) => (
          <mesh key={idx} position={[0, 0, (idx - 1.5) * 6]} rotation={[0, 0, idx * 0.3]}>
            <torusGeometry args={[9.5, 0.03, 8, 48]} />
            <meshBasicMaterial color="#00f2fe" transparent opacity={0.15} wireframe />
          </mesh>
        ))}
      </group>

      {/* Render All 3D Event Pods */}
      {EVENTS_DATA.map((event) => (
        <EventPod
          key={event.id}
          event={event}
          onSelect={onSelectEvent}
          onHoverChirp={onHoverChirp}
        />
      ))}
    </group>
  );
}

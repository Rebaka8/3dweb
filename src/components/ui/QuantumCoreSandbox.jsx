import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { X, Sparkles, Sliders, Zap, Eye } from 'lucide-react';
import * as THREE from 'three';

// 3D Core with dynamic sandbox parameters
function SandboxCoreMesh({ coreColor, wireframe, rotationSpeed, pulseTrigger }) {
  const groupRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const pulseRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * rotationSpeed * 0.8;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * rotationSpeed * 1.2;
      ring1Ref.current.rotation.z += delta * rotationSpeed * 0.7;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * rotationSpeed * 1.0;
    }
    if (pulseRef.current && pulseTrigger > 0) {
      const s = 1.0 + ((state.clock.getElapsedTime() * 4) % 3);
      pulseRef.current.scale.set(s, s, s);
      pulseRef.current.material.opacity = Math.max(0, 1 - (s - 1) / 2);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Plasma Sphere */}
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshStandardMaterial
          color={coreColor}
          emissive={coreColor}
          emissiveIntensity={2.0}
          wireframe={wireframe}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Energy Discharge Pulse Ring */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[1.3, 24, 24]} />
        <meshBasicMaterial
          color={coreColor}
          wireframe
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Gyro Ring A */}
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[2.2, 0.06, 16, 64]} />
          <meshStandardMaterial color={coreColor} emissive={coreColor} emissiveIntensity={1.5} wireframe={wireframe} />
        </mesh>
      </group>

      {/* Gyro Ring B */}
      <group ref={ring2Ref}>
        <mesh>
          <torusGeometry args={[2.8, 0.05, 16, 64]} />
          <meshStandardMaterial color="#ffffff" emissive={coreColor} emissiveIntensity={1.2} wireframe={wireframe} />
        </mesh>
      </group>

      {/* Outer Cage */}
      <mesh>
        <icosahedronGeometry args={[2.0, 1]} />
        <meshBasicMaterial color={coreColor} wireframe transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export function QuantumCoreSandbox({ isOpen, onClose, onClickSound }) {
  const [coreColor, setCoreColor] = useState('#00f2fe');
  const [wireframe, setWireframe] = useState(false);
  const [rotationSpeed, setRotationSpeed] = useState(1.0);
  const [pulseCount, setPulseCount] = useState(0);

  if (!isOpen) return null;

  const colorPresets = [
    { name: 'Cyan Flux', value: '#00f2fe' },
    { name: 'Plasma Violet', value: '#7928ca' },
    { name: 'Neon Magenta', value: '#ff007a' },
    { name: 'Emerald Quantum', value: '#10b981' },
    { name: 'Solar Fusion', value: '#f59e0b' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-lg">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-4xl h-[85vh] cyber-glass rounded-3xl border border-cyan-neon/50 shadow-neon-cyan flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-dim border border-cyan-neon/40 text-cyan-neon">
                <Sparkles className="w-5 h-5 animate-spin-slow" />
              </div>
              <div>
                <h3 className="font-orbitron font-black text-lg text-white uppercase tracking-wider">
                  Quantum Core Reactor Sandbox
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  Easter Egg // Interactive Real-time 3D Particle & Physics Shader Rig
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                onClickSound?.();
                onClose();
              }}
              className="p-2 rounded-xl bg-space-900 border border-slate-700 hover:border-white text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Content: 3D Viewport + Control Sidebar */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 overflow-hidden">
            
            {/* 3D Canvas Viewport */}
            <div className="lg:col-span-2 relative bg-space-950/80 cursor-grab active:cursor-grabbing">
              <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-space-900/80 border border-slate-700 text-[11px] font-mono text-slate-300 pointer-events-none">
                CLICK & DRAG TO ROTATE 360° // SCROLL TO ZOOM
              </div>

              <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[5, 5, 5]} intensity={2} color={coreColor} />
                <pointLight position={[-5, -5, -5]} intensity={1.5} color="#ffffff" />
                <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
                <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
                  <SandboxCoreMesh
                    coreColor={coreColor}
                    wireframe={wireframe}
                    rotationSpeed={rotationSpeed}
                    pulseTrigger={pulseCount}
                  />
                </Float>
              </Canvas>
            </div>

            {/* Parameter Controls Panel */}
            <div className="p-6 bg-space-900/90 border-t lg:border-t-0 lg:border-l border-slate-800 space-y-6 overflow-y-auto">
              
              {/* Plasma Color Swatches */}
              <div className="space-y-2">
                <label className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-cyan-neon" />
                  <span>Plasma Energy Spectrum</span>
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {colorPresets.map((preset) => (
                    <button
                      key={preset.value}
                      onClick={() => {
                        onClickSound?.();
                        setCoreColor(preset.value);
                      }}
                      className={`flex items-center gap-3 p-2.5 rounded-xl border text-xs font-orbitron transition-all cursor-pointer ${
                        coreColor === preset.value
                          ? 'border-white bg-white/10 text-white font-bold'
                          : 'border-slate-800 bg-space-950 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div
                        className="w-4 h-4 rounded-full shadow-lg"
                        style={{ backgroundColor: preset.value, boxShadow: `0 0 10px ${preset.value}` }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Rotation Velocity Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-orbitron text-slate-300">
                  <span>Rotation Velocity</span>
                  <span className="font-mono text-cyan-neon">{rotationSpeed.toFixed(1)}x</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="0.1"
                  value={rotationSpeed}
                  onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                  className="w-full accent-cyan-neon cursor-pointer"
                />
              </div>

              {/* Toggles */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    onClickSound?.();
                    setWireframe(!wireframe);
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl border text-xs font-orbitron font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    wireframe
                      ? 'border-cyan-neon bg-cyan-dim text-cyan-neon'
                      : 'border-slate-700 bg-space-950 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>{wireframe ? 'Wireframe Hologram [ON]' : 'Solid Plasma Hull [ON]'}</span>
                </button>

                {/* Energy Discharge Pulse */}
                <button
                  onClick={() => {
                    onClickSound?.();
                    setPulseCount((c) => c + 1);
                  }}
                  className="w-full py-3 px-4 rounded-xl font-orbitron font-bold text-xs tracking-wider uppercase text-white shadow-neon-cyan transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer transform hover:scale-102"
                  style={{
                    background: `linear-gradient(135deg, ${coreColor}, #7928ca)`,
                  }}
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Discharge Energy Wave</span>
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

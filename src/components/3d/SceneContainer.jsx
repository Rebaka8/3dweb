import React, { Suspense, Component, useState, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';

import { CameraRig } from './CameraRig';
import { Starfield } from './Starfield';
import { HeroQuantumCore } from './HeroQuantumCore';
import { AboutHoloStation } from './AboutHoloStation';
import { EventsConstellation } from './EventsConstellation';
import { SpeakersHall } from './SpeakersHall';
import { SponsorsGrid } from './SponsorsGrid';
import { DockingBay } from './DockingBay';

// Error boundary to catch any WebGL or shader context glitches gracefully
class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.warn('3D Scene Error intercepted:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

// Safe postprocessing wrapper that checks WebGL context capability
function SafePostProcessing({ enabled, isUltra }) {
  const { gl } = useThree();
  const [canRenderPost, setCanRenderPost] = useState(false);

  useEffect(() => {
    try {
      if (gl && gl.domElement) {
        const attrs = gl.getContextAttributes ? gl.getContextAttributes() : null;
        if (attrs !== null) {
          setCanRenderPost(true);
        }
      }
    } catch {
      setCanRenderPost(false);
    }
  }, [gl]);

  if (!enabled || !canRenderPost) return null;

  return (
    <CanvasErrorBoundary fallback={null}>
      <EffectComposer multisampling={0} disableNormalPass>
        <Bloom
          intensity={isUltra ? 1.4 : 0.9}
          luminanceThreshold={0.25}
          luminanceSmoothing={0.7}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.15} darkness={0.8} />
      </EffectComposer>
    </CanvasErrorBoundary>
  );
}

export function SceneContainer({
  scrollProgress = 0,
  warpFactor = 1.0,
  tier = 'high',
  bloomEnabled = true,
  onSelectEvent,
  onSelectSpeaker,
  onHoverChirp,
  onTriggerEasterEgg,
}) {
  const isUltra = tier === 'ultra';
  const isLow = tier === 'low';

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <CanvasErrorBoundary fallback={<div className="fixed inset-0 bg-space-950" />}>
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50, near: 0.1, far: 350 }}
          dpr={isUltra ? [1, 1.5] : [1, 1.2]}
          gl={{
            antialias: !isLow,
            alpha: true,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: false,
          }}
          className="pointer-events-auto"
        >
          <color attach="background" args={['#02040a']} />

          {/* Ambient & Sci-Fi Rim Lights */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 20, 15]} intensity={1.5} color="#ffffff" />
          <pointLight position={[-10, -5, -10]} intensity={3.0} color="#00f2fe" distance={45} />
          <pointLight position={[10, -10, -60]} intensity={3.5} color="#ff007a" distance={55} />
          <pointLight position={[-8, 10, -110]} intensity={3.0} color="#7928ca" distance={55} />
          <pointLight position={[0, -2, -180]} intensity={4.0} color="#00f2fe" distance={45} />

          <Suspense fallback={null}>
            {/* Camera Rig choreographing along the spline */}
            <CameraRig scrollProgress={scrollProgress} warpFactor={warpFactor} />

            {/* Deep Cosmic Starfield & Nebulae */}
            <Starfield count={isLow ? 700 : isUltra ? 2000 : 1200} warpFactor={warpFactor} />

            {/* Waypoint 0: Hero Techfest Quantum Core */}
            <HeroQuantumCore onTriggerEasterEgg={onTriggerEasterEgg} />

            {/* Waypoint 1: About IITB Hologram Station */}
            <AboutHoloStation />

            {/* Waypoint 2: Events & Arena Constellation */}
            <EventsConstellation
              onSelectEvent={onSelectEvent}
              onHoverChirp={onHoverChirp}
            />

            {/* Waypoint 3: Keynote Speakers Hall of Titans */}
            <SpeakersHall
              onSelectSpeaker={onSelectSpeaker}
              onHoverChirp={onHoverChirp}
            />

            {/* Waypoint 4: Sponsors & Alliances Hyper Matrix */}
            <SponsorsGrid />

            {/* Waypoint 5: Docking Airlock & Command Deck */}
            <DockingBay />

            {/* Postprocessing Bloom */}
            <SafePostProcessing enabled={bloomEnabled && !isLow} isUltra={isUltra} />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';

import { useScrollProgress } from './hooks/useScrollProgress';
import { useAudioSynth } from './hooks/useAudioSynth';
import { useDeviceTier } from './hooks/useDeviceTier';

import { SceneContainer } from './components/3d/SceneContainer';
import { TopHUD } from './components/ui/TopHUD';
import { FlightTelemetry } from './components/ui/FlightTelemetry';
import { CyberCursor } from './components/ui/CyberCursor';
import { Preloader } from './components/ui/Preloader';
import { EventModal } from './components/ui/EventModal';
import { SpeakerModal } from './components/ui/SpeakerModal';
import { QuantumCoreSandbox } from './components/ui/QuantumCoreSandbox';

import { HeroOverlay } from './components/sections/HeroOverlay';
import { AboutOverlay } from './components/sections/AboutOverlay';
import { EventsOverlay } from './components/sections/EventsOverlay';
import { SpeakersOverlay } from './components/sections/SpeakersOverlay';
import { SponsorsOverlay } from './components/sections/SponsorsOverlay';
import { ContactDockingOverlay } from './components/sections/ContactDockingOverlay';

export function App() {
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);

  // Custom Hooks
  const {
    scrollProgress,
    activeSectionIndex,
    warpFactor,
    scrollToSection,
  } = useScrollProgress();

  const {
    isMuted,
    toggleMute,
    initAudio,
    playHoverChirp,
    playClickSound,
    playWarpSwoosh,
    freqData,
  } = useAudioSynth();

  const {
    tier,
    setTier,
    bloomEnabled,
  } = useDeviceTier();

  // Initialize Lenis Smooth Scrolling
  const lenisRef = useRef(null);
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.8,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Programmatic scroll handler using Lenis
  const handleNavigateSection = (idx) => {
    scrollToSection(idx, lenisRef.current);
    playWarpSwoosh();
  };

  const handleReturnToTop = () => {
    scrollToSection(0, lenisRef.current);
    playWarpSwoosh();
  };

  return (
    <div className="relative min-h-screen bg-space-950 text-slate-100 selection:bg-cyan-neon selection:text-space-950">
      
      {/* Cyber Preloader Diagnostics */}
      {loading && (
        <Preloader
          onComplete={() => setLoading(false)}
          onAudioInit={() => {
            initAudio();
          }}
        />
      )}

      {/* Sci-Fi Reticle Custom Cursor */}
      <CyberCursor />

      {/* Persistent 3D Three.js Universe Canvas */}
      <SceneContainer
        scrollProgress={scrollProgress}
        warpFactor={warpFactor}
        tier={tier}
        bloomEnabled={bloomEnabled}
        onSelectEvent={(event) => {
          setSelectedEvent(event);
          playClickSound();
        }}
        onSelectSpeaker={(speaker) => {
          setSelectedSpeaker(speaker);
          playClickSound();
        }}
        onHoverChirp={playHoverChirp}
        onTriggerEasterEgg={() => {
          setSandboxOpen(true);
          playClickSound();
        }}
      />

      {/* Top HUD Telemetry & Navigation */}
      <TopHUD
        activeSectionIndex={activeSectionIndex}
        onNavigateSection={handleNavigateSection}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        freqData={freqData}
        tier={tier}
        onSetTier={setTier}
        onOpenSandbox={() => setSandboxOpen(true)}
        onHoverChirp={playHoverChirp}
        onClickSound={playClickSound}
      />

      {/* Lateral Flight Path & Warp Telemetry Indicator */}
      <FlightTelemetry
        scrollProgress={scrollProgress}
        activeSectionIndex={activeSectionIndex}
        warpFactor={warpFactor}
        onNavigateSection={handleNavigateSection}
        onHoverChirp={playHoverChirp}
        onClickSound={playClickSound}
      />

      {/* Master Scroll Container with pinned section overlays */}
      <main id="scroll-container" className="relative z-10 w-full">
        {/* Sector 00: Quantum Genesis (Hero) */}
        <div id="section-hero" className="w-full">
          <HeroOverlay
            onNavigateSection={handleNavigateSection}
            onOpenSandbox={() => setSandboxOpen(true)}
            onHoverChirp={playHoverChirp}
            onClickSound={playClickSound}
          />
        </div>

        {/* Sector 01: The Epicenter (About Techfest) */}
        <div id="section-about" className="w-full">
          <AboutOverlay
            onHoverChirp={playHoverChirp}
            onClickSound={playClickSound}
          />
        </div>

        {/* Sector 02: Orbital Constellation (Events & Arenas) */}
        <div id="section-events" className="w-full">
          <EventsOverlay
            onSelectEvent={(event) => {
              setSelectedEvent(event);
              playClickSound();
            }}
            onHoverChirp={playHoverChirp}
            onClickSound={playClickSound}
          />
        </div>

        {/* Sector 03: Hall of Titans (Speakers & Luminaries) */}
        <div id="section-speakers" className="w-full">
          <SpeakersOverlay
            onSelectSpeaker={(speaker) => {
              setSelectedSpeaker(speaker);
              playClickSound();
            }}
            onHoverChirp={playHoverChirp}
            onClickSound={playClickSound}
          />
        </div>

        {/* Sector 04: The Matrix Grid (Sponsors & Alliances) */}
        <div id="section-sponsors" className="w-full">
          <SponsorsOverlay
            onHoverChirp={playHoverChirp}
            onClickSound={playClickSound}
          />
        </div>

        {/* Sector 05: Command Deck (Docking, Terminal & Contact) */}
        <div id="section-docking" className="w-full">
          <ContactDockingOverlay
            onReturnToTop={handleReturnToTop}
            onHoverChirp={playHoverChirp}
            onClickSound={playClickSound}
          />
        </div>
      </main>

      {/* Holographic Event Dossier Modal */}
      {selectedEvent && (
        <EventModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onClickSound={playClickSound}
        />
      )}

      {/* Holographic Speaker Bio Modal */}
      {selectedSpeaker && (
        <SpeakerModal
          speaker={selectedSpeaker}
          onClose={() => setSelectedSpeaker(null)}
          onClickSound={playClickSound}
        />
      )}

      {/* Easter Egg Quantum Core Sandbox Modal */}
      <QuantumCoreSandbox
        isOpen={sandboxOpen}
        onClose={() => setSandboxOpen(false)}
        onClickSound={playClickSound}
      />

    </div>
  );
}

export default App;

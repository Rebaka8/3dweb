import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Procedural Web Audio API sound generator for futuristic sci-fi sound design
 * Provides zero-asset, high-performance ambient hums, UI chirps, warp swooshes, and chimes.
 */
export function useAudioSynth() {
  const [isMuted, setIsMuted] = useState(true);
  const [audioInitialized, setAudioInitialized] = useState(false);
  const [freqData, setFreqData] = useState([20, 45, 75, 55, 30]);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const ambientOsc1Ref = useRef(null);
  const ambientOsc2Ref = useRef(null);
  const ambientFilterRef = useRef(null);
  const analyserRef = useRef(null);
  const animFrameRef = useRef(null);

  // Initialize Web Audio Context
  const initAudio = useCallback(() => {
    if (ctxRef.current && ctxRef.current.state !== 'closed') {
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(isMuted ? 0 : 0.15, ctx.currentTime);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // Analyser for visualizer equalizer
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 32;
      masterGain.connect(analyser);
      analyserRef.current = analyser;

      // Start ambient cosmic reactor drone
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, ctx.currentTime);
      filter.Q.setValueAtTime(3.5, ctx.currentTime);
      filter.connect(masterGain);
      ambientFilterRef.current = filter;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(55, ctx.currentTime); // 55Hz (A1 sub bass)

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(55.4, ctx.currentTime); // Slight detune for pulsing drone

      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(0.08, ctx.currentTime);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(droneGain);
      droneGain.connect(masterGain);

      osc1.start();
      osc2.start();
      ambientOsc1Ref.current = osc1;
      ambientOsc2Ref.current = osc2;

      setAudioInitialized(true);

      // Start spectrum visualizer tick
      const updateVisualizer = () => {
        if (analyserRef.current && !isMuted) {
          const buffer = new Uint8Array(analyserRef.current.frequencyBinCount);
          analyserRef.current.getByteFrequencyData(buffer);
          const sample = [
            Math.max(15, buffer[1] || 20),
            Math.max(20, buffer[3] || 45),
            Math.max(30, buffer[5] || 75),
            Math.max(25, buffer[7] || 55),
            Math.max(15, buffer[9] || 30),
          ];
          setFreqData(sample);
        } else {
          setFreqData([15, 25, 40, 25, 15]);
        }
        animFrameRef.current = requestAnimationFrame(updateVisualizer);
      };
      updateVisualizer();

    } catch (e) {
      console.warn('Web Audio init failed:', e);
    }
  }, [isMuted]);

  // Toggle Mute
  const toggleMute = useCallback(() => {
    if (!audioInitialized) {
      initAudio();
      setIsMuted(false);
      if (masterGainRef.current && ctxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(0.18, ctxRef.current.currentTime, 0.1);
      }
      return;
    }

    if (ctxRef.current && ctxRef.current.state === 'suspended') {
      ctxRef.current.resume();
    }

    setIsMuted((prev) => {
      const next = !prev;
      if (masterGainRef.current && ctxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(next ? 0 : 0.18, ctxRef.current.currentTime, 0.1);
      }
      return next;
    });
  }, [audioInitialized, initAudio]);

  // Play UI Hover Chirp
  const playHoverChirp = useCallback(() => {
    if (isMuted || !ctxRef.current || ctxRef.current.state !== 'running') return;
    try {
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch {
      // Ignore audio error
    }
  }, [isMuted]);

  // Play Click / Activate Confirmation Sound
  const playClickSound = useCallback(() => {
    if (isMuted || !ctxRef.current || ctxRef.current.state !== 'running') return;
    try {
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch {
      // Ignore audio error
    }
  }, [isMuted]);

  // Play Warp Swoosh (scroll speed or waypoint jump)
  const playWarpSwoosh = useCallback(() => {
    if (isMuted || !ctxRef.current || ctxRef.current.state !== 'running') return;
    try {
      const ctx = ctxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(100, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.35);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.7);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(300, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.35);
      filter.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.7);
      filter.Q.setValueAtTime(5, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.09, ctx.currentTime + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.75);
    } catch {
      // Ignore audio error
    }
  }, [isMuted]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return {
    isMuted,
    toggleMute,
    initAudio,
    playHoverChirp,
    playClickSound,
    playWarpSwoosh,
    freqData,
  };
}

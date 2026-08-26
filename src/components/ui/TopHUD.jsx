import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, Activity, Shield, Menu, X, Compass } from 'lucide-react';
import { SECTIONS } from '../../hooks/useScrollProgress';

export function TopHUD({
  activeSectionIndex = 0,
  onNavigateSection,
  isMuted = true,
  onToggleMute,
  freqData = [20, 45, 75, 55, 30],
  tier = 'high',
  onSetTier,
  onOpenSandbox,
  onHoverChirp,
  onClickSound,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 md:px-8 py-3 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Brand Identity & Live Telemetry */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <div
            onClick={() => {
              onClickSound?.();
              onNavigateSection?.(0);
            }}
            onMouseEnter={onHoverChirp}
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Holographic Hexagon Logo Icon */}
            <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-space-900/80 border border-cyan-neon/40 shadow-neon-cyan group-hover:border-cyan-neon group-hover:scale-105 transition-all duration-300">
              <span className="font-orbitron font-extrabold text-lg text-transparent bg-clip-text bg-gradient-to-br from-cyan-neon via-violet-400 to-magenta-neon">
                TF
              </span>
              <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-cyan-neon animate-ping" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-orbitron font-black text-sm tracking-widest text-white uppercase group-hover:text-cyan-neon transition-colors">
                  TECHFEST
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-dim text-cyan-neon font-mono font-bold tracking-tight border border-cyan-neon/30">
                  IIT BOMBAY
                </span>
              </div>
              <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
                <span className="text-emerald-400 animate-pulse">●</span>
                <span>LAT 19.1334° N, 72.9133° E</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Waypoints Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full cyber-glass pointer-events-auto border border-white/10 shadow-glass">
          {SECTIONS.map((sec, idx) => {
            const isActive = activeSectionIndex === idx;
            return (
              <button
                key={sec.id}
                onClick={() => {
                  onClickSound?.();
                  onNavigateSection?.(idx);
                }}
                onMouseEnter={onHoverChirp}
                className={`px-3.5 py-1.5 rounded-full text-xs font-orbitron font-medium tracking-wider transition-all duration-300 relative ${
                  isActive
                    ? 'text-space-950 font-bold bg-gradient-to-r from-cyan-neon to-cyan-glow shadow-[0_0_15px_rgba(0,242,254,0.6)]'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {sec.title}
              </button>
            );
          })}
        </nav>

        {/* Right: Controls (Audio, Easter Egg, Quality, Mobile Menu) */}
        <div className="flex items-center gap-2 md:gap-3 pointer-events-auto">
          
          {/* Easter Egg Quantum Core Sandbox Button */}
          <button
            onClick={() => {
              onClickSound?.();
              onOpenSandbox?.();
            }}
            onMouseEnter={onHoverChirp}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg cyber-glass border border-magenta-neon/40 text-magenta-neon hover:bg-magenta-dim hover:border-magenta-neon text-xs font-orbitron font-semibold tracking-wider transition-all duration-300 shadow-[0_0_12px_rgba(255,0,122,0.2)]"
            title="Inspect & Tweak 3D Quantum Reactor"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            <span>Sandbox</span>
          </button>

          {/* Graphics Quality Tier Selector */}
          <div className="hidden md:flex items-center rounded-lg bg-space-900/80 border border-slate-800 p-0.5 text-[11px] font-mono">
            {['low', 'high', 'ultra'].map((q) => (
              <button
                key={q}
                onClick={() => {
                  onClickSound?.();
                  onSetTier?.(q);
                }}
                onMouseEnter={onHoverChirp}
                className={`px-2 py-1 rounded capitalize transition-all ${
                  tier === q
                    ? 'bg-cyan-neon/20 text-cyan-neon font-bold border border-cyan-neon/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Web Audio Toggle with Dynamic Frequency Spectrum Visualizer */}
          <button
            onClick={() => {
              onToggleMute?.();
              onClickSound?.();
            }}
            onMouseEnter={onHoverChirp}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg cyber-glass transition-all duration-300 border ${
              !isMuted
                ? 'border-cyan-neon/50 text-cyan-neon shadow-[0_0_15px_rgba(0,242,254,0.3)]'
                : 'border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title={isMuted ? 'Engage Cyber Sound' : 'Mute Sound'}
          >
            {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}

            {/* Equalizer Frequency Bars */}
            <div className="flex items-end gap-0.5 h-3 w-6">
              {freqData.map((val, i) => (
                <div
                  key={i}
                  className="w-1 bg-current rounded-full transition-all duration-75"
                  style={{
                    height: !isMuted ? `${Math.min(100, Math.max(15, (val / 100) * 100))}%` : '20%',
                  }}
                />
              ))}
            </div>
          </button>

          {/* Mobile Navigation Drawer Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg cyber-glass border border-slate-700 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 p-4 rounded-2xl cyber-glass border border-cyan-neon/30 space-y-2 pointer-events-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="text-xs font-mono text-cyan-neon uppercase tracking-wider mb-2">
            Orbit Waypoints
          </div>
          <div className="grid grid-cols-2 gap-2">
            {SECTIONS.map((sec, idx) => (
              <button
                key={sec.id}
                onClick={() => {
                  onClickSound?.();
                  onNavigateSection?.(idx);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2 rounded-lg text-left text-xs font-orbitron font-medium transition-all ${
                  activeSectionIndex === idx
                    ? 'bg-cyan-neon text-space-950 font-bold'
                    : 'bg-space-900/60 text-slate-300 hover:bg-space-800'
                }`}
              >
                {sec.title}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => {
                onOpenSandbox?.();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-magenta-dim border border-magenta-neon/40 text-magenta-neon text-xs font-orbitron font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Quantum Sandbox</span>
            </button>

            <div className="flex items-center gap-1 text-[11px] font-mono">
              <span className="text-slate-400">Quality:</span>
              {['low', 'high', 'ultra'].map((q) => (
                <button
                  key={q}
                  onClick={() => onSetTier?.(q)}
                  className={`px-1.5 py-0.5 rounded capitalize ${
                    tier === q ? 'bg-cyan-neon/20 text-cyan-neon font-bold' : 'text-slate-400'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

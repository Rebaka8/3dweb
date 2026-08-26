import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles, Compass, ShieldCheck, ArrowUpRight } from 'lucide-react';

export function HeroOverlay({ onNavigateSection, onOpenSandbox, onHoverChirp, onClickSound }) {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between items-center text-center px-4 pt-24 pb-12 pointer-events-none">
      
      {/* Top Banner Tag */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="pointer-events-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full cyber-glass border border-cyan-neon/30 shadow-neon-cyan">
          <span className="w-2 h-2 rounded-full bg-cyan-neon animate-ping" />
          <span className="text-xs font-mono font-bold tracking-widest text-cyan-300 uppercase">
            30th Edition // IIT BOMBAY
          </span>
          <span className="text-xs font-mono text-slate-500">|</span>
          <span className="text-xs font-mono text-slate-300">ASIA'S LARGEST TECH FESTIVAL</span>
        </div>
      </motion.div>

      {/* Main Title & Hero Narrative */}
      <div className="max-w-4xl mx-auto space-y-6 pointer-events-auto my-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="space-y-2"
        >
          <h1 className="font-orbitron font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white uppercase drop-shadow-[0_0_35px_rgba(0,242,254,0.4)]">
            VOYAGE THROUGH{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-violet-400 to-magenta-neon">
              INNOVATION
            </span>
          </h1>

          <p className="text-base sm:text-xl font-rajdhani font-semibold text-slate-200 tracking-wider max-w-2xl mx-auto">
            Pilot your vessel through the next frontier of science, combat robotics, autonomous AI, and interstellar exploration.
          </p>
        </motion.div>

        {/* Action Button Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 md:gap-4 pt-4"
        >
          <button
            onClick={() => {
              onClickSound?.();
              onNavigateSection?.(2); // Go to events
            }}
            onMouseEnter={onHoverChirp}
            className="px-6 py-3 rounded-xl font-orbitron font-bold text-xs tracking-wider uppercase text-space-950 bg-gradient-to-r from-cyan-neon to-cyan-glow shadow-neon-cyan hover:shadow-[0_0_30px_rgba(0,242,254,0.8)] transition-all duration-300 transform hover:scale-105 flex items-center gap-2 cursor-pointer"
          >
            <span>Explore Arenas</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              onClickSound?.();
              onNavigateSection?.(1); // Go to about
            }}
            onMouseEnter={onHoverChirp}
            className="px-6 py-3 rounded-xl font-orbitron font-semibold text-xs tracking-wider uppercase text-white cyber-glass border border-slate-700 hover:border-cyan-neon transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-cyan-neon" />
            <span>Mission Telemetry</span>
          </button>

          <button
            onClick={() => {
              onClickSound?.();
              onOpenSandbox?.();
            }}
            onMouseEnter={onHoverChirp}
            className="px-5 py-3 rounded-xl font-orbitron font-semibold text-xs tracking-wider uppercase text-magenta-300 cyber-glass-magenta border border-magenta-neon/40 hover:border-magenta-neon transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-magenta-neon animate-spin-slow" />
            <span>Core Sandbox</span>
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="pointer-events-auto flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => {
          onClickSound?.();
          onNavigateSection?.(1);
        }}
      >
        <span className="text-[11px] font-orbitron font-bold tracking-widest uppercase text-cyan-300 glow-cyan animate-pulse">
          SCROLL TO PILOT SPACECRAFT
        </span>
        <div className="w-6 h-10 rounded-full border-2 border-cyan-neon/40 flex items-start justify-center p-1.5 shadow-[0_0_10px_rgba(0,242,254,0.3)]">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="w-1.5 h-2 rounded-full bg-cyan-neon shadow-[0_0_6px_#00f2fe]"
          />
        </div>
      </motion.div>

    </section>
  );
}

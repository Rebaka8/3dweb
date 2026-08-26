import React from 'react';
import { motion } from 'framer-motion';
import { TECHFEST_STATS } from '../../data/sponsorsData';
import { Globe2, Award, Zap, Shield, Rocket } from 'lucide-react';

export function AboutOverlay({ onHoverChirp, onClickSound }) {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-4 py-20 pointer-events-none">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pointer-events-auto">
        
        {/* Left Column: Mission Narrative */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 cyber-glass p-6 md:p-8 rounded-3xl border border-cyan-neon/30 shadow-neon-cyan"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-dim border border-cyan-neon/40 text-cyan-neon text-xs font-mono font-bold uppercase tracking-wider">
            <Rocket className="w-3.5 h-3.5" />
            <span>SECTOR 01 // ORBITAL TELEMETRY</span>
          </div>

          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight leading-tight">
            THE EPICENTER OF{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-violet-400">
              GLOBAL INNOVATION
            </span>
          </h2>

          <p className="text-sm md:text-base font-rajdhani text-slate-200 leading-relaxed">
            Established in 1998 at the Indian Institute of Technology Bombay, Techfest has grown into the undisputed crown jewel of student-led technological congresses worldwide. A crucible where visionary scientists, combat roboticists, aerospace engineers, and dreamers collide to sculpt tomorrow.
          </p>

          {/* Patronage Highlights */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-space-950/60 border border-slate-800 flex items-center gap-3">
              <Award className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <div>
                <div className="text-xs font-orbitron font-bold text-white">UNESCO & UNICEF</div>
                <div className="text-[10px] font-mono text-slate-400">Global Patronage</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-space-950/60 border border-slate-800 flex items-center gap-3">
              <Shield className="w-5 h-5 text-cyan-neon flex-shrink-0" />
              <div>
                <div className="text-xs font-orbitron font-bold text-white">Make in India</div>
                <div className="text-[10px] font-mono text-slate-400">National Initiative</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Live Scale Stats Cards */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {TECHFEST_STATS.map((stat, idx) => (
            <div
              key={idx}
              onMouseEnter={onHoverChirp}
              className="p-5 rounded-2xl cyber-glass border border-cyan-neon/20 hover:border-cyan-neon transition-all duration-300 transform hover:-translate-y-1 group shadow-lg"
            >
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-1 group-hover:text-cyan-neon transition-colors">
                {stat.label}
              </div>
              <div className="font-orbitron font-black text-2xl md:text-3xl text-white group-hover:text-cyan-neon glow-cyan transition-all">
                {stat.value}
              </div>
              <div className="text-xs font-rajdhani text-slate-400 mt-1">
                {stat.subtext}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

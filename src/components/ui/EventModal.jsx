import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trophy, Calendar, Users, Zap, CheckCircle2, Award, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export function EventModal({ event, onClose, onClickSound }) {
  const [registered, setRegistered] = useState(false);

  if (!event) return null;

  const handleRegister = () => {
    onClickSound?.();
    setRegistered(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f2fe', '#7928ca', '#ff007a', '#fbbf24'],
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl cyber-glass p-6 md:p-8 rounded-3xl border border-cyan-neon/40 shadow-neon-cyan overflow-hidden"
          style={{ borderColor: event.color }}
        >
          {/* Header Bar */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider text-space-950"
                  style={{ backgroundColor: event.color }}
                >
                  {event.category}
                </span>
                <span className="text-xs font-mono text-slate-400">ID: TF-{event.id.toUpperCase()}</span>
              </div>
              <h2 className="font-orbitron font-black text-2xl md:text-3xl text-white uppercase mt-1">
                {event.title}
              </h2>
              <p className="text-sm font-rajdhani text-cyan-300 font-medium">{event.tagline}</p>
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

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-3 gap-3 my-4">
            <div className="p-3 rounded-xl bg-space-900/80 border border-slate-800 flex flex-col items-center text-center">
              <Trophy className="w-4 h-4 mb-1 text-amber-400" />
              <span className="text-[10px] uppercase font-mono text-slate-400">Prize Pool</span>
              <span className="font-orbitron font-bold text-sm text-amber-300">{event.prize}</span>
            </div>
            <div className="p-3 rounded-xl bg-space-900/80 border border-slate-800 flex flex-col items-center text-center">
              <Calendar className="w-4 h-4 mb-1 text-cyan-neon" />
              <span className="text-[10px] uppercase font-mono text-slate-400">Schedule</span>
              <span className="font-orbitron font-bold text-xs text-white">{event.dates}</span>
            </div>
            <div className="p-3 rounded-xl bg-space-900/80 border border-slate-800 flex flex-col items-center text-center">
              <Users className="w-4 h-4 mb-1 text-magenta-neon" />
              <span className="text-[10px] uppercase font-mono text-slate-400">Participation</span>
              <span className="font-orbitron font-bold text-xs text-magenta-300">{event.teams}</span>
            </div>
          </div>

          {/* Event Description */}
          <div className="space-y-3 my-4">
            <h4 className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider">
              Mission Brief & Overview
            </h4>
            <p className="text-sm font-rajdhani text-slate-200 leading-relaxed bg-space-950/50 p-3 rounded-xl border border-white/5">
              {event.description}
            </p>
          </div>

          {/* Key Arena Highlights */}
          <div className="space-y-2 my-4">
            <h4 className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider">
              Battle / Circuit Specifications
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {event.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-rajdhani text-slate-300 bg-space-900/40 px-3 py-2 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: event.color }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Register Action CTA */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
            <div className="text-[11px] font-mono text-slate-400">
              Certificate & IIT Bombay Hall of Fame credentials awarded to all qualified squads.
            </div>

            {registered ? (
              <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 font-orbitron font-bold text-xs tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>SLOT RESERVED!</span>
              </div>
            ) : (
              <button
                onClick={handleRegister}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-orbitron font-bold text-xs tracking-wider uppercase text-white shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer whitespace-nowrap"
                style={{
                  background: `linear-gradient(135deg, ${event.color}, #7928ca)`,
                  boxShadow: `0 0 20px ${event.color}60`,
                }}
              >
                <span>Register Squad</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

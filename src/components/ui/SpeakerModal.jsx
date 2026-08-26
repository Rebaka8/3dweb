import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Quote, Sparkles, Award, Users, BookOpen } from 'lucide-react';

export function SpeakerModal({ speaker, onClose, onClickSound }) {
  if (!speaker) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl cyber-glass p-6 md:p-8 rounded-3xl border shadow-neon-cyan overflow-hidden"
          style={{ borderColor: speaker.color }}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-space-950"
                  style={{ backgroundColor: speaker.color }}
                >
                  {speaker.badge}
                </span>
                <span className="text-xs font-mono text-slate-400">{speaker.stats.edition}</span>
              </div>
              <h2 className="font-orbitron font-black text-2xl md:text-3xl text-white uppercase mt-1">
                {speaker.name}
              </h2>
              <p className="text-xs font-mono text-cyan-300 font-medium">{speaker.role}</p>
              <p className="text-[11px] font-rajdhani text-slate-400">{speaker.affiliation}</p>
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

          {/* Keynote Quote Block */}
          <div
            className="p-4 rounded-2xl my-4 border relative overflow-hidden"
            style={{
              background: 'rgba(6, 11, 30, 0.85)',
              borderColor: `${speaker.color}40`,
            }}
          >
            <Quote className="w-6 h-6 mb-2 opacity-40" style={{ color: speaker.color }} />
            <p className="text-sm font-rajdhani italic text-slate-100 leading-relaxed">
              "{speaker.quote}"
            </p>
            <div className="mt-2 text-[11px] font-orbitron font-semibold tracking-wider text-right" style={{ color: speaker.color }}>
              — Keynote: {speaker.keynote}
            </div>
          </div>

          {/* Bio Dossier */}
          <div className="space-y-2 my-4">
            <h4 className="text-xs font-orbitron font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-cyan-neon" />
              <span>Historical Techfest Impact</span>
            </h4>
            <p className="text-sm font-rajdhani text-slate-300 leading-relaxed bg-space-950/60 p-3.5 rounded-xl border border-white/5">
              {speaker.bio}
            </p>
          </div>

          {/* Audience Metric & Footer */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Users className="w-4 h-4 text-cyan-neon" />
              <span>{speaker.stats.attendees} Audience in Convocation Hall</span>
            </div>

            <button
              onClick={() => {
                onClickSound?.();
                onClose();
              }}
              className="px-5 py-2 rounded-xl bg-space-900 border border-slate-700 hover:border-cyan-neon text-xs font-orbitron font-semibold text-white transition-all cursor-pointer"
            >
              Close Dossier
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}

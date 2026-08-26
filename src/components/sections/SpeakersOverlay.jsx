import React from 'react';
import { motion } from 'framer-motion';
import { SPEAKERS_DATA } from '../../data/speakersData';
import { Award, Quote, Users, ArrowUpRight, Sparkles } from 'lucide-react';

export function SpeakersOverlay({ onSelectSpeaker, onHoverChirp, onClickSound }) {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center px-4 py-24 pointer-events-none">
      <div className="max-w-6xl w-full mx-auto space-y-8 pointer-events-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-dim border border-violet-neon/40 text-violet-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>SECTOR 03 // ILLUMINATED INTELLECT</span>
          </div>

          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            HALL OF{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-amber-300">
              TITANS & LUMINARIES
            </span>
          </h2>

          <p className="text-sm font-rajdhani text-slate-300 max-w-xl mx-auto">
            From Nobel Laureates and Space Pioneers to the world's first AI Robot Citizen, Techfest has stood as a sanctuary of visionary minds.
          </p>
        </motion.div>

        {/* Speakers Grid / Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SPEAKERS_DATA.map((speaker) => (
            <motion.div
              key={speaker.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              onClick={() => {
                onClickSound?.();
                onSelectSpeaker(speaker);
              }}
              onMouseEnter={onHoverChirp}
              className="p-6 rounded-2xl cyber-glass border border-slate-800 hover:border-violet-neon transition-all duration-300 group cursor-pointer transform hover:-translate-y-1 shadow-lg relative flex flex-col justify-between"
              style={{
                borderColor: `${speaker.color}40`,
              }}
            >
              {/* Badge & Edition */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded text-space-950"
                    style={{ backgroundColor: speaker.color }}
                  >
                    {speaker.badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">{speaker.stats.edition}</span>
                </div>

                <h3 className="font-orbitron font-bold text-xl text-white uppercase group-hover:text-cyan-neon transition-colors">
                  {speaker.name}
                </h3>

                <div className="text-xs font-mono text-cyan-300 mt-0.5 mb-1">{speaker.role}</div>
                <div className="text-[11px] font-rajdhani text-slate-400 mb-4">{speaker.affiliation}</div>

                {/* Keynote Quote Snippet */}
                <div className="p-3 rounded-xl bg-space-950/70 border border-slate-800/80 mb-4">
                  <p className="text-xs font-rajdhani italic text-slate-300 line-clamp-2">
                    "{speaker.quote}"
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-cyan-neon" />
                  {speaker.stats.attendees}
                </span>
                <span className="flex items-center gap-1 text-cyan-neon font-bold group-hover:translate-x-1 transition-transform">
                  <span>Inspect Bio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

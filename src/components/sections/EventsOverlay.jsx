import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EVENT_CATEGORIES, EVENTS_DATA } from '../../data/eventsData';
import { Trophy, Calendar, Sparkles, ArrowRight, ShieldAlert } from 'lucide-react';

export function EventsOverlay({ onSelectEvent, onHoverChirp, onClickSound }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredEvents = selectedCategory === 'All'
    ? EVENTS_DATA
    : EVENTS_DATA.filter((e) => e.category === selectedCategory);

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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-magenta-dim border border-magenta-neon/40 text-magenta-neon text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SECTOR 02 // COMPETITIVE BATTLEGROUNDS</span>
          </div>

          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            ORBITAL EVENT{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-magenta-neon via-rose-400 to-amber-400">
              CONSTELLATION
            </span>
          </h2>

          <p className="text-sm font-rajdhani text-slate-300 max-w-xl mx-auto">
            Direct your sensors towards the floating 3D pods orbiting in space, or inspect each combat protocol and hackathon dossier below.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onClickSound?.();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={onHoverChirp}
                className={`px-3.5 py-1.5 rounded-full text-xs font-orbitron font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-magenta-neon text-space-950 shadow-[0_0_15px_rgba(255,0,122,0.6)] font-bold'
                    : 'cyber-glass text-slate-300 hover:text-white hover:border-slate-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredEvents.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              onClick={() => {
                onClickSound?.();
                onSelectEvent(event);
              }}
              onMouseEnter={onHoverChirp}
              className="p-5 rounded-2xl cyber-glass border border-slate-800 hover:border-cyan-neon transition-all duration-300 group cursor-pointer transform hover:-translate-y-1 shadow-lg relative overflow-hidden"
              style={{
                borderColor: `${event.color}40`,
              }}
            >
              {/* Top Accent Line */}
              <div
                className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                style={{ backgroundColor: event.color }}
              />

              <div className="flex items-start justify-between gap-2 mb-2">
                <span
                  className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded text-space-950"
                  style={{ backgroundColor: event.color }}
                >
                  {event.category}
                </span>

                <div className="flex items-center gap-1 text-xs font-mono font-bold text-amber-400">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{event.prize}</span>
                </div>
              </div>

              <h3 className="font-orbitron font-black text-xl text-white uppercase group-hover:text-cyan-neon transition-colors mt-1">
                {event.title}
              </h3>

              <p className="text-xs font-rajdhani text-slate-300 line-clamp-2 mt-1 mb-4">
                {event.tagline}
              </p>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-cyan-neon" />
                  {event.dates}
                </span>
                <span className="flex items-center gap-1 text-cyan-neon font-bold group-hover:translate-x-1 transition-transform">
                  <span>Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { SPONSOR_TIERS } from '../../data/sponsorsData';
import { Globe, Shield, Rocket, Cpu, Award, Zap, Radio, Cloud } from 'lucide-react';

export function SponsorsOverlay({ onHoverChirp, onClickSound }) {
  const getIcon = (name) => {
    switch (name) {
      case 'Rocket': return <Rocket className="w-5 h-5" />;
      case 'Plane': return <Rocket className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'Award': return <Award className="w-5 h-5" />;
      case 'Shield': return <Shield className="w-5 h-5" />;
      case 'Radio': return <Radio className="w-5 h-5" />;
      default: return <Zap className="w-5 h-5" />;
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center px-4 py-24 pointer-events-none">
      <div className="max-w-6xl w-full mx-auto space-y-10 pointer-events-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-dim border border-cyan-neon/40 text-cyan-neon text-xs font-mono font-bold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            <span>SECTOR 04 // STRATEGIC ECOSYSTEM</span>
          </div>

          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            STRATEGIC{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-blue-400 to-indigo-400">
              ALLIANCES & PATRONS
            </span>
          </h2>

          <p className="text-sm font-rajdhani text-slate-300 max-w-xl mx-auto">
            Empowered by premier space agencies, aerospace leaders, global computing titans, and international patronages.
          </p>
        </motion.div>

        {/* Tier Groups */}
        <div className="space-y-8">
          {SPONSOR_TIERS.map((tierGroup, tIdx) => (
            <motion.div
              key={tIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.6 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-3">
                <div
                  className="h-2 w-2 rounded-full shadow-lg"
                  style={{ backgroundColor: tierGroup.color, boxShadow: `0 0 10px ${tierGroup.color}` }}
                />
                <h3 className="font-orbitron font-bold text-sm tracking-wider uppercase text-slate-200">
                  {tierGroup.tier}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-space-900 border border-slate-800 text-slate-400">
                  {tierGroup.badge}
                </span>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {tierGroup.sponsors.map((sp, sIdx) => (
                  <div
                    key={sIdx}
                    onMouseEnter={onHoverChirp}
                    className="p-5 rounded-2xl cyber-glass border border-slate-800 hover:border-cyan-neon transition-all duration-300 transform hover:-translate-y-1 group shadow-lg flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center bg-space-950 border border-slate-700 group-hover:border-cyan-neon transition-colors"
                        style={{ color: tierGroup.color }}
                      >
                        {getIcon(sp.icon)}
                      </div>

                      <h4 className="font-orbitron font-black text-lg text-white uppercase group-hover:text-cyan-neon transition-colors">
                        {sp.name}
                      </h4>
                      <p className="text-xs font-mono text-cyan-300 mt-1">{sp.role}</p>
                    </div>

                    <div className="text-[11px] font-rajdhani text-slate-400 mt-3 pt-2 border-t border-slate-800">
                      {sp.desc}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

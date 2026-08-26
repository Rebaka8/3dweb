import React from 'react';
import { SECTIONS } from '../../hooks/useScrollProgress';

export function FlightTelemetry({
  scrollProgress = 0,
  activeSectionIndex = 0,
  warpFactor = 1.0,
  onNavigateSection,
  onHoverChirp,
  onClickSound,
}) {
  const currentPercentage = Math.round(scrollProgress * 100);
  const altitudeKm = (420 - scrollProgress * 400).toFixed(1);

  return (
    <aside className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 pointer-events-none hidden sm:flex flex-col items-center">
      <div className="cyber-glass rounded-2xl p-3 border border-cyan-neon/30 flex flex-col items-center gap-3 shadow-neon-cyan">
        
        {/* Warp Velocity & Telemetry Status */}
        <div className="text-center font-mono">
          <div className="text-[9px] uppercase tracking-widest text-slate-400">WARP FACTOR</div>
          <div className="text-xs font-orbitron font-bold text-cyan-neon glow-cyan">
            {warpFactor.toFixed(2)}x
          </div>
        </div>

        {/* Vertical Orbital Spline Track */}
        <div className="relative h-44 w-1.5 bg-space-800 rounded-full flex flex-col items-center justify-between my-1">
          {/* Active Flight Indicator Progress Bar */}
          <div
            className="absolute top-0 w-full bg-gradient-to-b from-cyan-neon via-violet-400 to-magenta-neon rounded-full shadow-[0_0_10px_#00f2fe]"
            style={{ height: `${Math.max(4, currentPercentage)}%` }}
          />

          {/* Section Waypoint Nodes on the track */}
          {SECTIONS.map((sec, idx) => {
            const isPassed = activeSectionIndex >= idx;
            const isCurrent = activeSectionIndex === idx;

            return (
              <button
                key={sec.id}
                onClick={() => {
                  onClickSound?.();
                  onNavigateSection?.(idx);
                }}
                onMouseEnter={onHoverChirp}
                className="group relative z-10 pointer-events-auto cursor-pointer focus:outline-none"
                style={{ top: `${sec.progress * 100}%` }}
                title={sec.title}
              >
                <div
                  className={`w-3.5 h-3.5 -ml-1 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    isCurrent
                      ? 'bg-cyan-neon border-white scale-125 shadow-[0_0_12px_#00f2fe]'
                      : isPassed
                      ? 'bg-violet-neon border-cyan-neon/60'
                      : 'bg-space-900 border-slate-700 hover:border-cyan-neon'
                  }`}
                >
                  {isCurrent && <div className="w-1 h-1 rounded-full bg-space-950" />}
                </div>

                {/* Hover Tooltip on Left */}
                <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden group-hover:block px-2.5 py-1 rounded bg-space-950/90 border border-cyan-neon/40 text-[10px] font-orbitron text-white whitespace-nowrap shadow-lg">
                  {sec.name}
                </div>
              </button>
            );
          })}
        </div>

        {/* Progress & Orbital Altitude */}
        <div className="text-center font-mono">
          <div className="text-xs font-orbitron font-bold text-white">
            {currentPercentage}%
          </div>
          <div className="text-[8px] text-slate-400 tracking-wider">
            {altitudeKm} KM
          </div>
        </div>

      </div>
    </aside>
  );
}

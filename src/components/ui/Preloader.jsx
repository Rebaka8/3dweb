import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Zap, Sparkles } from 'lucide-react';

export function Preloader({ onComplete, onAudioInit }) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);

  const logs = [
    'CALIBRATING QUANTUM SENSORS...',
    'ESTABLISHING IIT BOMBAY ORBITAL LINK...',
    'SPAWNING 3D CONSTELLATION ASSETS...',
    'INITIALIZING SHADER POSTPROCESSING PASSES...',
    'ALIGNING WARP DRIVE TO SECTOR 00...',
    'SYSTEM READY. ENGAGE PILOT CONTROLS.'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const inc = Math.floor(Math.random() * 15) + 8;
        const next = Math.min(100, prev + inc);
        setLogIndex(Math.min(logs.length - 1, Math.floor((next / 100) * logs.length)));
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [logs.length]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.8, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-space-950 px-4 select-none scanline-overlay"
    >
      <div className="relative max-w-md w-full cyber-glass p-8 rounded-3xl border border-cyan-neon/40 shadow-neon-cyan text-center space-y-6">
        
        {/* Animated Cyber Core Icon */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-neon animate-spin-slow" />
          <div className="absolute inset-2 rounded-full border border-magenta-neon animate-pulse" />
          <span className="font-orbitron font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-violet-400 to-magenta-neon">
            TF
          </span>
        </div>

        {/* Title */}
        <div>
          <h1 className="font-orbitron font-black text-2xl tracking-widest text-white uppercase glow-cyan">
            TECHFEST
          </h1>
          <p className="text-xs font-mono text-cyan-neon tracking-widest uppercase mt-1">
            IIT BOMBAY // 30TH EDITION
          </p>
          <p className="text-[11px] font-mono text-slate-400 mt-0.5">
            VOYAGE THROUGH INNOVATION
          </p>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400 flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-cyan-neon" />
              SYSTEM BOOT
            </span>
            <span className="text-cyan-neon font-bold">{progress}%</span>
          </div>

          <div className="h-2 w-full bg-space-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-neon via-violet-500 to-magenta-neon rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Dynamic Diagnostics Terminal Log */}
        <div className="h-6 flex items-center justify-center">
          <p className="text-[11px] font-mono text-slate-300 animate-pulse tracking-wide truncate">
            &gt; {logs[logIndex]}
          </p>
        </div>

        {/* Launch Button when Ready */}
        {progress >= 100 && (
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              onAudioInit?.();
              onComplete?.();
            }}
            className="w-full py-3.5 rounded-xl font-orbitron font-bold text-sm tracking-wider uppercase bg-gradient-to-r from-cyan-neon via-violet-500 to-magenta-neon text-white shadow-neon-cyan hover:shadow-neon-magenta transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>ENTER 3D UNIVERSE</span>
          </motion.button>
        )}

      </div>
    </motion.div>
  );
}

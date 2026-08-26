import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function CyberCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor if fine pointer (desktop mouse)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      const target = e.target;
      const isInteractive =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('.cursor-pointer') ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA';

      setIsHovered(!!isInteractive);
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Reticle Outer Crosshair Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-neon/70 flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: pos.x,
          y: pos.y,
          scale: isClicked ? 0.75 : isHovered ? 1.6 : 1.0,
          borderColor: isHovered ? '#ff007a' : '#00f2fe',
          rotate: isHovered ? 90 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 24,
          stiffness: 300,
          mass: 0.2,
        }}
      >
        {/* Reticle Crosshair Ticks */}
        <div className="absolute w-2 h-[1px] bg-cyan-neon -left-1" />
        <div className="absolute w-2 h-[1px] bg-cyan-neon -right-1" />
        <div className="absolute h-2 w-[1px] bg-cyan-neon -top-1" />
        <div className="absolute h-2 w-[1px] bg-cyan-neon -bottom-1" />
      </motion.div>

      {/* Center Laser Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-cyan-neon -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_#00f2fe]"
        animate={{
          x: pos.x,
          y: pos.y,
          backgroundColor: isHovered ? '#ff007a' : '#00f2fe',
          boxShadow: isHovered ? '0 0 10px #ff007a' : '0 0 8px #00f2fe',
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 700,
          mass: 0.1,
        }}
      />
    </div>
  );
}

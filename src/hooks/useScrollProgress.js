import { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const SECTIONS = [
  { id: 'hero', name: '00 // Genesis', title: 'Techfest Core', progress: 0.0 },
  { id: 'about', name: '01 // Epicenter', title: 'About Techfest', progress: 0.22 },
  { id: 'events', name: '02 // Constellation', title: 'Events & Arenas', progress: 0.45 },
  { id: 'speakers', name: '03 // Hall of Titans', title: 'Keynote Titans', progress: 0.68 },
  { id: 'sponsors', name: '04 // Hyper Matrix', title: 'Alliances', progress: 0.85 },
  { id: 'docking', name: '05 // Command Deck', title: 'Docking & Connect', progress: 0.98 },
];

export function useScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [warpFactor, setWarpFactor] = useState(1.0);
  const scrollTriggerRef = useRef(null);

  useEffect(() => {
    // Master scrolltrigger linked to the tall scroll container
    const container = document.getElementById('scroll-container');
    if (!container) return;

    let lastProgress = 0;
    let lastTime = performance.now();

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);

        // Calculate velocity for warp distortion
        const now = performance.now();
        const dt = Math.max(1, now - lastTime);
        const dp = Math.abs(p - lastProgress);
        const vel = (dp / dt) * 1000; // units per second
        lastProgress = p;
        lastTime = now;

        const dynamicWarp = 1.0 + Math.min(3.5, vel * 1.8);
        setWarpFactor(dynamicWarp);

        // Determine active section waypoint
        let activeIdx = 0;
        for (let i = SECTIONS.length - 1; i >= 0; i--) {
          if (p >= SECTIONS[i].progress - 0.05) {
            activeIdx = i;
            break;
          }
        }
        setActiveSectionIndex(activeIdx);
      },
    });

    scrollTriggerRef.current = trigger;

    return () => {
      trigger.kill();
    };
  }, []);

  const scrollToSection = useCallback((index, lenisInstance = null) => {
    const sec = SECTIONS[index];
    if (!sec) return;

    const el = document.getElementById(`section-${sec.id}`);
    if (lenisInstance && el) {
      lenisInstance.scrollTo(el, {
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return;
    }

    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const targetProgress = sec.progress ?? 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetScrollY = targetProgress * maxScroll;

    if (lenisInstance) {
      lenisInstance.scrollTo(targetScrollY, { duration: 1.4 });
    } else {
      window.scrollTo({
        top: targetScrollY,
        behavior: 'smooth',
      });
    }
  }, []);

  return {
    scrollProgress,
    activeSectionIndex,
    activeSection: SECTIONS[activeSectionIndex],
    warpFactor,
    sections: SECTIONS,
    scrollToSection,
  };
}

import { useState, useEffect } from 'react';

/**
 * Hook to detect screen size, touch capability, device performance tier,
 * and provide user overrides for visual quality ('ultra', 'high', 'low').
 */
export function useDeviceTier() {
  const [tier, setTier] = useState('high');
  const [isMobile, setIsMobile] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const mobile = window.innerWidth < 768;
      const touch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(mobile);
      setIsTouch(touch);

      // Low end check
      const cores = navigator.hardwareConcurrency || 4;
      const mem = navigator.deviceMemory || 8;

      if (mobile || cores < 4 || mem < 4) {
        setTier('high'); // Default to high on mobile
      } else {
        setTier('ultra');
      }
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return {
    tier,
    setTier,
    isMobile,
    isTouch,
    isUltra: tier === 'ultra',
    isHigh: tier === 'high' || tier === 'ultra',
    isLow: tier === 'low',
    bloomEnabled: tier !== 'low',
    particlesMultiplier: tier === 'ultra' ? 1.0 : tier === 'high' ? 0.6 : 0.3,
  };
}

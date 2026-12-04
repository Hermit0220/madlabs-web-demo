import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToHash: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const targetId = location.hash.replace(/^#/, '');
    if (!targetId) return;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;
    let rafId: number | null = null;
    let attempts = 0;
    const maxAttempts = 30; // Timeout-based DOM retries (up to 1.5s) while target mounts

    const tryScroll = () => {
      if (cancelled) return;

      const element = document.getElementById(targetId);
      if (element) {
        rafId = requestAnimationFrame(() => {
          if (!cancelled) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        });
      } else if (attempts < maxAttempts) {
        attempts++;
        timeoutId = setTimeout(tryScroll, 50);
      }
    };

    timeoutId = setTimeout(tryScroll, 50);

    return () => {
      cancelled = true;
      if (timeoutId !== null) {
        clearTimeout(timeoutId);
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [location.pathname, location.hash, location.key]);

  return null;
};

export default ScrollToHash;

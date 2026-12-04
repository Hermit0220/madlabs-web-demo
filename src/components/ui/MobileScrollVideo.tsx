import React, { useEffect, useRef, useState } from 'react';
import './MobileScrollVideo.css';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));


interface MobileScrollVideoProps {
  previewSrc?: string;
  posterSrc?: string;
  /** Starting width in px (default: 195) */
  startW?: number;
  /** Starting height in px (default: 110) */
  startH?: number;
  /** Ending width in px (default: 380) */
  endW?: number;
  /** Ending height in px (default: 215) */
  endH?: number;
  /** Variant to enable different scroll behaviors */
  variant?: 'default' | 'hr-hero';
}

export default function MobileScrollVideo({
  previewSrc,
  posterSrc,
  startW = 195,
  startH = 110,
  endW = 380,
  endH = 215,
  variant = 'default',
}: MobileScrollVideoProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLVideoElement>(null);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setPreviewFailed(false);
  }, [previewSrc]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  // Scroll expansion: animates width + height from (startW×startH) → (endW×endH)
  useEffect(() => {
    const section = sectionRef.current;
    const surface = surfaceRef.current;
    if (!section || !surface) return;

    let frame = 0;
    let nearViewport = true;

    const update = () => {
      frame = 0;

      if (reducedMotion) {
        surface.style.width = `${endW}px`;
        surface.style.height = `${endH}px`;
        return;
      }

      const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
      const top = section.getBoundingClientRect().top;

      // Animation window: section enters at 90% of viewport → centred at 40%
      const triggerStart = viewportHeight * 0.9;
      const triggerEnd = viewportHeight * 0.4;

      const progress = clamp(
        (triggerStart - top) / Math.max(1, triggerStart - triggerEnd),
        0,
        1,
      );

      // Ease-out cubic for a snappy feel
      const eased = 1 - Math.pow(1 - progress, 3);

      let w = startW + (endW - startW) * eased;
      let h = startH + (endH - startH) * eased;

      // Ensure it doesn't overflow mobile viewport (centering fix)
      const maxW = document.documentElement.clientWidth - 32; // 16px padding on each side
      if (w > maxW) {
        const ratio = maxW / w;
        w = maxW;
        h = h * ratio;
      }

      let yOffset = 0;
      if (variant === 'hr-hero') {
        // In hr-hero variant, start pushed down, and rise to 0
        // This creates the illusion of coming from the bottom of the screen
        const pushDownAmount = 150; // pixels to push down initially
        yOffset = pushDownAmount * (1 - eased);
      }

      if (yOffset > 0) {
        surface.style.transform = `translateY(${yOffset.toFixed(1)}px)`;
      } else {
        surface.style.transform = 'none';
      }

      surface.style.width = `${w.toFixed(1)}px`;
      surface.style.height = `${h.toFixed(1)}px`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onScroll = () => {
      if (nearViewport) schedule();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        nearViewport = entry.isIntersecting;
        surface.style.willChange = nearViewport && !reducedMotion ? 'width, height' : 'auto';
        schedule();
      },
      { rootMargin: '150px 0px' },
    );

    observer.observe(section);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    resizeObserver?.observe(section);

    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
      surface.style.removeProperty('will-change');
      surface.style.removeProperty('width');
      surface.style.removeProperty('height');
      surface.style.removeProperty('transform');
    };
  }, [startW, startH, endW, endH, reducedMotion, variant]);


  // Pause video off-screen and in a hidden tab.
  useEffect(() => {
    const section = sectionRef.current;
    const video = previewRef.current;
    if (!section || !video || previewFailed) return;

    let visible = false;
    let disposed = false;

    const syncPlayback = () => {
      const shouldPlay =
        visible &&
        document.visibilityState === 'visible' &&
        !reducedMotion;

      if (!shouldPlay) {
        video.pause();
        return;
      }

      video.play().catch(() => {
        if (!disposed) video.pause();
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
        syncPlayback();
      },
      { threshold: [0, 0.15] },
    );

    observer.observe(section);
    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [previewSrc, previewFailed, reducedMotion]);

  return (
    <section ref={sectionRef} className="mad-mobile-video" aria-label="MAD Labs introduction">
      <div ref={surfaceRef} className="mad-mobile-video__surface">
        {posterSrc && (
          <img
            className="mad-mobile-video__poster"
            src={posterSrc}
            alt=""
            width="1920"
            height="1080"
            decoding="async"
          />
        )}

        {!posterSrc && (
          <div className="mad-mobile-video__placeholder" aria-hidden="true">
            MAD LABS
          </div>
        )}

        {previewSrc && !previewFailed && !reducedMotion && (
          <video
            ref={previewRef}
            className="mad-mobile-video__preview"
            src={previewSrc}
            poster={posterSrc}
            width="1920"
            height="1080"
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onError={() => setPreviewFailed(true)}
          />
        )}

        <div className="mad-mobile-video__shade" aria-hidden="true" />
      </div>
    </section>
  );
}

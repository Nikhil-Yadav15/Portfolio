'use client';

import React, { useEffect, useRef } from 'react';

/**
 * CosmicHorizon
 * Zero-React-re-render scroll-linked horizon scene:
 * - Mutates compositor transform/opacity directly via Framer Motion scrollYProgress subscription
 * - Automatically pauses the background black-hole video when scrolled out of State 1
 * - Respects prefers-reduced-motion (static celestial frame without auto-playing video)
 */
const CosmicHorizon = React.memo(function CosmicHorizon({ scrollYProgress }) {
  const state1Ref = useRef(null);
  const state2Ref = useRef(null);
  const domeRef = useRef(null);
  const gridRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyProgress = (scrollProgress) => {
      // State 1: Black Hole departure (0.00 -> 0.22)
      const s1Progress = Math.min(Math.max((scrollProgress - 0.01) / 0.2, 0), 1);
      const s1Visible = scrollProgress < 0.23;

      if (state1Ref.current) {
        state1Ref.current.style.opacity = s1Visible ? String(1 - s1Progress) : '0';
        state1Ref.current.style.transform = `translate3d(0, ${s1Progress * 70}px, 0) scale(${1 - s1Progress * 0.08})`;
        state1Ref.current.style.visibility = s1Visible ? 'visible' : 'hidden';
      }

      // Pause/resume hidden video to free GPU video decoder outside State 1
      const video = videoRef.current;
      if (video) {
        if (!s1Visible || prefersReduced) {
          if (!video.paused) video.pause();
        } else if (video.paused && !document.hidden) {
          video.play().catch(() => {});
        }
      }

      // State 2: Horizon Dome & Grid emergence (0.24 -> 0.62)
      const s2Visible = scrollProgress > 0.22;
      const morphT = Math.min(Math.max((scrollProgress - 0.24) / 0.38, 0), 1);
      const easeMorph = morphT * morphT * (3 - 2 * morphT);
      const curveOpacity = Math.min(Math.max((scrollProgress - 0.24) / 0.22, 0), 1);
      const gridProgress = Math.min(Math.max((scrollProgress - 0.32) / 0.32, 0), 1);

      if (state2Ref.current) {
        state2Ref.current.style.opacity = s2Visible ? String(curveOpacity) : '0';
        state2Ref.current.style.visibility = s2Visible ? 'visible' : 'hidden';
      }
      if (domeRef.current) {
        domeRef.current.style.transform = `translateY(${-62 + easeMorph * 26}%)`;
      }
      if (gridRef.current) {
        gridRef.current.style.opacity = String(gridProgress * 0.65);
      }
    };

    const initial = scrollYProgress ? scrollYProgress.get() : 0;
    applyProgress(initial);

    if (!scrollYProgress) return undefined;
    const unsubscribe = scrollYProgress.on('change', applyProgress);
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10" aria-hidden="true">
      {/* STATE 1: Horizon Black Hole */}
      <div
        ref={state1Ref}
        className="pointer-events-none absolute inset-0 overflow-hidden select-none flex items-end justify-center will-change-transform"
        style={{ isolation: 'isolate' }}
      >
        {/* Atmospheric Radial Glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] sm:w-[1250px] md:w-[1600px] h-[380px] sm:h-[680px] md:h-[800px] pointer-events-none z-[5]"
          style={{
            background:
              'radial-gradient(at 50% 100%, rgba(245, 158, 11, 0.22) 0%, rgba(217, 119, 6, 0.12) 24%, rgba(120, 53, 15, 0.06) 50%, rgba(24, 15, 6, 0.02) 74%, transparent 88%)',
            filter: 'blur(50px)',
            transformOrigin: '50% 100%',
          }}
        />

        {/* Black Hole Video Container */}
        <div
          className="relative w-full max-w-[1700px] h-[280px] xs:h-[340px] sm:h-[500px] md:h-[580px] lg:h-[640px] flex items-end justify-center overflow-hidden pointer-events-none z-10"
          style={{
            maskImage: 'radial-gradient(55% 82% at 50% 100%, rgb(255, 255, 255) 72%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(55% 82% at 50% 100%, rgb(255, 255, 255) 72%, transparent 100%)',
          }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] xs:w-[980px] sm:w-[1450px] md:w-[1800px] lg:w-[2000px] h-[560px] xs:h-[680px] sm:h-[1000px] md:h-[1160px] lg:h-[1280px] pointer-events-none">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              loop
              muted
              preload="auto"
              className="w-full h-full object-cover object-top pointer-events-none select-none"
              style={{
                mixBlendMode: 'screen',
                filter: 'hue-rotate(127deg) brightness(0.84) contrast(1.12) saturate(1.12)',
              }}
            >
              <source src="/videos/black-hole.webm" type="video/webm" />
              <source src="/videos/black-hole.mp4" type="video/mp4" />
            </video>
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-[6px] pointer-events-none"
            style={{ background: 'linear-gradient(transparent, #050507)' }}
          />
        </div>
      </div>

      {/* STATE 2: Celestial Horizon Dome & 72px Grid */}
      <div
        ref={state2Ref}
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0, visibility: 'hidden' }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            ref={domeRef}
            className="absolute w-[280dvw] sm:w-[200dvw] md:w-full h-full left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 pointer-events-none will-change-transform"
            style={{ isolation: 'isolate', transform: 'translateY(-62%)' }}
          >
            <div
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: 'rgb(255, 255, 255)',
                boxShadow: 'rgba(255, 255, 255, 0.55) 0px -3px 18px 0px',
                transform: 'scale(1.30)',
              }}
            />
            <div
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: '#f59e0b',
                filter: 'blur(34px)',
                opacity: 0.82,
                transform: 'scale(1.2)',
              }}
            />
            <div
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: '#b45309',
                filter: 'blur(24px)',
                opacity: 0.85,
                transform: 'scale(1.24)',
              }}
            />
            <div
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: '#050507',
                filter: 'blur(46px)',
                transform: 'scale(1.21)',
              }}
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-0">
          <div
            className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(217, 119, 6, 0.08) 42%, rgba(217, 119, 6, 0) 70%)',
            }}
          />
          <div
            ref={gridRef}
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
              maskImage: 'radial-gradient(62% 55%, black 20%, transparent 78%)',
              WebkitMaskImage: 'radial-gradient(62% 55%, black 20%, transparent 78%)',
              opacity: 0,
            }}
          />
        </div>
      </div>
    </div>
  );
});

export default CosmicHorizon;

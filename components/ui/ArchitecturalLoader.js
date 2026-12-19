'use client';

import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

const easeOutQuart = [0.22, 1, 0.36, 1];
const easeCurtain = [0.76, 0, 0.24, 1];
const easeCount = [0.4, 0, 0.2, 1];

const LETTERS = ['n', 'i', 'k', 'h', 'i', 'l'];

const GUIDES = [
  { d: 'M20 280H980', delay: 0.04 },
  { d: 'M60 172H940', delay: 0.12 },
  { d: 'M100 350H760', delay: 0.2 },
  { d: 'M176 70V380', delay: 0.15 },
  { d: 'M440 90V380', delay: 0.22 },
  { d: 'M708 110V400', delay: 0.28 },
  { d: 'M110 372L580 84', delay: 0.25 },
];

const SPECS = [
  { x: 22, y: 272, text: 'baseline', delay: 0.3 },
  { x: 62, y: 164, text: 'x-height', delay: 0.38 },
  { x: 102, y: 342, text: 'descender', delay: 0.45 },
];

export default function ArchitecturalLoader({ onLoadingComplete }) {
  const [phase, setPhase] = useState('wait'); // 'wait' -> 'draw' -> 'done'
  const [count, setCount] = useState('000%');
  const [layout, setLayout] = useState({ dotX: 740, shift: 0 });
  const measureRef = useRef(null);

  const skipIntro = useCallback(() => {
    setPhase('done');
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('is-loading');
      document.body.style.overflow = '';
    }
    if (onLoadingComplete) onLoadingComplete();
  }, [onLoadingComplete]);

  // 1. Session-once & reduced-motion gate + readiness check
  useEffect(() => {
    let active = true;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasVisited =
      typeof sessionStorage !== 'undefined' &&
      sessionStorage.getItem('portfolio_visited');

    if (hasVisited || prefersReduced) {
      skipIntro();
      return () => {
        active = false;
      };
    }

    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('portfolio_visited', '1');
    }

    const startDraw = () => {
      if (active) setPhase((p) => (p === 'wait' ? 'draw' : p));
    };

    const timer = setTimeout(startDraw, 400);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        clearTimeout(timer);
        startDraw();
      });
    }

    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('is-loading');
      document.body.style.overflow = 'hidden';
    }

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [skipIntro]);

  // Allow Escape key to skip intro immediately
  useEffect(() => {
    if (phase === 'done') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') skipIntro();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, skipIntro]);

  // 2. Measure exact bounding box of the word to center wordmark + accent dot
  useLayoutEffect(() => {
    if (phase !== 'draw' || !measureRef.current) return;
    try {
      const bbox = measureRef.current.getBBox();
      const dotXPos = bbox.x + bbox.width + 22;
      const shiftX = 500 - (bbox.x + dotXPos + 30) / 2;
      setLayout({ dotX: dotXPos, shift: shiftX });
    } catch {
      setLayout({ dotX: 740, shift: 0 });
    }
  }, [phase]);

  // 3. Snappier 1.75s counter & exit progression (was 2.55s)
  useEffect(() => {
    if (phase !== 'draw') return undefined;

    const controls = animate(0, 100, {
      duration: 1.55,
      ease: easeCount,
      onUpdate: (latest) => {
        setCount(`${String(Math.round(latest)).padStart(3, '0')}%`);
      },
    });

    const exitTimer = setTimeout(() => {
      setPhase('done');
    }, 1750);

    return () => {
      controls.stop();
      clearTimeout(exitTimer);
    };
  }, [phase]);

  const handleExitComplete = () => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('is-loading');
      document.body.style.overflow = '';
    }
    if (onLoadingComplete) {
      onLoadingComplete();
    }
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[99999] grid place-items-center backdrop-blur-2xl text-[#f8f7ff] overflow-hidden select-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(48, 16, 96, 0.42) 0%, rgba(28, 9, 58, 0.78) 55%, rgba(8, 2, 18, 0.96) 100%)',
          }}
          role="status"
          aria-label="Loading Nikhil Yadav's portfolio"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: easeCurtain },
          }}
        >
          {/* Ambient Center Aperture Glow */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <div className="w-[850px] h-[460px] bg-gradient-to-r from-violet-600/28 via-fuchsia-600/20 to-indigo-600/28 rounded-full blur-[140px]" />
          </div>

          {/* Inline SVG grain overlay (0 KB extra network fetch vs 146 KB noise.jpg) */}
          <div
            className="loader-grain pointer-events-none absolute inset-[-10%] opacity-20 mix-blend-overlay z-0"
            aria-hidden="true"
          />

          {/* Top-Left Identity */}
          <div className="absolute top-5 sm:top-8 left-5 sm:left-10 flex flex-col gap-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#e9d5ffd9] font-medium z-10">
            <span className="font-semibold text-white">nikhil yadav</span>
          </div>

          {/* Top-Right Skip Control */}
          <div className="absolute top-5 sm:top-8 right-5 sm:right-10 flex items-center gap-4 z-10">
            <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-[0.16em] text-[#c4b5fd]">
              portfolio 2026
            </span>
            <button
              type="button"
              onClick={skipIntro}
              className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] hover:border-violet-400/50 text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-200 hover:text-white transition-colors cursor-pointer"
            >
              Skip
            </button>
          </div>

          {/* Centerpiece Architectural SVG Blueprint */}
          {phase === 'draw' && (
            <motion.svg
              className="relative w-[88dvw] sm:w-[min(66dvw,840px)] h-auto overflow-visible z-10"
              viewBox="0 0 1000 420"
              fill="none"
              aria-hidden="true"
              exit={{
                opacity: 0,
                y: -36,
                transition: { duration: 0.35, ease: easeOutQuart },
              }}
            >
              <g transform={`translate(${layout.shift} 0)`}>
                <text
                  ref={measureRef}
                  x="176"
                  y="280"
                  className="font-sans font-semibold text-[250px] tracking-[-0.035em]"
                  style={{ opacity: 0, pointerEvents: 'none' }}
                >
                  nikhil
                </text>

                <g className="stroke-[rgba(192,132,252,0.65)] stroke-[1px] fill-none [vector-effect:non-scaling-stroke]">
                  {GUIDES.map((guide, idx) => (
                    <motion.path
                      key={idx}
                      d={guide.d}
                      strokeDasharray="1 1"
                      pathLength={1}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{
                        pathLength: 1,
                        opacity: [0, 1, 1, 0.45],
                      }}
                      transition={{
                        pathLength: { duration: 0.65, delay: guide.delay, ease: easeOutQuart },
                        opacity: { duration: 1.5, delay: guide.delay, times: [0, 0.12, 0.65, 1] },
                      }}
                    />
                  ))}

                  <motion.circle
                    cx={layout.dotX}
                    cy="252"
                    r="36"
                    strokeDasharray="1 1"
                    className="stroke-[rgba(216,180,254,0.85)]"
                    pathLength={1}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6, delay: 0.35, ease: easeOutQuart }}
                  />
                </g>

                {SPECS.map((spec, idx) => (
                  <motion.text
                    key={idx}
                    x={spec.x}
                    y={spec.y}
                    className="font-mono text-[13px] uppercase tracking-[0.14em] fill-[#e9d5ff] font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0.75] }}
                    transition={{ duration: 1.3, delay: spec.delay, times: [0, 0.15, 0.7, 1] }}
                  >
                    {spec.text}
                  </motion.text>
                ))}

                <motion.text
                  x="176"
                  y="280"
                  className="font-heading font-semibold text-[250px] tracking-[-0.035em] fill-none stroke-white stroke-[1.4px] [stroke-dasharray:1400] [vector-effect:non-scaling-stroke]"
                  initial={{ strokeDashoffset: 1400, opacity: 1 }}
                  animate={{
                    strokeDashoffset: 0,
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    strokeDashoffset: { duration: 0.75, delay: 0.3, ease: 'easeInOut' },
                    opacity: { duration: 1.25, delay: 0.3, times: [0, 0.8, 1] },
                  }}
                >
                  nikhil
                </motion.text>

                <text
                  x="176"
                  y="280"
                  className="font-heading font-semibold text-[250px] tracking-[-0.035em] fill-white"
                >
                  {LETTERS.map((char, index) => (
                    <motion.tspan
                      key={index}
                      initial={{ fillOpacity: 0 }}
                      animate={{ fillOpacity: 1 }}
                      transition={{
                        duration: 0.24,
                        delay: 0.8 + index * 0.07,
                        ease: 'easeOut',
                      }}
                    >
                      {char}
                    </motion.tspan>
                  ))}
                </text>

                <motion.circle
                  cx={layout.dotX}
                  cy="252"
                  r="30"
                  className="fill-[#c084fc]"
                  initial={{ scale: 0, y: -90 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 16,
                    delay: 1.15,
                  }}
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    filter: 'drop-shadow(0 0 16px rgba(192, 132, 252, 0.95))',
                  }}
                />
              </g>
            </motion.svg>
          )}

          {/* Bottom-Left Tabular Count */}
          <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-10 z-10">
            <span className="font-mono font-semibold text-[clamp(32px,4dvw,56px)] tracking-[-0.02em] [font-feature-settings:'tnum'_1] text-white">
              {count}
            </span>
          </div>

          {/* Bottom-Right Role */}
          <div className="hidden sm:flex absolute bottom-5 sm:bottom-8 right-5 sm:right-10 flex-col gap-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#e9d5ffd9] font-medium text-right z-10">
            <span className="font-semibold text-white">full-stack &amp; ai engineer</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

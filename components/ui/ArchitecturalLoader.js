'use client';

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';

// Easing curves matching the original portfolio
const easeOutQuart = [0.22, 1, 0.36, 1];
const easeCurtain = [0.76, 0, 0.24, 1];
const easeCount = [0.4, 0, 0.2, 1];

// Word glyphs to construct letter-by-letter
const LETTERS = ['n', 'i', 'k', 'h', 'i', 'l'];

// Architectural Blueprint Guidelines
const GUIDES = [
  { d: 'M20 280H980', delay: 0.05 },      // Baseline
  { d: 'M60 172H940', delay: 0.16 },      // x-Height
  { d: 'M100 350H760', delay: 0.28 },     // Descender
  { d: 'M176 70V380', delay: 0.2 },       // Left Stem Anchor
  { d: 'M440 90V380', delay: 0.32 },      // Center Stem Anchor
  { d: 'M708 110V400', delay: 0.44 },     // Right Stem Anchor
  { d: 'M110 372L580 84', delay: 0.38 },  // Angular Construction Ray
];

// Typographic Specification Labels
const SPECS = [
  { x: 22, y: 272, text: 'baseline', delay: 0.5 },
  { x: 62, y: 164, text: 'x-height', delay: 0.6 },
  { x: 102, y: 342, text: 'descender', delay: 0.7 },
];

export default function ArchitecturalLoader({ onLoadingComplete }) {
  const [phase, setPhase] = useState('wait'); // 'wait' -> 'draw' -> 'done'
  const [count, setCount] = useState('000%');
  const [layout, setLayout] = useState({ dotX: 740, shift: 0 });
  const measureRef = useRef(null);

  // 1. Initial Font / Readiness Check
  useEffect(() => {
    let active = true;

    // ── Session-once logic: skip full animation on return visits ──
    const hasVisited = typeof sessionStorage !== 'undefined' && sessionStorage.getItem('portfolio_visited');

    if (hasVisited) {
      // Skip instantly on return visits in the same session
      setPhase('done');
      if (onLoadingComplete) onLoadingComplete();
      return () => { active = false; };
    }

    // Mark session as visited so the next reload skips the loader
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('portfolio_visited', '1');
    }

    const startDraw = () => {
      if (active) setPhase((p) => (p === 'wait' ? 'draw' : p));
    };

    const timer = setTimeout(startDraw, 600);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        clearTimeout(timer);
        startDraw();
      });
    }

    // Lock page scroll during loader
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('is-loading');
      document.body.style.overflow = 'hidden';
    }

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [onLoadingComplete]);

  // 2. Measure exact bounding box of the word to dynamically position the target dot & center group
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

  // 3. Counter and Phase Progression
  useEffect(() => {
    if (phase !== 'draw') return;

    // Number counting 000% -> 100%
    const controls = animate(0, 100, {
      duration: 2.3,
      ease: easeCount,
      onUpdate: (latest) => {
        setCount(`${String(Math.round(latest)).padStart(3, '0')}%`);
      },
    });

    // Complete after 2.55s
    const exitTimer = setTimeout(() => {
      setPhase('done');
    }, 2550);

    return () => {
      controls.stop();
      clearTimeout(exitTimer);
    };
  }, [phase]);

  // Unlock document on exit complete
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
            background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(48, 16, 96, 0.42) 0%, rgba(28, 9, 58, 0.78) 55%, rgba(8, 2, 18, 0.96) 100%)',
          }}
          role="status"
          aria-label="Loading Nikhil Yadav's portfolio"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.9, ease: easeCurtain },
          }}
        >
          {/* ── Translucent Center Aperture Glow (Luminous Purple Core) ── */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <div className="w-[850px] h-[460px] bg-gradient-to-r from-violet-600/28 via-fuchsia-600/20 to-indigo-600/28 rounded-full blur-[140px] animate-pulse" />
          </div>

          {/* ── Translucent Glass Texture Overlay (Preserves optical transparency & vibrancy) ── */}
          <div
            className="pointer-events-none absolute inset-[-10%] opacity-14 mix-blend-overlay bg-repeat z-0"
            style={{
              backgroundImage: 'url(/noise.jpg)',
              backgroundSize: '620px',
              animation: 'texture-crawl 1.2s steps(5, end) infinite',
            }}
            aria-hidden="true"
          />

          {/* ── Corner 1: Top-Left (Identity & Origin) ── */}
          <div className="absolute top-5 sm:top-8 left-5 sm:left-10 flex flex-col gap-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#e9d5ffd9] font-medium z-10">
            <span className="font-semibold text-white">nikhil yadav</span>
          </div>

          {/* ── Corner 2: Top-Right (Visitor Log) ── */}
          <div className="hidden sm:flex absolute top-5 sm:top-8 right-5 sm:right-10 flex-col gap-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#e9d5ffd9] font-medium text-right z-10">
            <span className="font-semibold text-white">visitor no. #1</span>
            <span className="opacity-75 text-[#c4b5fd]">glad you dropped by</span>
          </div>

          {/* ── Centerpiece: Monolithic Architectural SVG Blueprint ── */}
          {phase === 'draw' && (
            <motion.svg
              className="relative w-[88dvw] sm:w-[min(66dvw,840px)] h-auto overflow-visible z-10"
              viewBox="0 0 1000 420"
              fill="none"
              aria-hidden="true"
              exit={{
                opacity: 0,
                y: -40,
                transition: { duration: 0.45, ease: easeOutQuart },
              }}
            >
              <g transform={`translate(${layout.shift} 0)`}>
                {/* Invisible measurement word to calculate exact bounding box */}
                <text
                  ref={measureRef}
                  x="176"
                  y="280"
                  className="font-sans font-semibold text-[250px] tracking-[-0.035em]"
                  style={{ opacity: 0, pointerEvents: 'none' }}
                >
                  nikhil
                </text>

                {/* 1. Typographic Guidelines (drawn with pathLength in glowing electric lilac hairlines) */}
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
                        pathLength: { duration: 0.9, delay: guide.delay, ease: easeOutQuart },
                        opacity: { duration: 2.1, delay: guide.delay, times: [0, 0.1, 0.65, 1] },
                      }}
                    />
                  ))}

                  {/* Compass circle target guide around the period dot */}
                  <motion.circle
                    cx={layout.dotX}
                    cy="252"
                    r="36"
                    strokeDasharray="1 1"
                    className="stroke-[rgba(216,180,254,0.85)]"
                    pathLength={1}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.55, ease: easeOutQuart }}
                  />
                </g>

                {/* 2. Typographic Specification Labels in Luminous Lilac */}
                {SPECS.map((spec, idx) => (
                  <motion.text
                    key={idx}
                    x={spec.x}
                    y={spec.y}
                    className="font-mono text-[13px] uppercase tracking-[0.14em] fill-[#e9d5ff] font-medium"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0.75] }}
                    transition={{ duration: 1.8, delay: spec.delay, times: [0, 0.15, 0.7, 1] }}
                  >
                    {spec.text}
                  </motion.text>
                ))}

                {/* 3. Wireframe Word Outline Drawing in Crisp Luminous White */}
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
                    strokeDashoffset: { duration: 1.05, delay: 0.5, ease: 'easeInOut' },
                    opacity: { duration: 1.8, delay: 0.5, times: [0, 0.8, 1] },
                  }}
                >
                  nikhil
                </motion.text>

                {/* 4. Solid Glyph Staggered Fill in Pure Radiant White */}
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
                        duration: 0.3,
                        delay: 1.25 + index * 0.1,
                        ease: 'easeOut',
                      }}
                    >
                      {char}
                    </motion.tspan>
                  ))}
                </text>

                {/* 5. Spring Dropping Accent Dot — Luminous Electric Purple Jewel */}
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
                    damping: 15,
                    delay: 1.8,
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

          {/* ── Corner 3: Bottom-Left (Large 3-Digit Tabular Count) ── */}
          <div className="absolute bottom-5 sm:bottom-8 left-5 sm:left-10 z-10">
            <span className="font-mono font-semibold text-[clamp(32px,4dvw,56px)] tracking-[-0.02em] [font-feature-settings:'tnum'_1] text-white">
              {count}
            </span>
          </div>

          {/* ── Corner 4: Bottom-Right (Discipline / Role) ── */}
          <div className="hidden sm:flex absolute bottom-5 sm:bottom-8 right-5 sm:right-10 flex-col gap-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#e9d5ffd9] font-medium text-right z-10">
            <span className="font-semibold text-white">full stack &amp; ai engineer</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

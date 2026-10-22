'use client';

import React from 'react';
import { motion } from 'framer-motion';

/**
 * CosmicHorizon
 * Perfect 1:1 implementation matching Reference Image 2:
 * 1. State 1 (scroll = 0):
 *    - Perfectly centered black hole at bottom middle (no offset rings!)
 *    - Pure black event horizon core
 *    - Thick blindingly bright white core accretion rim wrapping over the silhouette
 *    - Concentric electric purple and neon violet lensing rings
 *    - Horizontal relativistic light sweeps fanning across the bottom horizon line
 *    - Atmospheric soft violet diffusion lighting up the lower sky
 * 2. State 2 (on scroll down):
 *    - State 1 dissolves cleanly as the curve inverts into the massive concave eclipse arc
 *    - Perspective grid floor appears below the concave curve
 *    - At scroll = 0, State 2 is completely hidden (opacity 0)
 */
export default function CosmicHorizon({ scrollProgress = 0 }) {
  // Normalized scroll transition: 0 = State 1 (pure black hole), 1 = State 2 (concave arc)
  const p = Math.min(Math.max(scrollProgress / 0.5, 0), 1);

  // Opacities for smooth crossfade
  // State 1 black hole is fully visible at p=0, fades out by p=0.32
  const state1Opacity = Math.max(0, 1 - p / 0.3);
  const state1Scale = 1 + p * 0.6;

  // State 2 concave arc is completely hidden at p=0 (opacity 0), fades in as p exceeds 0.12
  const state2Opacity = Math.min(Math.max((p - 0.1) / 0.32, 0), 1);
  const gridOpacity = Math.min(Math.max((p - 0.18) / 0.35, 0), 0.65);

  // SVG coordinate system for State 2 concave arc (1440 x 900)
  // At p=1: Left (0, 440), Center dip (720, 620), Right (1440, 440)
  const yEnds = 440;
  const cyDip = 620;
  const concaveArcPath = `M 0 ${yEnds} Q 720 ${cyDip} 1440 ${yEnds}`;
  const concaveFillPath = `M 0 ${yEnds} Q 720 ${cyDip} 1440 ${yEnds} L 1440 900 L 0 900 Z`;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">

      {/* ════════════════════════════════════════════════════════════
          STATE 1: THE CELESTIAL BLACK HOLE (Exact match for Image 2)
          Centered at bottom middle, thick blinding white accretion arch,
          concentric electric purple lensing rings & horizontal light sweeps
          ════════════════════════════════════════════════════════════ */}
      {state1Opacity > 0.005 && (
        <div
          className="absolute inset-0 pointer-events-none flex flex-col justify-end items-center"
          style={{
            opacity: state1Opacity,
            transform: `translateY(${p * 60}px) scale(${state1Scale})`,
            transition: 'opacity 0.1s linear',
          }}
        >
          {/* ── Atmospheric Soft Violet Radial Diffusion ── */}
          <div
            className="absolute bottom-0 inset-x-0 h-[52vh] pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 90% 75% at 50% 100%, rgba(147, 51, 234, 0.45) 0%, rgba(109, 40, 217, 0.25) 35%, rgba(59, 7, 100, 0.08) 65%, transparent 90%)',
              filter: 'blur(20px)',
            }}
          />

          {/* ── Vector Celestial Black Hole (SVG with exact thickness & concentric rings) ── */}
          <div className="relative w-full max-w-[1200px] h-[340px] sm:h-[400px] md:h-[460px] flex items-end justify-center pointer-events-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 1000 460"
              preserveAspectRatio="xMidYMax meet"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Blinding core white/violet multi-stage glow */}
                <filter id="bhCoreBloom" x="-30%" y="-40%" width="160%" height="190%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur1" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur3" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="45" result="blur4" />
                  <feMerge>
                    <feMergeNode in="blur4" />
                    <feMergeNode in="blur3" />
                    <feMergeNode in="blur2" />
                    <feMergeNode in="blur1" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Soft glow for outer purple lensing rings */}
                <filter id="bhOuterGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b1" />
                  <feGaussianBlur in="SourceGraphic" stdDeviation="30" result="b2" />
                  <feMerge>
                    <feMergeNode in="b2" />
                    <feMergeNode in="b1" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                {/* Horizontal horizon laser beam gradient */}
                <linearGradient id="bhHorizonBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
                  <stop offset="15%" stopColor="#a855f7" stopOpacity="0.3" />
                  <stop offset="35%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="48%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="52%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="65%" stopColor="#c084fc" stopOpacity="0.85" />
                  <stop offset="85%" stopColor="#a855f7" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>

                {/* Violet atmospheric horizon flare */}
                <linearGradient id="bhHorizonAura" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#581c87" stopOpacity="0" />
                  <stop offset="25%" stopColor="#7c3aed" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#a855f7" stopOpacity="0.75" />
                  <stop offset="75%" stopColor="#7c3aed" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#581c87" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* ── 1. Broad Horizontal Light Sweeps along the bottom horizon ── */}
              <line
                x1="-200"
                y1="458"
                x2="1200"
                y2="458"
                stroke="url(#bhHorizonAura)"
                strokeWidth="28"
                style={{ filter: 'blur(10px)' }}
              />
              <line
                x1="-200"
                y1="458"
                x2="1200"
                y2="458"
                stroke="url(#bhHorizonBeam)"
                strokeWidth="3.5"
                filter="url(#bhCoreBloom)"
              />

              {/* ── 2. Layer D: Outermost Atmospheric Neon Violet Glow ── */}
              <path
                d="M 180 460 A 320 280 0 0 1 820 460"
                stroke="#6d28d9"
                strokeWidth="45"
                strokeLinecap="round"
                opacity="0.45"
                style={{ filter: 'blur(22px)' }}
              />

              {/* ── 3. Layer C: Outer Concentric Relativistic Lensing Arch ── */}
              {/* Noticeable distinct secondary purple ring curving over the core */}
              <path
                d="M 240 460 A 260 230 0 0 1 760 460"
                stroke="#9333ea"
                strokeWidth="16"
                strokeLinecap="round"
                filter="url(#bhOuterGlow)"
                opacity="0.85"
              />

              {/* ── 4. Layer B: Electric Purple / Magenta Accretion Band ── */}
              <path
                d="M 290 460 A 210 185 0 0 1 710 460"
                stroke="#c084fc"
                strokeWidth="24"
                strokeLinecap="round"
                style={{ filter: 'blur(5px)', opacity: 0.95 }}
              />

              {/* ── 5. Layer A: THICK BLINDING WHITE ACCRETION ARCH RIM ── */}
              {/* Exactly matching Image 2's blazing, thick, brilliant white rim */}
              <path
                d="M 305 460 A 195 170 0 0 1 695 460"
                stroke="#ffffff"
                strokeWidth="14"
                strokeLinecap="round"
                filter="url(#bhCoreBloom)"
                style={{
                  filter:
                    'drop-shadow(0 0 12px #ffffff) drop-shadow(0 0 25px #e9d5ff) drop-shadow(0 0 55px #c084fc) drop-shadow(0 0 95px #9333ea)',
                }}
              />

              {/* ── 6. Pure Black Event Horizon Silhouette (The Dark Singularity Core) ── */}
              <path
                d="M 320 460 A 180 156 0 0 1 680 460 Z"
                fill="#040407"
              />
            </svg>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════
          STATE 2: SCROLL-INVERTED CONCAVE ECLIPSE ARC
          (Reveals ONLY when user scrolls down! Hidden at scroll = 0)
          ════════════════════════════════════════════════════════════ */}
      {state2Opacity > 0.005 && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-200"
          style={{ opacity: state2Opacity }}
        >
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="concaveBloomFilter" x="-20%" y="-30%" width="140%" height="180%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur1" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur2" />
                <feGaussianBlur in="SourceGraphic" stdDeviation="28" result="blur3" />
                <feMerge>
                  <feMergeNode in="blur3" />
                  <feMergeNode in="blur2" />
                  <feMergeNode in="blur1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <radialGradient id="concaveSpaceGradient" cx="50%" cy="100%" r="90%">
                <stop offset="0%" stopColor="#1a0833" stopOpacity="0.88" />
                <stop offset="48%" stopColor="#0d041c" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#050508" stopOpacity="0.98" />
              </radialGradient>

              <linearGradient id="concaveLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.85" />
                <stop offset="25%" stopColor="#c084fc" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="75%" stopColor="#c084fc" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.85" />
              </linearGradient>

              <linearGradient id="concaveAuraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#a855f7" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#6d28d9" stopOpacity="0.3" />
              </linearGradient>
            </defs>

            {/* Deep space void below concave arc */}
            <path d={concaveFillPath} fill="url(#concaveSpaceGradient)" />

            {/* Layer 1: Wide violet aura */}
            <path
              d={concaveArcPath}
              stroke="url(#concaveAuraGrad)"
              strokeWidth="36"
              strokeLinecap="round"
              style={{ filter: 'blur(24px)', opacity: 0.85 }}
            />

            {/* Layer 2: Medium electric purple accretion glow */}
            <path
              d={concaveArcPath}
              stroke="#a855f7"
              strokeWidth="14"
              strokeLinecap="round"
              style={{ filter: 'blur(7px)', opacity: 0.95 }}
            />

            {/* Layer 3: Blinding white core rim */}
            <path
              d={concaveArcPath}
              stroke="url(#concaveLineGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#concaveBloomFilter)"
              style={{
                filter:
                  'drop-shadow(0 0 10px #ffffff) drop-shadow(0 0 24px #a855f7) drop-shadow(0 0 60px #7c3aed)',
              }}
            />
          </svg>

          {/* Perspective grid floor underneath concave arc */}
          <div
            className="absolute bottom-0 inset-x-0 h-[44vh] perspective-grid pointer-events-none transition-opacity duration-300"
            style={{
              opacity: gridOpacity,
              transform: `perspective(600px) rotateX(${68 - p * 8}deg)`,
            }}
          />
        </div>
      )}
    </div>
  );
}

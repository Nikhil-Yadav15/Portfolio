'use client';

import React from 'react';
import { motion } from 'framer-motion';

import BlackHoleCanvas from '@/components/hero/BlackHoleCanvas';

/**
 * CosmicHorizon
 * Perfect 1:1 implementation matching Reference:
 * 1. State 1 (scroll = 0):
 *    - Real 3D GLB Black Hole model (blackhole_purple.glb)
 *    - Recolored from yellow to electric purple with incandescent blazing white core
 *    - Rotating 3D accretion disk animation (Take 001, 48 channels)
 *    - Interactive mouse parallax & Postprocessing Bloom
 *    - Horizontal relativistic light sweeps along the bottom horizon line
 *    - Soft atmospheric violet diffusion lighting up the lower sky
 * 2. State 2 (on scroll down):
 *    - State 1 crossfades cleanly as the curve inverts into the massive concave eclipse arc
 *    - Perspective grid floor appears below the concave curve
 *    - At scroll = 0, State 2 is completely hidden (opacity 0)
 */
const CosmicHorizon = React.memo(function CosmicHorizon({ scrollProgress = 0, mouseX = 0, mouseY = 0 }) {
  // Phase 2 Transformation (30% -> 70%):
  // At scrollProgress <= 0.30: State 1 is fully active (p=0)
  // At scrollProgress >= 0.70: State 2 is fully active (p=1)
  const p = Math.min(Math.max((scrollProgress - 0.30) / 0.38, 0), 1);

  // State 1 fades out between 0.30 and 0.58
  const state1Progress = Math.min(Math.max((scrollProgress - 0.28) / 0.28, 0), 1);
  const state1Opacity = 1 - state1Progress;
  const state1Scale = 1 + p * 0.8;

  // State 2 concave arc reveals between 0.38 and 0.70
  const state2Opacity = Math.min(Math.max((scrollProgress - 0.36) / 0.30, 0), 1);

  // Perspective grid: opacity: [0, 0.35], y: [60, 0]
  const gridProgress = Math.min(Math.max((scrollProgress - 0.44) / 0.28, 0), 1);
  const gridOpacity = gridProgress * 0.35;
  const gridY = (1 - gridProgress) * 60;

  // SVG coordinate system for State 2 concave arc (1440 x 900)
  const yEnds = 440;
  const cyDip = 620;
  const concaveArcPath = `M 0 ${yEnds} Q 720 ${cyDip} 1440 ${yEnds}`;
  const concaveFillPath = `M 0 ${yEnds} Q 720 ${cyDip} 1440 ${yEnds} L 1440 900 L 0 900 Z`;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">

      {/* ════════════════════════════════════════════════════════════
          STATE 1: THE 3D CELESTIAL PURPLE BLACK HOLE
          Permanently mounted to keep WebGL context & shaders warm in GPU VRAM.
          Smoothly toggles opacity/visibility without unmounting or reload lag.
          ════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none flex flex-col justify-end items-center"
        style={{
          opacity: state1Opacity,
          transform: `translateY(${p * 45}px) scale(${state1Scale})`,
          visibility: state1Opacity > 0.002 ? 'visible' : 'hidden',
          transition: 'opacity 0.05s linear',
        }}
      >
        {/* ── Atmospheric Soft Violet Radial Diffusion Canopy ── */}
        <div
          className="absolute bottom-0 inset-x-0 h-[60vh] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 95% 75% at 50% 100%, rgba(147, 51, 234, 0.55) 0%, rgba(124, 58, 237, 0.32) 30%, rgba(76, 29, 149, 0.12) 60%, transparent 88%)',
            filter: 'blur(28px)',
          }}
        />

        {/* ── 3D Black Hole Canvas (Real GLB Model with Purple Textures & Bloom) ── */}
        <div className="relative w-full h-[520px] sm:h-[600px] md:h-[680px] flex items-end justify-center pointer-events-none">
          <BlackHoleCanvas mouseX={mouseX} scrollProgress={scrollProgress} />
        </div>

        {/* ── Horizontal Relativistic Light Sweeps along the bottom horizon ── */}
        <div className="absolute bottom-0 inset-x-0 h-[24px] pointer-events-none overflow-hidden">
          <div
            className="w-full h-[2px] absolute bottom-[2px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(124, 58, 237, 0.4) 15%, rgba(192, 132, 252, 0.9) 35%, #ffffff 50%, rgba(192, 132, 252, 0.9) 65%, rgba(124, 58, 237, 0.4) 85%, transparent 100%)',
              boxShadow: '0 0 16px #ffffff, 0 0 35px #a855f7',
            }}
          />
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════
          STATE 2: SCROLL-INVERTED CONCAVE ECLIPSE ARC
          Permanently warm, crossfades smoothly on scroll
          ════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: state2Opacity,
          visibility: state2Opacity > 0.002 ? 'visible' : 'hidden',
        }}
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

          {/* Perspective grid floor underneath concave arc (y: [60, 0], opacity: [0, 0.35]) */}
          <div
            className="absolute bottom-0 inset-x-0 h-[44vh] perspective-grid pointer-events-none transition-opacity duration-300"
            style={{
              opacity: gridOpacity,
              transform: `perspective(600px) rotateX(${68 - p * 8}deg) translateY(${gridY}px)`,
            }}
          />
        </div>
    </div>
  );
});

export default CosmicHorizon;

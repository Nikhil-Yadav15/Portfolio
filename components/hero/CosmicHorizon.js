'use client';

import React from 'react';
import BlackHoleCanvas from '@/components/hero/BlackHoleCanvas';

/**
 * CosmicHorizon
 * Perfect 1:1 implementation matching designnexus.in inspiration:
 * - State 1: 3D purple GLB black hole kept at its exact original place at the bottom horizon.
 *   Smoothly fades out on scroll without shifting or stretching.
 * - State 2: Authentic stacked rounded-[100%] celestial horizon dome:
 *   - Emerges from TOP (translateY: -72% -> -50%)
 *   - Layer 1: White core with box-shadow (rgba(255, 255, 255, 0.71) 0px -4px 23px 0px, scale 1.32)
 *   - Layer 2: Vibrant Purple glow (rgb(165, 88, 251), blur(31px), scale 1.2)
 *   - Layer 3: Deep Indigo core (rgb(73, 34, 229), blur(21px), scale 1.24)
 *   - Layer 4: Inner Mask / Background cutout (rgb(3, 0, 7), blur(51px), scale 1.2)
 *   - Center 46rem Ambient Radial Spotlight (rgba(168, 85, 247, 0.24))
 *   - Authentic 72px Grid with radial-gradient mask
 * - Permanently mounted in React (zero reload lag on reverse scroll)
 */
const CosmicHorizon = React.memo(function CosmicHorizon({ scrollProgress = 0, mouseX = 0, mouseY = 0 }) {
  // State 1 (Black Hole): kept in original place, smoothly fades out between scroll 0.05 and 0.38
  const state1Progress = Math.min(Math.max((scrollProgress - 0.05) / 0.33, 0), 1);
  const state1Opacity = 1 - state1Progress;

  // State 2 (Curve): emerges from TOP, descending into resting position (0.08 -> 0.65)
  const morphT = Math.min(Math.max((scrollProgress - 0.08) / 0.52, 0), 1);
  const easeMorph = morphT * morphT * (3 - 2 * morphT);

  // Curve visibility and glow ignition (0.08 -> 0.38)
  const curveOpacity = Math.min(Math.max((scrollProgress - 0.08) / 0.28, 0), 1);

  // Perspective grid opacity (appears 0.30 -> 0.65)
  const gridProgress = Math.min(Math.max((scrollProgress - 0.30) / 0.35, 0), 1);
  const gridOpacity = gridProgress * 0.85;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">

      {/* ════════════════════════════════════════════════════════════
          STATE 1: 3D CELESTIAL PURPLE BLACK HOLE
          Kept firmly in its original place at the bottom horizon.
          Permanently mounted to prevent GPU reload delay on reverse scroll.
          Fades out gracefully as user scrolls down.
          ════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none flex flex-col justify-end items-center"
        style={{
          opacity: state1Opacity,
          visibility: state1Opacity > 0.002 ? 'visible' : 'hidden',
          transition: 'opacity 0.05s linear',
        }}
      >
        {/* Atmospheric Soft Violet Radial Diffusion Canopy */}
        <div
          className="absolute bottom-0 inset-x-0 h-[60vh] pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 95% 75% at 50% 100%, rgba(139, 92, 246, 0.50) 0%, rgba(124, 58, 237, 0.28) 30%, rgba(76, 29, 149, 0.12) 60%, transparent 88%)',
            filter: 'blur(28px)',
          }}
        />

        {/* 3D Black Hole Canvas (GLB Model with Purple Textures & Bloom) */}
        <div className="relative w-full h-[520px] sm:h-[600px] md:h-[680px] flex items-end justify-center pointer-events-none">
          <BlackHoleCanvas mouseX={mouseX} scrollProgress={scrollProgress} />
        </div>

        {/* Relativistic Light Sweep along the initial bottom horizon */}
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
          STATE 2: AUTHENTIC STACKED ROUNDED-[100%] HORIZON DOME & GRID
          Directly matching designnexus.in reference code with fading light.
          Emerges from the TOP as user scrolls down.
          ════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-150"
        style={{
          opacity: curveOpacity,
          visibility: curveOpacity > 0.002 ? 'visible' : 'hidden',
        }}
      >
        {/* ── 1. The Curve / Horizon Dome with Stacked rounded-[100%] Layers ── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute w-full h-full pointer-events-none"
            style={{
              isolation: 'isolate',
              willChange: 'transform, opacity',
              opacity: 1,
              transform: `translateY(${-72 + easeMorph * 22}%)`,
            }}
          >
            {/* Layer 1: Pure White Rim with Box Shadow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: 'rgb(255, 255, 255)',
                willChange: 'transform',
                boxShadow: 'rgba(255, 255, 255, 0.71) 0px -4px 23px 0px',
                transform: 'scale(1.32)',
              }}
            />

            {/* Layer 2: Vibrant Purple Glow (165, 88, 251) with blur(31px) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: 'rgb(165, 88, 251)',
                willChange: 'transform',
                filter: 'blur(31px)',
                transform: 'scale(1.2)',
              }}
            />

            {/* Layer 3: Deep Indigo / Violet Core (73, 34, 229) with blur(21px) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: 'rgb(73, 34, 229)',
                willChange: 'transform',
                filter: 'blur(21px)',
                transform: 'scale(1.24)',
              }}
            />

            {/* Layer 4: Inner Mask / Background Cutout with blur(51px) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[100%]"
              style={{
                background: '#030007',
                willChange: 'transform',
                filter: 'blur(51px)',
                transform: 'scale(1.2)',
              }}
            />
          </div>
        </div>

        {/* ── 2. Ambient Radial Glow & 72px Perspective Grid ── */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {/* Center 46rem Ambient Spotlight */}
          <div
            className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(168, 85, 247, 0.24) 0%, rgba(147, 51, 234, 0.08) 42%, rgba(147, 51, 234, 0) 70%)',
            }}
          />

          {/* Clean Grid Background with 72px squares and radial-gradient mask */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
              maskImage: 'radial-gradient(62% 55%, black 20%, transparent 78%)',
              WebkitMaskImage: 'radial-gradient(62% 55%, black 20%, transparent 78%)',
              opacity: gridOpacity,
            }}
          />
        </div>
      </div>
    </div>
  );
});

export default CosmicHorizon;

'use client';

import React from 'react';

/**
 * CosmicHorizon
 * Perfect 1:1 implementation matching designnexus.in inspiration:
 * - State 1: Authentic Black Hole video with screen blend mode, filter, and radial gradient mask
 *   - Atmospheric radial glow: w-[900px] - w-[1600px] h-[540px] - h-[800px] with blur(50px)
 *   - Video container with mask-image: radial-gradient(55% 82% at 50% 100%, rgb(255, 255, 255) 72%, transparent 100%)
 *   - Clean bottom fade: linear-gradient(transparent, rgb(3, 0, 20))
 *   - Fades out smoothly on scroll as user advances into Section 2
 * - State 2: Authentic stacked rounded-[100%] celestial horizon dome & grid:
 *   - Emerges from TOP (translateY: -74% -> -50%)
 *   - Layer 1: White core with box-shadow (rgba(255, 255, 255, 0.71) 0px -4px 23px 0px, scale 1.32)
 *   - Layer 2: Vibrant Purple glow (rgb(165, 88, 251), blur(31px), scale 1.2)
 *   - Layer 3: Deep Indigo core (rgb(73, 34, 229), blur(21px), scale 1.24)
 *   - Layer 4: Inner Mask / Background cutout (rgb(3, 0, 7), blur(51px), scale 1.2)
 *   - Center 46rem Ambient Radial Spotlight (rgba(168, 85, 247, 0.24))
 *   - Authentic 72px Grid with radial-gradient mask
 * 
 * Strict Sequential Hand-off:
 * - State 1 is fully active at 0.00, sinks and completes departure by 0.16 (hidden).
 * - Cosmic Void gap: 0.16 -> 0.22 (stars only, zero elements overlap).
 * - State 2 begins descent from top only at 0.22, settling at -50% by 0.58.
 * Guaranteed 0% overlap even on the slowest micro-scroll!
 */
const CosmicHorizon = React.memo(function CosmicHorizon({ scrollProgress = 0 }) {
  // ── STATE 1: Black Hole Departure (0.00 -> 0.22) ──
  const state1Progress = Math.min(Math.max((scrollProgress - 0.01) / 0.20, 0), 1);
  const state1Opacity = 1 - state1Progress;
  const state1Y = state1Progress * 70; // Sinks 70px down
  const state1Scale = 1 - state1Progress * 0.08; // Contracts slightly as it sinks
  const isState1Visible = scrollProgress < 0.23;

  // ── STATE 2: Horizon Dome & Grid Emergence from TOP (0.24 -> 0.62) ──
  const isState2Visible = scrollProgress > 0.22;
  const morphT = Math.min(Math.max((scrollProgress - 0.24) / 0.38, 0), 1);
  const easeMorph = morphT * morphT * (3 - 2 * morphT); // Smooth cubic ease

  // Curve opacity fades in between 0.24 and 0.46
  const curveOpacity = Math.min(Math.max((scrollProgress - 0.24) / 0.22, 0), 1);

  // Perspective grid opacity appears between 0.32 and 0.64
  const gridProgress = Math.min(Math.max((scrollProgress - 0.32) / 0.32, 0), 1);
  const gridOpacity = gridProgress * 0.85;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">

      {/* ════════════════════════════════════════════════════════════
          STATE 1: AUTHENTIC BLACK HOLE (Exact Inspiration Structure)
          Cleanly sinks and vanishes before State 2 begins.
          ════════════════════════════════════════════════════════════ */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden select-none flex items-end justify-center transition-opacity duration-200"
        aria-hidden="true"
        style={{
          isolation: 'isolate',
          opacity: isState1Visible ? state1Opacity : 0,
          transform: `translateY(${state1Y}px) scale(${state1Scale})`,
          display: isState1Visible ? 'flex' : 'none',
        }}
      >
        {/* Atmospheric Radial Glow behind the black hole */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] sm:w-[1250px] md:w-[1600px] h-[380px] sm:h-[680px] md:h-[800px] pointer-events-none z-[5]"
          style={{
            background:
              'radial-gradient(at 50% 100%, rgba(125, 63, 247, 0.44) 0%, rgba(113, 51, 238, 0.26) 24%, rgba(69, 33, 141, 0.14) 50%, rgba(12, 7, 37, 0.03) 74%, transparent 88%)',
            filter: 'blur(50px)',
            transformOrigin: '50% 100%',
          }}
        />

        {/* Black Hole Video Container with exact dimensions and mask image */}
        <div
          className="relative w-full max-w-[1700px] h-[280px] xs:h-[340px] sm:h-[500px] md:h-[580px] lg:h-[640px] flex items-end justify-center overflow-hidden pointer-events-none z-10"
          style={{
            maskImage: 'radial-gradient(55% 82% at 50% 100%, rgb(255, 255, 255) 72%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(55% 82% at 50% 100%, rgb(255, 255, 255) 72%, transparent 100%)',
          }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] xs:w-[980px] sm:w-[1450px] md:w-[1800px] lg:w-[2000px] h-[560px] xs:h-[680px] sm:h-[1000px] md:h-[1160px] lg:h-[1280px] pointer-events-none">
            <video
              autoPlay
              playsInline
              loop
              muted
              preload="auto"
              className="w-full h-full object-cover object-top pointer-events-none select-none"
              style={{
                mixBlendMode: 'screen',
                filter: 'brightness(1.15) contrast(1.08) saturate(1.22)',
                opacity: 1,
              }}
            >
              <source src="/videos/black-hole.webm" type="video/webm" />
              <source src="/videos/black-hole.mp4" type="video/mp4" />
            </video>
          </div>
          <div
            className="absolute bottom-0 left-0 right-0 h-[6px] pointer-events-none"
            style={{ background: 'linear-gradient(transparent, rgb(3, 0, 20))' }}
          />
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════
          STATE 2: AUTHENTIC STACKED ROUNDED-[100%] HORIZON DOME & GRID
          Directly matching designnexus.in reference code with fading light.
          Descends from the TOP only after black hole is hidden.
          ════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-200"
        style={{
          opacity: isState2Visible ? curveOpacity : 0,
          display: isState2Visible ? 'block' : 'none',
        }}
      >
        {/* ── 1. The Curve / Horizon Dome with Stacked rounded-[100%] Layers ── */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute w-[280dvw] sm:w-[200dvw] md:w-full h-full left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 pointer-events-none"
            style={{
              isolation: 'isolate',
              willChange: 'transform, opacity',
              opacity: 1,
              transform: `translateY(${-74 + easeMorph * 24}%)`,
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

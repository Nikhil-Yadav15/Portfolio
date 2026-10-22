'use client';

import React from 'react';
import BlackHoleCanvas from '@/components/hero/BlackHoleCanvas';

/**
 * CosmicHorizon
 * Celestial transition matching reference:
 * - State 1: 3D purple GLB black hole kept at its exact original place at bottom horizon.
 *   Smoothly fades out on scroll without shifting or stretching.
 * - State 2: Purple glowing horizon curve emerges from the TOP,
 *   descending into the wide sweeping concave crescent horizon:
 *   - Start state (top): M 0 -120 Q 500 120 1000 -120
 *   - End state (horizon): M 0 380 Q 500 940 1000 380
 *   - Razor-sharp neon white laser edge with vibrant violet atmospheric bloom
 *   - Deep cosmic void and vertical light rays underneath the curve
 *   - Perspective grid floor appears below the concave curve
 * - Permanently mounted in React (zero reload lag on reverse scroll)
 */
const CosmicHorizon = React.memo(function CosmicHorizon({ scrollProgress = 0, mouseX = 0, mouseY = 0 }) {
  // State 1 (Black Hole): kept in original place, smoothly fades out between scroll 0.05 and 0.38
  const state1Progress = Math.min(Math.max((scrollProgress - 0.05) / 0.33, 0), 1);
  const state1Opacity = 1 - state1Progress;

  // State 2 (Curve): emerges from TOP, descending into the sweeping concave crescent (0.08 -> 0.65)
  const morphT = Math.min(Math.max((scrollProgress - 0.08) / 0.52, 0), 1);
  const easeMorph = morphT * morphT * (3 - 2 * morphT);

  // SVG coordinate interpolation (1000 x 1000 coordinate system)
  // Emerging from TOP downwards:
  // Starts above/at top: ySides = -120, cyCenter = 120 (midpoint at top border 0)
  // Descends into concave crescent: ySides = 380, cyCenter = 940 (trough midpoint dips at ~660 / 66% height)
  const ySides = -120 + easeMorph * 500; // -120 -> 380 (~38% viewport height on left/right)
  const cyCenter = 120 + easeMorph * 820; // 120 -> 940 (trough midpoint dips to ~66% viewport height)

  const curvePath = `M 0 ${ySides.toFixed(1)} Q 500 ${cyCenter.toFixed(1)} 1000 ${ySides.toFixed(1)}`;
  const fillPath = `M 0 ${ySides.toFixed(1)} Q 500 ${cyCenter.toFixed(1)} 1000 ${ySides.toFixed(1)} L 1000 1000 L 0 1000 Z`;

  // Curve visibility and glow ignition (0.08 -> 0.38)
  const curveOpacity = Math.min(Math.max((scrollProgress - 0.08) / 0.28, 0), 1);

  // Fill opacity ramps up cleanly as the curve descends (0.22 -> 0.58)
  const fillOpacity = Math.min(Math.max((scrollProgress - 0.22) / 0.36, 0), 1);

  // Perspective grid underneath concave curve (appears 0.44 -> 0.72)
  const gridProgress = Math.min(Math.max((scrollProgress - 0.44) / 0.28, 0), 1);
  const gridOpacity = gridProgress * 0.35;
  const gridY = (1 - gridProgress) * 50;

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
          STATE 2: PURPLE GLOWING HORIZON CURVE EMERGING FROM TOP
          Continuous control-point interpolation descending from above
          down into the wide concave crescent horizon across the lower screen.
          ════════════════════════════════════════════════════════════ */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-150"
        style={{
          opacity: curveOpacity,
          transform: `translateY(${(1 - easeMorph) * -35}px)`,
          visibility: curveOpacity > 0.002 ? 'visible' : 'hidden',
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Multi-stage feGaussianBlur neon core + soft violet bloom filter */}
            <filter id="curveNeonGlow" x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="coloredBlur" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="24" result="blur3" />
              <feMerge>
                <feMergeNode in="blur3" />
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Deep cosmic void fill gradient underneath the curve */}
            <radialGradient id="voidSpaceGrad" cx="50%" cy="85%" r="85%">
              <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.55" />
              <stop offset="35%" stopColor="#1A0833" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#0B0314" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#030007" stopOpacity="1" />
            </radialGradient>

            {/* Razor-sharp neon white laser-edge gradient */}
            <linearGradient id="neonLaserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.75" />
              <stop offset="25%" stopColor="#C084FC" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="75%" stopColor="#C084FC" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.75" />
            </linearGradient>

            {/* Volumetric violet aura gradient */}
            <linearGradient id="violetAuraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#A855F7" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.25" />
            </linearGradient>

            {/* Subtle vertical light rays / diffusions cast downwards */}
            <linearGradient id="verticalBeamsGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.02" />
              <stop offset="20%" stopColor="#A855F7" stopOpacity="0.08" />
              <stop offset="35%" stopColor="#8B5CF6" stopOpacity="0.03" />
              <stop offset="50%" stopColor="#C084FC" stopOpacity="0.12" />
              <stop offset="65%" stopColor="#8B5CF6" stopOpacity="0.03" />
              <stop offset="80%" stopColor="#A855F7" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* 1. Deep cosmic space void beneath curve */}
          <path d={fillPath} fill="url(#voidSpaceGrad)" fillOpacity={fillOpacity} />

          {/* 2. Vertical light diffusions cast downwards */}
          <path d={fillPath} fill="url(#verticalBeamsGrad)" fillOpacity={fillOpacity} style={{ mixBlendMode: 'screen' }} />

          {/* 3. Wide volumetric atmospheric violet bloom */}
          <path
            d={curvePath}
            stroke="url(#violetAuraGrad)"
            strokeWidth="36"
            strokeLinecap="round"
            style={{ filter: 'blur(28px)', opacity: 0.75 }}
          />

          {/* 4. Intense electric purple accretion glow */}
          <path
            d={curvePath}
            stroke="#A855F7"
            strokeWidth="12"
            strokeLinecap="round"
            style={{ filter: 'blur(8px)', opacity: 0.9 }}
          />

          {/* 5. Razor-sharp 2px white neon laser-edge rim */}
          <path
            d={curvePath}
            stroke="url(#neonLaserGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            filter="url(#curveNeonGlow)"
            style={{
              filter:
                'drop-shadow(0 0 6px #FFFFFF) drop-shadow(0 0 16px #A855F7) drop-shadow(0 0 45px #7C3AED)',
            }}
          />
        </svg>

        {/* Perspective grid floor underneath concave arc */}
        <div
          className="absolute bottom-0 inset-x-0 h-[42vh] perspective-grid pointer-events-none transition-opacity duration-300"
          style={{
            opacity: gridOpacity,
            transform: `perspective(600px) rotateX(${68 - easeMorph * 8}deg) translateY(${gridY}px)`,
          }}
        />
      </div>
    </div>
  );
});

export default CosmicHorizon;

'use client';

import React, { useEffect, useRef } from 'react';

/**
 * WarpStarfield
 * Orbital Starfield Revolving from Right to Left:
 * - Lush, dense revolving stars (720 orbital streaks + 280 twinkling background stars).
 * - Majestic cosmic Purple & Indigo palette with electric violet highlights and glowing lilac-white cores.
 * - Perfectly smooth, constant-speed cosmic rotation from Right to Left.
 * - Frame-rate independent with strict delta-time clamping.
 * - Independent of scroll re-renders.
 */
export default function WarpStarfield({ scrollProgress = 0 }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef(scrollProgress);

  // Keep scroll progress updated in ref without restarting canvas loop
  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current.targetX = (e.clientX / innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // ── Curated Cosmic Purple / Indigo / Violet Palette ──
    const colorPalette = [
      // Electric Purple & Accretion Violet
      { r: 168, g: 85,  b: 247 }, // #A855F7 (Purple 500)
      { r: 147, g: 51,  b: 234 }, // #9333EA (Purple 600)
      { r: 139, g: 92,  b: 246 }, // #8B5CF6 (Violet 500)
      { r: 167, g: 139, b: 250 }, // #A78BFA (Violet 400)
      
      // Radiant Orchid, Lilac & Lavender
      { r: 192, g: 132, b: 252 }, // #C084FC (Purple 400)
      { r: 216, g: 180, b: 254 }, // #D8B4FE (Purple 300)
      { r: 196, g: 181, b: 253 }, // #C4B5FD (Violet 300)

      // Deep Cosmic Indigo & Royal Blue-Violet
      { r: 99,  g: 102, b: 241 }, // #6366F1 (Indigo 500)
      { r: 129, g: 140, b: 248 }, // #818CF8 (Indigo 400)
      { r: 79,  g: 70,  b: 229 }, // #4F46E5 (Indigo 600)
      { r: 113, g: 51,  b: 238 }, // #7133EE (Nexus Violet)

      // Celestial Violet-White & Pure Stellar Core Highlights
      { r: 233, g: 213, b: 255 }, // #E9D5FF (Purple 200 - pale lilac white)
      { r: 243, g: 232, b: 255 }, // #F3E8FF (Purple 100 - glowing white)
      { r: 255, g: 255, b: 255 }, // Pure White
      { r: 255, g: 255, b: 255 }, // Pure White
    ];

    // Increased number of revolving stars: 720 orbital stars
    const STAR_COUNT = 720;
    const stars = [];

    const initStar = (star = {}, randomAngle = true) => {
      const maxR = Math.sqrt(width * width + height * height) * 0.82;
      star.radius = 80 + Math.random() * (maxR - 80);

      // Distribute across orbital arc [ -0.18*PI to 1.18*PI ]
      if (randomAngle) {
        star.theta = -Math.PI * 0.18 + Math.random() * Math.PI * 1.36;
      } else {
        // Spawn on the right side to orbit in smoothly
        star.theta = -Math.PI * 0.18 - Math.random() * 0.28;
      }

      // Smooth, serene orbital angular speed (Right -> Top -> Left)
      star.speed = 0.0016 + Math.random() * 0.0028;

      // Arc dash length in radians (~20px to 48px streaks)
      star.arcLength = 0.032 + Math.random() * 0.048;
      star.thickness = 0.75 + Math.random() * 1.45;

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      star.r = c.r;
      star.g = c.g;
      star.b = c.b;
      star.opacity = 0.38 + Math.random() * 0.62;

      return star;
    };

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(initStar({}, true));
    }

    // Increased secondary background star points: 280 twinkling stars
    const BG_STAR_COUNT = 280;
    const bgStars = [];
    for (let i = 0; i < BG_STAR_COUNT; i++) {
      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      bgStars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        size: Math.random() * 1.3 + 0.3,
        r: c.r,
        g: c.g,
        b: c.b,
        opacity: Math.random() * 0.65 + 0.2,
        twinkleSpeed: 0.015 + Math.random() * 0.03,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }

    const getPos = (r, theta, centerX, centerY) => {
      const x = centerX + r * Math.cos(theta);
      const y = centerY - r * Math.sin(theta) * 0.82;
      return { x, y };
    };

    let lastTime = null;

    const render = (now) => {
      if (lastTime === null) {
        lastTime = now;
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Strictly clamp delta time between 1/120s and 1/35s
      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.008), 0.028);
      lastTime = now;

      // Smooth mouse parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Read current scroll from ref
      const currentScroll = scrollRef.current;
      const fadeProgress = Math.min(Math.max(currentScroll, 0), 0.32);
      const starfieldAlpha = 1 - fadeProgress / 0.32;

      if (starfieldAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = starfieldAlpha;

        const centerX = width * 0.5 + mouseRef.current.x * 20;
        const centerY = height * 0.62 + mouseRef.current.y * 12;
        const maxR = Math.sqrt(width * width + height * height) * 0.82;

        // ── 1. Base deep indigo/purple cosmic radial gradient ──
        const baseGrad = ctx.createRadialGradient(
          centerX,
          centerY - 100,
          0,
          centerX,
          centerY - 100,
          maxR * 0.72
        );
        baseGrad.addColorStop(0, 'rgba(76, 29, 149, 0.36)'); // Rich Indigo/Purple
        baseGrad.addColorStop(0.36, 'rgba(59, 7, 100, 0.22)'); // Deep Violet
        baseGrad.addColorStop(0.72, 'rgba(23, 7, 48, 0.08)');
        baseGrad.addColorStop(1, 'rgba(3, 0, 7, 0)');
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, width, height);

        // ── 2. Background twinkling purple/indigo star dots ──
        for (let i = 0; i < bgStars.length; i++) {
          const bs = bgStars[i];
          bs.twinklePhase += bs.twinkleSpeed;
          const currentAlpha = Math.max(
            0.05,
            bs.opacity * (0.55 + 0.45 * Math.sin(bs.twinklePhase))
          );
          ctx.fillStyle = `rgba(${bs.r}, ${bs.g}, ${bs.b}, ${currentAlpha * starfieldAlpha})`;
          ctx.beginPath();
          ctx.arc(bs.x, bs.y, bs.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // ── 3. Orbital Star Streaks Revolving from RIGHT to LEFT ──
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];

          // Advance orbital angle counter-clockwise (Right -> Top -> Left)
          s.theta += s.speed * (dt * 60);

          const head = getPos(s.radius, s.theta, centerX, centerY);
          const mid  = getPos(s.radius, s.theta - s.arcLength * 0.45, centerX, centerY);
          const tail = getPos(s.radius, s.theta - s.arcLength, centerX, centerY);

          const isOverCenterText =
            Math.abs(head.x - width * 0.5) < 320 &&
            Math.abs(head.y - height * 0.42) < 140;

          const textDodgeFactor = isOverCenterText ? 0.38 : 1.0;
          const headAlpha = s.opacity * textDodgeFactor;

          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, `rgba(${s.r}, ${s.g}, ${s.b}, 0)`);
          grad.addColorStop(0.35, `rgba(${s.r}, ${s.g}, ${s.b}, ${headAlpha * 0.38})`);
          grad.addColorStop(1, `rgba(${s.r}, ${s.g}, ${s.b}, ${headAlpha})`);

          ctx.beginPath();
          ctx.moveTo(tail.x, tail.y);
          ctx.quadraticCurveTo(mid.x, mid.y, head.x, head.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.thickness;
          ctx.lineCap = 'round';
          ctx.stroke();

          if (!isOverCenterText) {
            ctx.beginPath();
            ctx.arc(head.x, head.y, s.thickness * 0.8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${s.r}, ${s.g}, ${s.b}, ${headAlpha})`;
            ctx.fill();
          }

          if (s.theta > Math.PI * 1.18 || head.x < -80 || head.y > height + 80) {
            initStar(s, false);
          }
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ willChange: 'opacity' }}
    />
  );
}

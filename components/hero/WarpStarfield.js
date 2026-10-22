'use client';

import React, { useEffect, useRef } from 'react';

/**
 * WarpStarfield
 * Orbital Starfield Rotating from Right to Left:
 * - Perfectly smooth, constant-speed cosmic rotation from Right to Left.
 * - Frame-rate independent with strict delta-time clamping to prevent any initial speed surges.
 * - Independent of scroll re-renders (using ref for scrollProgress).
 * - Matches the reference website and user instruction exactly.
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

    // Exact color palette matching reference Image 2
    const colorPalette = [
      // Faint cyan / mint greens
      { r: 167, g: 243, b: 208 },
      { r: 204, g: 251, b: 241 },
      { r: 186, g: 230, b: 253 },
      { r: 153, g: 246, b: 228 },
      // Pale warm yellows & ambers
      { r: 254, g: 240, b: 138 },
      { r: 253, g: 230, b: 138 },
      { r: 255, g: 249, b: 210 },
      // Pure & off-whites
      { r: 255, g: 255, b: 255 },
      { r: 255, g: 255, b: 255 },
      { r: 245, g: 247, b: 250 },
    ];

    const STAR_COUNT = 360;
    const stars = [];

    const initStar = (star = {}, randomAngle = true) => {
      const maxR = Math.sqrt(width * width + height * height) * 0.75;
      star.radius = 120 + Math.random() * (maxR - 120);

      // Distribute across orbital arc [ -0.15*PI to 1.15*PI ]
      if (randomAngle) {
        star.theta = -Math.PI * 0.15 + Math.random() * Math.PI * 1.3;
      } else {
        // Spawn on the right side to orbit in smoothly
        star.theta = -Math.PI * 0.15 - Math.random() * 0.25;
      }

      // Smooth, serene orbital angular speed (Right -> Top -> Left)
      star.speed = 0.0018 + Math.random() * 0.0028;

      // Arc dash length in radians (~18px to 42px streaks)
      star.arcLength = 0.035 + Math.random() * 0.045;
      star.thickness = 0.8 + Math.random() * 1.4;

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      star.r = c.r;
      star.g = c.g;
      star.b = c.b;
      star.opacity = 0.35 + Math.random() * 0.65;

      return star;
    };

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(initStar({}, true));
    }

    // Secondary subtle background star points
    const BG_STAR_COUNT = 130;
    const bgStars = [];
    for (let i = 0; i < BG_STAR_COUNT; i++) {
      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      bgStars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.72,
        size: Math.random() * 1.2 + 0.3,
        r: c.r,
        g: c.g,
        b: c.b,
        opacity: Math.random() * 0.6 + 0.15,
        twinkleSpeed: 0.015 + Math.random() * 0.025,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }

    const getPos = (r, theta, centerX, centerY) => {
      const x = centerX + r * Math.cos(theta);
      const y = centerY - r * Math.sin(theta) * 0.82;
      return { x, y };
    };

    // Fix for initial speed burst:
    // Initialize lastTime as null so the first frame doesn't calculate a huge delta time
    let lastTime = null;

    const render = (now) => {
      if (lastTime === null) {
        lastTime = now;
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Strictly clamp delta time between 1/120s and 1/35s (avg ~0.016s)
      // This prevents any speed spikes during initial page load, font loading, or tab switching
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
        const maxR = Math.sqrt(width * width + height * height) * 0.75;

        // ── 1. Base deep indigo/purple radial gradient ──
        const baseGrad = ctx.createRadialGradient(
          centerX,
          centerY - 100,
          0,
          centerX,
          centerY - 100,
          maxR * 0.7
        );
        baseGrad.addColorStop(0, 'rgba(42, 14, 76, 0.42)');
        baseGrad.addColorStop(0.38, 'rgba(22, 8, 44, 0.24)');
        baseGrad.addColorStop(0.75, 'rgba(8, 3, 18, 0.08)');
        baseGrad.addColorStop(1, 'rgba(3, 3, 6, 0)');
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, width, height);

        // ── 2. Background twinkling star dots ──
        for (let i = 0; i < bgStars.length; i++) {
          const bs = bgStars[i];
          bs.twinklePhase += bs.twinkleSpeed;
          const currentAlpha = Math.max(
            0.05,
            bs.opacity * (0.6 + 0.4 * Math.sin(bs.twinklePhase))
          );
          ctx.fillStyle = `rgba(${bs.r}, ${bs.g}, ${bs.b}, ${currentAlpha * starfieldAlpha})`;
          ctx.beginPath();
          ctx.arc(bs.x, bs.y, bs.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // ── 3. Orbital Star Streaks Sweeping from RIGHT to LEFT ──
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

          const textDodgeFactor = isOverCenterText ? 0.35 : 1.0;
          const headAlpha = s.opacity * textDodgeFactor;

          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, `rgba(${s.r}, ${s.g}, ${s.b}, 0)`);
          grad.addColorStop(0.4, `rgba(${s.r}, ${s.g}, ${s.b}, ${headAlpha * 0.35})`);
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
            ctx.arc(head.x, head.y, s.thickness * 0.75, 0, Math.PI * 2);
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
  }, []); // Run only once on mount to prevent effect restarts

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ willChange: 'opacity' }}
    />
  );
}

'use client';

import React, { useEffect, useRef } from 'react';

/**
 * WarpStarfield
 * Orbital Starfield Rotating from Right to Left:
 * - The stars orbit across the cosmic sky from Right to Left (not back to front).
 * - Streaks are curved orbital dashes tangent to the orbital paths around the center.
 * - Upper sky: streaks sweep from right to left.
 * - Color Palette: Pale yellow, off-white, and faint cyan/mint hues with luminous tapered heads.
 * - Matches the reference website and user instruction exactly.
 */
export default function WarpStarfield({ scrollProgress = 0 }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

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
      // Orbital radius from center
      const maxR = Math.sqrt(width * width + height * height) * 0.75;
      star.radius = 120 + Math.random() * (maxR - 120);

      // Orbital angle (in radians)
      // If randomAngle, distribute all across upper arc [ -0.15*PI to 1.15*PI ]
      if (randomAngle) {
        star.theta = -Math.PI * 0.15 + Math.random() * Math.PI * 1.3;
      } else {
        // Spawn on the right side to orbit in
        star.theta = -Math.PI * 0.15 - Math.random() * 0.2;
      }

      // Orbital angular speed: positive value moves from Right to Left!
      // (theta = 0 is right, theta = PI/2 is top, theta = PI is left)
      star.speed = 0.0022 + Math.random() * 0.0038;

      // Arc dash length in radians (creates ~20px to 45px streaks)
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

    // Secondary subtle drifting background star points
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

    // Convert polar orbital coords (radius, theta) to screen coords
    // Theta = 0 -> Right side
    // Theta = PI/2 -> Top center
    // Theta = PI -> Left side
    const getPos = (r, theta, centerX, centerY) => {
      const x = centerX + r * Math.cos(theta);
      // Slight elliptical perspective compression (0.82)
      const y = centerY - r * Math.sin(theta) * 0.82;
      return { x, y };
    };

    let lastTime = performance.now();

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Smooth mouse parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Fade out starfield completely as user scrolls down
      const fadeProgress = Math.min(Math.max(scrollProgress, 0), 0.32);
      const starfieldAlpha = 1 - fadeProgress / 0.32;

      if (starfieldAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = starfieldAlpha;

        // Center of orbit: aligned with center, slightly lowered toward black hole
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
          s.theta += s.speed * dt * 60;

          // Head of streak is at current theta
          // Tail of streak is trailing behind (at theta - arcLength)
          const head = getPos(s.radius, s.theta, centerX, centerY);
          const mid  = getPos(s.radius, s.theta - s.arcLength * 0.45, centerX, centerY);
          const tail = getPos(s.radius, s.theta - s.arcLength, centerX, centerY);

          // Check if streak passes directly over central title text to keep text crystal clear
          const isOverCenterText =
            Math.abs(head.x - width * 0.5) < 320 &&
            Math.abs(head.y - height * 0.42) < 140;

          const textDodgeFactor = isOverCenterText ? 0.35 : 1.0;
          const headAlpha = s.opacity * textDodgeFactor;

          // Create linear gradient from tail (transparent) to head (luminous)
          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, `rgba(${s.r}, ${s.g}, ${s.b}, 0)`);
          grad.addColorStop(0.4, `rgba(${s.r}, ${s.g}, ${s.b}, ${headAlpha * 0.35})`);
          grad.addColorStop(1, `rgba(${s.r}, ${s.g}, ${s.b}, ${headAlpha})`);

          // Draw curved orbital streak using quadratic curve through mid point
          ctx.beginPath();
          ctx.moveTo(tail.x, tail.y);
          ctx.quadraticCurveTo(mid.x, mid.y, head.x, head.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = s.thickness;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Luminous tip spark at the head of the orbital streak
          if (!isOverCenterText) {
            ctx.beginPath();
            ctx.arc(head.x, head.y, s.thickness * 0.75, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${s.r}, ${s.g}, ${s.b}, ${headAlpha})`;
            ctx.fill();
          }

          // Reset when streak passes off the left side of the orbital arch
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
  }, [scrollProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ willChange: 'opacity' }}
    />
  );
}

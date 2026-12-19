'use client';

import React, { useEffect, useRef } from 'react';

/**
 * WarpStarfield
 * Orbital starfield revolving counter-clockwise with:
 * - HiDPI canvas scaling (capped at DPR 1.75 for crispness without GPU bloat)
 * - Direct subscription to Framer Motion scrollYProgress (zero React re-renders)
 * - Full rAF pause when scrolled past the hero or when the tab is hidden
 * - Respects prefers-reduced-motion (renders a single static cosmic frame)
 */
export default function WarpStarfield({ scrollYProgress }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const scrollRef = useRef(0);
  const wakeRef = useRef(null);

  // Subscribe directly to MotionValue without causing React re-renders
  useEffect(() => {
    if (!scrollYProgress) return undefined;
    scrollRef.current = scrollYProgress.get();
    return scrollYProgress.on('change', (v) => {
      const wasVisible = scrollRef.current <= 0.34;
      scrollRef.current = v;
      if (!wasVisible && v <= 0.34 && wakeRef.current) {
        wakeRef.current();
      }
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCompact = window.innerWidth < 768;

    let animationFrameId = null;
    let isRunning = false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colorPalette = [
      { r: 255, g: 255, b: 255 }, // Pure white
      { r: 255, g: 255, b: 255 }, // Pure white
      { r: 255, g: 255, b: 255 }, // Pure white
      { r: 244, g: 244, b: 245 }, // Crisp zinc-100
      { r: 212, g: 212, b: 216 }, // Soft silver
      { r: 255, g: 251, b: 235 }, // Warm starlight (amber-50)
      { r: 254, g: 243, b: 199 }, // Champagne (amber-100)
      { r: 253, g: 230, b: 138 }, // Soft gold (amber-200)
      { r: 251, g: 191, b: 36 },  // Amber-400 highlight
      { r: 245, g: 158, b: 11 },  // Amber-500 accent
    ];

    const STAR_COUNT = isCompact ? 220 : 440;
    const BG_STAR_COUNT = isCompact ? 110 : 200;
    const stars = [];
    const bgStars = [];

    const initStar = (star = {}, randomAngle = true) => {
      const maxR = Math.sqrt(width * width + height * height) * 0.82;
      star.radius = 80 + Math.random() * (maxR - 80);
      star.theta = randomAngle
        ? -Math.PI * 0.18 + Math.random() * Math.PI * 1.36
        : -Math.PI * 0.18 - Math.random() * 0.28;
      star.speed = 0.0014 + Math.random() * 0.0024;
      star.arcLength = 0.032 + Math.random() * 0.048;
      star.thickness = 0.75 + Math.random() * 1.35;

      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      star.rgb = `${c.r}, ${c.g}, ${c.b}`;
      star.opacity = 0.36 + Math.random() * 0.6;
      return star;
    };

    for (let i = 0; i < STAR_COUNT; i++) stars.push(initStar({}, true));

    for (let i = 0; i < BG_STAR_COUNT; i++) {
      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      bgStars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        size: Math.random() * 1.3 + 0.35,
        rgb: `${c.r}, ${c.g}, ${c.b}`,
        opacity: Math.random() * 0.65 + 0.2,
        twinkleSpeed: 0.014 + Math.random() * 0.025,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }

    const drawFrame = (dt, animate) => {
      if (animate) {
        mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
        mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;
      }

      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5 + mouseRef.current.x * 20;
      const centerY = height * 0.62 + mouseRef.current.y * 12;
      const maxR = Math.sqrt(width * width + height * height) * 0.82;

      // Subtle warm starlight radial wash (avoids muddy brown haze)
      const baseGrad = ctx.createRadialGradient(
        centerX,
        centerY - 100,
        0,
        centerX,
        centerY - 100,
        maxR * 0.72
      );
      baseGrad.addColorStop(0, 'rgba(245, 158, 11, 0.10)');
      baseGrad.addColorStop(0.4, 'rgba(120, 53, 15, 0.05)');
      baseGrad.addColorStop(0.75, 'rgba(9, 9, 11, 0.02)');
      baseGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Background twinkling star dots
      for (let i = 0; i < bgStars.length; i++) {
        const bs = bgStars[i];
        if (animate) bs.twinklePhase += bs.twinkleSpeed;
        const alpha = Math.max(0.08, bs.opacity * (0.55 + 0.45 * Math.sin(bs.twinklePhase)));
        ctx.fillStyle = `rgba(${bs.rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(bs.x, bs.y, bs.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Orbital star streaks (right → top → left)
      ctx.lineCap = 'round';
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (animate) s.theta += s.speed * (dt * 60);

        const headX = centerX + s.radius * Math.cos(s.theta);
        const headY = centerY - s.radius * Math.sin(s.theta) * 0.82;
        const midT = s.theta - s.arcLength * 0.45;
        const midX = centerX + s.radius * Math.cos(midT);
        const midY = centerY - s.radius * Math.sin(midT) * 0.82;
        const tailT = s.theta - s.arcLength;
        const tailX = centerX + s.radius * Math.cos(tailT);
        const tailY = centerY - s.radius * Math.sin(tailT) * 0.82;

        // Softly dim streaks behind center hero typography for readability
        const isOverCenterText =
          Math.abs(headX - width * 0.5) < 350 && Math.abs(headY - height * 0.36) < 220;
        const headAlpha = s.opacity * (isOverCenterText ? 0.34 : 1.0);

        const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        grad.addColorStop(0, `rgba(${s.rgb}, 0)`);
        grad.addColorStop(0.4, `rgba(${s.rgb}, ${headAlpha * 0.4})`);
        grad.addColorStop(1, `rgba(${s.rgb}, ${headAlpha})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.quadraticCurveTo(midX, midY, headX, headY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = s.thickness;
        ctx.stroke();

        if (!isOverCenterText) {
          ctx.beginPath();
          ctx.arc(headX, headY, s.thickness * 0.78, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.rgb}, ${headAlpha})`;
          ctx.fill();
        }

        if (animate && (s.theta > Math.PI * 1.18 || headX < -80 || headY > height + 80)) {
          initStar(s, false);
        }
      }
    };

    const handleResize = () => {
      resize();
      if (prefersReduced) drawFrame(0.016, false);
    };

    const handleMouseMove = (e) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    let lastTime = null;
    const loop = (now) => {
      if (document.hidden || scrollRef.current > 0.34) {
        isRunning = false;
        animationFrameId = null;
        lastTime = null;
        return;
      }

      if (lastTime === null) {
        lastTime = now;
        animationFrameId = requestAnimationFrame(loop);
        return;
      }

      const rawDt = (now - lastTime) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.008), 0.028);
      lastTime = now;

      drawFrame(dt, true);
      animationFrameId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReduced || isRunning || document.hidden || scrollRef.current > 0.34) return;
      isRunning = true;
      lastTime = null;
      animationFrameId = requestAnimationFrame(loop);
    };

    wakeRef.current = startLoop;

    const handleVisibilityChange = () => {
      if (!document.hidden) startLoop();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (prefersReduced) {
      drawFrame(0.016, false);
    } else {
      startLoop();
    }

    return () => {
      wakeRef.current = null;
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
}

'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import WarpStarfield from '@/components/hero/WarpStarfield';
import CosmicHorizon from '@/components/hero/CosmicHorizon';
import { useNav } from '@/components/contexts/NavigationContext';
import { ChevronDown, Mail, ArrowUpRight, ArrowDownRight, Copy, Check } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

export default function HeroSection() {
  const containerRef = useRef(null);
  const copyTimerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState('hero'); // 'hero' | 'void' | 'connect'
  const [copied, setCopied] = useState(false);
  const { setCurrentSection, setToNavigate } = useNav();

  useEffect(() => {
    setMounted(true);
    setCurrentSection('hero');
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [setCurrentSection]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.personal.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO.personal.email}`;
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Only trigger React re-render when crossing discrete pointer-events phase thresholds
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const next = v < 0.16 ? 'hero' : v >= 0.52 ? 'connect' : 'void';
      setPhase((prev) => (prev === next ? prev : next));
    });
  }, [scrollYProgress]);

  // Phase 1: Departure (0% -> 22%)
  const headlineOpacity = useTransform(scrollYProgress, [0.02, 0.22], [1, 0]);
  const headlineY = useTransform(scrollYProgress, [0.02, 0.22], [0, -35]);
  const headlineScale = useTransform(scrollYProgress, [0.02, 0.22], [1, 0.96]);

  const subOpacity = useTransform(scrollYProgress, [0.03, 0.2], [1, 0]);
  const subY = useTransform(scrollYProgress, [0.03, 0.2], [0, -24]);

  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const hintY = useTransform(scrollYProgress, [0, 0.12], [0, -14]);

  const starfieldScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.35]);
  const starfieldOpacity = useTransform(scrollYProgress, [0, 0.34], [0.9, 0]);

  // Phase 3: Arrival (50% -> 90%)
  const connectHeadingOpacity = useTransform(scrollYProgress, [0.5, 0.72], [0, 1]);
  const connectHeadingY = useTransform(scrollYProgress, [0.5, 0.72], [28, 0]);
  const connectHeadingScale = useTransform(scrollYProgress, [0.5, 0.72], [0.96, 1]);

  const connectSubOpacity = useTransform(scrollYProgress, [0.56, 0.78], [0, 1]);
  const connectSubY = useTransform(scrollYProgress, [0.56, 0.78], [22, 0]);

  const ctaOpacity = useTransform(scrollYProgress, [0.62, 0.84], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.62, 0.84], [18, 0]);
  const ctaScale = useTransform(scrollYProgress, [0.62, 0.84], [0.94, 1]);

  const metaOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
  const metaY = useTransform(scrollYProgress, [0.7, 0.9], [14, 0]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[180dvh] md:h-[205dvh] select-none bg-[#030007]"
    >
      {/* Sticky Viewport (100dvh) */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-[#030007]">
        {/* 1. HiDPI Warp-Speed Orbital Starfield (pauses off-screen, zero re-renders) */}
        {mounted && (
          <motion.div
            style={{ scale: starfieldScale, opacity: starfieldOpacity }}
            className="absolute inset-0 pointer-events-none"
          >
            <WarpStarfield scrollYProgress={scrollYProgress} />
          </motion.div>
        )}

        {/* 2. Cosmic Horizon Video & Morphing Dome (pauses video off-screen, zero re-renders) */}
        {mounted && <CosmicHorizon scrollYProgress={scrollYProgress} />}

        {/* ═════════════════════════════════════════════════════════
            STATE 1: HERO VIEW (Editorial Clarity, Zero Pill Clutter)
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: phase === 'hero' ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 -translate-y-12 sm:-translate-y-14 md:translate-y-0 md:justify-start md:pt-24 lg:pt-26"
        >
          <motion.p
            style={{ opacity: subOpacity, y: subY }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-4 sm:mb-5"
          >
            {PORTFOLIO.personal.name} · {PORTFOLIO.personal.location}
          </motion.p>

          <motion.h1
            style={{ opacity: headlineOpacity, y: headlineY, scale: headlineScale }}
            className="text-[2.4rem] sm:text-6xl md:text-[4.25rem] lg:text-[4.9rem] font-bold tracking-[-0.03em] text-white leading-[1.06] max-w-4xl font-heading"
          >
            Full-stack developer
            <br />
            working with{' '}
            <span className="font-serif italic font-normal text-violet-200">
              AI.
            </span>
          </motion.h1>

          <motion.p
            style={{ opacity: subOpacity, y: subY }}
            className="mt-4 sm:mt-5 max-w-lg text-sm sm:text-base md:text-[1.0625rem] text-slate-300 leading-relaxed font-normal"
          >
            Building web apps, multi-agent tools, and computer vision projects.
          </motion.p>

          {/* One clear primary button + quiet inline link */}
          <motion.div
            style={{ opacity: subOpacity, y: subY }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mt-6 sm:mt-7"
          >
            <button
              type="button"
              onClick={() => setToNavigate('projects')}
              className="group inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white text-zinc-950 font-semibold text-sm hover:bg-zinc-200 active:scale-95 transition-[background-color,transform] duration-200 shadow-[0_10px_35px_rgba(0,0,0,0.45)] cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setToNavigate('contact')}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Readable scroll cue well clear of the horizon glow */}
          <motion.button
            type="button"
            style={{ opacity: hintOpacity, y: hintY }}
            onClick={() => setToNavigate('about')}
            className="mt-5 sm:mt-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full cursor-pointer group text-zinc-300 hover:text-white transition-colors"
            aria-label="Scroll to About section"
          >
            <span className="text-[11px] uppercase tracking-[0.2em] font-mono font-medium">
              Scroll to explore
            </span>
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ChevronDown className="w-3.5 h-3.5 transition-colors group-hover:text-violet-300" aria-hidden="true" />
            </motion.span>
          </motion.button>
        </div>

        {/* ═════════════════════════════════════════════════════════
            STATE 2: Clean Editorial Contact Moment (Calm dark space above arc)
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: phase === 'connect' ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 max-w-2xl mx-auto -translate-y-12 sm:-translate-y-16 md:-translate-y-20"
        >
          {/* Plain tracked metadata — no glowing pill box */}
          <motion.p
            style={{ opacity: connectHeadingOpacity, y: connectHeadingY }}
            className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-5"
          >
            {PORTFOLIO.personal.location} · Open to internships
          </motion.p>

          <motion.h2
            style={{
              opacity: connectHeadingOpacity,
              y: connectHeadingY,
              scale: connectHeadingScale,
            }}
            className="text-[2.1rem] sm:text-5xl md:text-[3.75rem] font-bold tracking-[-0.03em] text-white leading-[1.08] font-heading"
          >
            Let&apos;s work{' '}
            <span className="font-serif italic font-normal text-violet-200 whitespace-nowrap">
              together.
            </span>
          </motion.h2>

          <motion.p
            style={{ opacity: connectSubOpacity, y: connectSubY }}
            className="text-slate-300 text-sm sm:text-base md:text-[1.0625rem] max-w-md mx-auto leading-relaxed mt-5 font-normal"
          >
            Open to internships, freelance projects, and engineering roles.
          </motion.p>

          {/* One clear primary action + quiet inline secondary links */}
          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY, scale: ctaScale }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
          >
            <a
              href={`mailto:${PORTFOLIO.personal.email}?subject=${encodeURIComponent("Let's work together")}`}
              className="group inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm transition-[background-color,transform] duration-200 shadow-[0_10px_35px_rgba(0,0,0,0.45)] active:scale-95"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                copied ? 'text-emerald-300' : 'text-zinc-300 hover:text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <span aria-hidden="true" className="hidden sm:inline text-white/20">
              ·
            </span>

            <div className="flex items-center gap-5 text-sm">
              <a
                href={PORTFOLIO.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                aria-label="GitHub profile"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
              <a
                href={PORTFOLIO.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                aria-label="LinkedIn profile"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${PORTFOLIO.personal.email}` : ''}
          </span>
        </div>

        {/* Quiet bottom continuation link (no pill box) */}
        <motion.div
          style={{
            opacity: metaOpacity,
            y: metaY,
            pointerEvents: phase === 'connect' ? 'auto' : 'none',
          }}
          className="absolute bottom-6 sm:bottom-8 inset-x-0 z-20 flex justify-center"
        >
          <button
            type="button"
            onClick={() => setToNavigate('about')}
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>About</span>
            <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}

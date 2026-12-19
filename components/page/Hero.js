'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import WarpStarfield from '@/components/hero/WarpStarfield';
import CosmicHorizon from '@/components/hero/CosmicHorizon';
import { useNav } from '@/components/contexts/NavigationContext';
import { ChevronDown, Mail, ArrowUpRight, MapPin, ArrowDownRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PORTFOLIO } from '@/data/portfolio';

export default function HeroSection() {
  const containerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState('hero'); // 'hero' | 'void' | 'connect'
  const { setCurrentSection, setToNavigate } = useNav();

  useEffect(() => {
    setMounted(true);
    setCurrentSection('hero');
  }, [setCurrentSection]);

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
            STATE 1: HERO VIEW (Instant 5-Second Clarity + Direct CTAs)
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: phase === 'hero' ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 -translate-y-6 sm:-translate-y-8 md:translate-y-0 md:justify-start md:pt-28 lg:pt-32"
        >
          {/* Availability Eyebrow Pill */}
          <motion.div
            style={{ opacity: subOpacity, y: subY }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.12] backdrop-blur-md mb-4 sm:mb-5 shadow-[0_0_24px_rgba(139,92,246,0.16)]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-200 font-medium">
              Open for Internships &amp; AI Roles
            </span>
          </motion.div>

          {/* Main H1 Heading — Answers "What do you build?" in 2 seconds */}
          <motion.h1
            style={{ opacity: headlineOpacity, y: headlineY, scale: headlineScale }}
            className="text-[2.35rem] sm:text-6xl md:text-[4.3rem] lg:text-[5.25rem] font-black tracking-tight text-white leading-[1.08] max-w-4xl drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)] font-heading"
          >
            I build web apps
            <br />
            &amp;{' '}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
              multi-agent AI.
            </span>
          </motion.h1>

          {/* Concise One-Line Value Statement */}
          <motion.p
            style={{ opacity: subOpacity, y: subY }}
            className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed font-normal"
          >
            Next.js, FastAPI, LangGraph &amp; Computer Vision — shipping fast products from prototype to production.
          </motion.p>

          {/* Primary Above-the-Fold Action Buttons */}
          <motion.div
            style={{ opacity: subOpacity, y: subY }}
            className="flex flex-wrap items-center justify-center gap-3 mt-6 sm:mt-7"
          >
            <button
              type="button"
              onClick={() => setToNavigate('projects')}
              className="group inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white text-zinc-950 font-semibold text-sm hover:bg-zinc-200 active:scale-95 transition-[background-color,transform] duration-200 shadow-[0_8px_30px_rgba(168,85,247,0.28)] cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setToNavigate('contact')}
              className="group inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#120c26]/80 border border-violet-400/35 hover:border-violet-300/70 hover:bg-[#1b1238]/90 text-white font-medium text-sm active:scale-95 transition-[background-color,border-color,transform] duration-200 backdrop-blur-md cursor-pointer"
            >
              <Mail className="w-4 h-4 text-violet-300" />
              <span>Get in Touch</span>
            </button>
          </motion.div>

          {/* Subtle Scroll Cue */}
          <motion.button
            type="button"
            style={{ opacity: hintOpacity, y: hintY }}
            onClick={() => setToNavigate('about')}
            className="mt-6 sm:mt-8 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full cursor-pointer group transition-transform duration-200 hover:translate-y-0.5"
            aria-label="Scroll to About section"
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-400 group-hover:text-white transition-colors font-mono font-medium">
              Scroll to explore
            </span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-violet-300 transition-colors" />
            </motion.span>
          </motion.button>
        </div>

        {/* ═════════════════════════════════════════════════════════
            STATE 2: "Let's build something great" (Scroll Arrival)
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: phase === 'connect' ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-3xl mx-auto -translate-y-8 sm:-translate-y-12 md:-translate-y-14"
        >
          <motion.div
            style={{ opacity: connectHeadingOpacity, y: connectHeadingY }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-violet-500/30 backdrop-blur-md mb-4 shadow-[0_0_20px_rgba(139,92,246,0.16)]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-200 font-medium">
              Open for Opportunities
            </span>
          </motion.div>

          <motion.h2
            style={{
              opacity: connectHeadingOpacity,
              y: connectHeadingY,
              scale: connectHeadingScale,
            }}
            className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.14] drop-shadow-[0_4px_40px_rgba(0,0,0,0.95)] font-heading"
          >
            Let&apos;s build something{' '}
            <span className="text-[#c084fc] font-serif italic font-normal drop-shadow-[0_0_35px_rgba(168,85,247,0.75)]">
              great
            </span>
          </motion.h2>

          <motion.p
            style={{ opacity: connectSubOpacity, y: connectSubY }}
            className="text-slate-300 text-sm sm:text-base md:text-lg max-w-[540px] mx-auto leading-relaxed mt-3.5 px-2"
          >
            Available for{' '}
            <span className="text-white font-medium underline decoration-violet-400/50 decoration-2 underline-offset-4">
              internships
            </span>
            , <span className="text-violet-300 font-medium">freelance builds</span>, and{' '}
            <span className="text-white font-medium">ambitious ideas</span>. If you&apos;re shipping something interesting, reach out.
          </motion.p>

          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY, scale: ctaScale }}
            className="mt-6 sm:mt-7"
          >
            <a
              href={`mailto:${PORTFOLIO.personal.email}?subject=${encodeURIComponent("Let's build something great")}`}
              className="relative group overflow-hidden inline-flex items-center gap-2.5 sm:gap-3 px-7 py-3.5 min-h-[46px] rounded-full bg-[#120c26]/90 border border-violet-400/45 hover:border-violet-300 text-white font-semibold text-sm transition-[background-color,border-color,box-shadow,transform] duration-200 hover:bg-[#1c1338] shadow-[0_0_25px_rgba(139,92,246,0.28)] hover:shadow-[0_0_38px_rgba(168,85,247,0.48)] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none"
              />
              <Mail className="w-4 h-4 text-violet-300 transition-transform duration-200 group-hover:scale-110" />
              <span>Connect Now</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-300 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Location & Social Row */}
        <motion.div
          style={{
            opacity: metaOpacity,
            y: metaY,
            pointerEvents: phase === 'connect' ? 'auto' : 'none',
          }}
          className="absolute bottom-16 sm:bottom-20 inset-x-0 z-20 flex flex-col items-center gap-2.5 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md">
            <MapPin className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
            <span className="text-[11px] font-mono tracking-[0.16em] text-zinc-200 uppercase font-medium">
              {PORTFOLIO.personal.location}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PORTFOLIO.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 min-h-[38px] rounded-full bg-[#0f0a21]/85 border border-white/10 hover:border-violet-400/50 hover:bg-[#191033] text-xs font-mono text-zinc-200 hover:text-white transition-[background-color,border-color,color] duration-200"
              aria-label="GitHub profile"
            >
              <FaGithub className="w-3.5 h-3.5 text-zinc-300 group-hover:text-white transition-colors" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PORTFOLIO.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2 min-h-[38px] rounded-full bg-[#0f0a21]/85 border border-white/10 hover:border-violet-400/50 hover:bg-[#191033] text-xs font-mono text-zinc-200 hover:text-white transition-[background-color,border-color,color] duration-200"
              aria-label="LinkedIn profile"
            >
              <FaLinkedin className="w-3.5 h-3.5 text-sky-400 transition-transform duration-200 group-hover:scale-110" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>

        {/* Bottom Continuation Button */}
        <motion.div
          style={{
            opacity: metaOpacity,
            pointerEvents: phase === 'connect' ? 'auto' : 'none',
          }}
          className="absolute bottom-4 sm:bottom-6 inset-x-0 z-20 flex justify-center"
        >
          <button
            type="button"
            onClick={() => setToNavigate('about')}
            className="group inline-flex items-center gap-2 px-4 py-1.5 min-h-[36px] rounded-full bg-[#120c26]/85 border border-white/10 hover:border-violet-400/50 backdrop-blur-md text-[11px] font-mono tracking-[0.2em] text-zinc-300 hover:text-white transition-[border-color,color] duration-200 cursor-pointer"
          >
            <span>ABOUT</span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-300 group-hover:text-violet-300 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}

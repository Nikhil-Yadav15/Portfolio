'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import WarpStarfield from '@/components/hero/WarpStarfield';
import CosmicHorizon from '@/components/hero/CosmicHorizon';
import { useNav } from '@/components/contexts/NavigationContext';
import { ChevronDown, Mail, ArrowUpRight, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PORTFOLIO } from '@/data/portfolio';

export default function HeroSection() {
  const containerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [scrollVal, setScrollVal] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { setCurrentSection } = useNav();

  useEffect(() => {
    setMounted(true);
    setCurrentSection('hero');

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [setCurrentSection]);

  // Track scroll across the 220dvh pinned container (Virtual scroll distance: 150-220dvh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Track scroll value for 3D model morphing and section indicator
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setScrollVal(v);
      if (v > 0.45) {
        setCurrentSection('hero');
      }
    });
  }, [scrollYProgress, setCurrentSection]);

  // ════════════════════════════════════════════════════════════
  // PHASE 1: DEPARTURE (0% -> 22%)
  // ════════════════════════════════════════════════════════════
  // headline: { opacity: [1, 0], y: [0, -35], scale: [1, 0.95] }
  const headlineOpacity = useTransform(scrollYProgress, [0.02, 0.22], [1, 0]);
  const headlineY       = useTransform(scrollYProgress, [0.02, 0.22], [0, -35]);
  const headlineScale   = useTransform(scrollYProgress, [0.02, 0.22], [1, 0.95]);

  // subdomains focus row:
  const subdomainsOpacity = useTransform(scrollYProgress, [0.03, 0.20], [1, 0]);
  const subdomainsY       = useTransform(scrollYProgress, [0.03, 0.20], [0, -22]);

  // scroll_hint: { opacity: [1, 0], y: [0, -15] }
  const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const hintY       = useTransform(scrollYProgress, [0, 0.12], [0, -15]);

  // starfield: { scale: [1, 1.4], opacity: [0.85, 0.2] }
  const starfieldScale   = useTransform(scrollYProgress, [0, 0.50], [1, 1.4]);
  const starfieldOpacity = useTransform(scrollYProgress, [0, 0.50], [0.85, 0.25]);

  // ════════════════════════════════════════════════════════════
  // PHASE 3: ARRIVAL (50% -> 90%)
  // ════════════════════════════════════════════════════════════
  // main_heading: { opacity: [0, 1], y: [30, 0], scale: [0.95, 1] }
  const connectHeadingOpacity = useTransform(scrollYProgress, [0.50, 0.72], [0, 1]);
  const connectHeadingY       = useTransform(scrollYProgress, [0.50, 0.72], [30, 0]);
  const connectHeadingScale   = useTransform(scrollYProgress, [0.50, 0.72], [0.95, 1]);

  // subtitle: { opacity: [0, 1], y: [25, 0] }
  const connectSubOpacity = useTransform(scrollYProgress, [0.56, 0.78], [0, 1]);
  const connectSubY       = useTransform(scrollYProgress, [0.56, 0.78], [25, 0]);

  // cta_button: { opacity: [0, 1], y: [20, 0], scale: [0.9, 1] }
  const ctaOpacity = useTransform(scrollYProgress, [0.62, 0.84], [0, 1]);
  const ctaY       = useTransform(scrollYProgress, [0.62, 0.84], [20, 0]);
  const ctaScale   = useTransform(scrollYProgress, [0.62, 0.84], [0.9, 1]);

  // location_meta: { opacity: [0, 1], y: [15, 0] }
  const metaOpacity = useTransform(scrollYProgress, [0.70, 0.90], [0, 1]);
  const metaY       = useTransform(scrollYProgress, [0.70, 0.90], [15, 0]);

  const scrollToConnect = () => {
    if (containerRef.current) {
      const targetY = containerRef.current.offsetTop + window.innerHeight * 0.95;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const scrollToNextSection = () => {
    const nextEl = document.getElementById('about');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[320dvh] md:h-[220dvh] select-none bg-[#030007]"
    >
      {/* ═══ Sticky Viewport (100dvh) — holds both states with seamless transition ═══ */}
      <div className="sticky top-0 w-full h-[100dvh] overflow-hidden bg-[#030007]">

        {/* ── 1. Warp-Speed Canvas Starfield (with scale & fade on departure) ── */}
        {mounted && (
          <motion.div
            style={{
              scale: starfieldScale,
              opacity: starfieldOpacity,
            }}
            className="absolute inset-0 pointer-events-none"
          >
            <WarpStarfield scrollProgress={scrollVal} />
          </motion.div>
        )}

        {/* ── 2. Cosmic Celestial Horizon & Morphing Concave Eclipse Arc ── */}
        {mounted && (
          <CosmicHorizon
            scrollProgress={scrollVal}
            mouseX={mousePos.x}
            mouseY={mousePos.y}
          />
        )}

        {/* ═════════════════════════════════════════════════════════
            STATE 1: HERO VIEW (Visible at scroll 0%)
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: scrollVal < 0.16 ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 -translate-y-8 sm:-translate-y-12 md:translate-y-0 md:inset-x-0 md:top-0 md:justify-start md:pt-32"
        >
 

          {/* Main H1 Heading */}
          <motion.h1
            style={{
              opacity: headlineOpacity,
              y: headlineY,
              scale: headlineScale,
            }}
            className="text-[2.1rem] xs:text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-black tracking-tight text-white leading-[1.12] sm:leading-[1.08] max-w-4xl drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)] font-heading"
          >
            Building the things<br />
            I <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">wish existed.</span>
          </motion.h1>

          {/* Subtitle / Focus domains */}
          <motion.div
            style={{ opacity: subdomainsOpacity, y: subdomainsY }}
            className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 mt-4 sm:mt-6 text-[11px] sm:text-sm font-sans"
          >
            <span className="inline-flex items-center px-2.5 sm:px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 font-medium tracking-wide shadow-sm">
              Full Stack Developer
            </span>
            <span className="inline-flex items-center px-2.5 sm:px-3.5 py-1 rounded-full bg-violet-500/[0.08] border border-violet-400/25 text-violet-300 font-semibold tracking-wide shadow-sm">
              ML Enthusiast
            </span>
            <span className="inline-flex items-center px-2.5 sm:px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300 font-medium tracking-wide shadow-sm">
              AI Engineer
            </span>
          </motion.div>

          {/* Scroll cue: "SCROLL TO CONNECT" with downward chevron */}
          <motion.button
            style={{ opacity: hintOpacity, y: hintY }}
            onClick={scrollToConnect}
            className="mt-5 sm:mt-7 flex flex-col items-center gap-1.5 cursor-pointer group focus:outline-none transition-transform hover:scale-105"
            aria-label="Scroll to connect"
          >
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#7E7896] group-hover:text-white transition-colors font-mono font-medium">
              SCROLL TO CONNECT
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-[#7E7896] group-hover:text-violet-300 transition-colors" />
            </motion.div>
          </motion.button>
        </div>

        {/* ═════════════════════════════════════════════════════════
            STATE 2: "Let's build something great" (Scroll Phase 3)
            Positioned above and inside the concave glowing eclipse arc
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: scrollVal >= 0.52 ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-3xl mx-auto -translate-y-10 sm:-translate-y-12 md:-translate-y-14"
        >
          {/* Live Opportunity Radar Beacon */}
          <motion.div
            style={{ opacity: connectHeadingOpacity, y: connectHeadingY }}
            className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/[0.04] border border-violet-500/25 backdrop-blur-md mb-3 sm:mb-4 shadow-[0_0_20px_rgba(139,92,246,0.15)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-300 font-medium">
              Open for Opportunities
            </span>
          </motion.div>

          {/* Headline: "Let's build something great" */}
          <motion.h2
            style={{
              opacity: connectHeadingOpacity,
              y: connectHeadingY,
              scale: connectHeadingScale,
            }}
            className="text-3xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.18] drop-shadow-[0_4px_40px_rgba(0,0,0,0.95)] font-heading"
          >
            Let&apos;s build something{' '}
            <span className="text-[#c084fc] font-serif italic font-normal drop-shadow-[0_0_35px_rgba(168,85,247,0.85)]">
              great
            </span>
          </motion.h2>

          {/* Subtitle with styled highlights */}
          <motion.p
            style={{ opacity: connectSubOpacity, y: connectSubY }}
            className="text-zinc-400 text-xs sm:text-base md:text-lg max-w-[560px] mx-auto leading-relaxed mt-3 sm:mt-4 px-2"
          >
            Open for <span className="text-white font-medium underline decoration-violet-500/40 decoration-2 underline-offset-4">internships</span>,{' '}
            <span className="text-violet-300 font-medium">cool projects</span>, and{' '}
            <span className="text-white font-medium">great conversations</span>. Drop a message and let&apos;s make it happen.
          </motion.p>

          {/* CTA Button: "Connect Now" with animated shimmer beam */}
          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY, scale: ctaScale }}
            className="mt-5 sm:mt-7"
          >
            <a
              href={`mailto:${PORTFOLIO.personal.email}?subject=${encodeURIComponent("Let's build something great")}`}
              className="relative group overflow-hidden inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-zinc-900/90 border border-violet-500/40 hover:border-violet-300 text-white font-medium text-xs sm:text-sm transition-all duration-300 hover:bg-zinc-800/90 shadow-[0_0_25px_rgba(139,92,246,0.25)] hover:shadow-[0_0_40px_rgba(168,85,247,0.5)] hover:scale-105 active:scale-95 cursor-pointer"
            >
              {/* Shimmer sweep */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none" />
              <Mail className="w-4 h-4 text-violet-300 group-hover:scale-110 group-hover:-rotate-6 transition-transform" />
              <span className="font-semibold tracking-wide">Connect Now</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </motion.div>
        </div>

        {/* ── Geographical & Availability Metadata (Directly below the lowest trough) ── */}
        <motion.div
          style={{
            opacity: metaOpacity,
            y: metaY,
            pointerEvents: scrollVal >= 0.70 ? 'auto' : 'none',
          }}
          className="absolute bottom-16 sm:bottom-24 inset-x-0 z-20 flex flex-col items-center gap-2 sm:gap-3 text-center"
        >
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.16em] text-zinc-300 uppercase font-medium">
              Prayagraj, India
            </span>
          </div>

          {/* Interactive Social Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3 mt-0.5 sm:mt-1">
            <a
              href={PORTFOLIO.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 hover:border-violet-400/50 hover:bg-zinc-800 text-[11px] sm:text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-md hover:shadow-violet-500/20"
              aria-label="GitHub"
            >
              <FaGithub className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
            <a
              href={PORTFOLIO.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 hover:border-blue-400/50 hover:bg-zinc-800 text-[11px] sm:text-xs font-mono text-zinc-300 hover:text-white transition-all shadow-md hover:shadow-blue-500/20"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-3.5 h-3.5 text-blue-400 group-hover:scale-110 transition-transform" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </div>
        </motion.div>

        {/* ── Portfolio Continuation Prompt: Centered at the bottom edge ── */}
        <motion.div
          style={{
            opacity: metaOpacity,
            pointerEvents: scrollVal >= 0.70 ? 'auto' : 'none',
          }}
          className="absolute bottom-4 sm:bottom-6 inset-x-0 z-20 flex justify-center"
        >
          <button
            onClick={scrollToNextSection}
            className="group inline-flex items-center gap-2 px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#12131c]/80 border border-white/10 hover:border-violet-500/40 backdrop-blur-md text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-zinc-400 hover:text-white transition-all shadow-lg hover:shadow-violet-500/20 cursor-pointer"
          >
            <span>ABOUT</span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-violet-300 group-hover:translate-y-0.5 transition-all" />
          </button>
        </motion.div>

        {/* ── Floating Control: Bottom-Left Stylized 'N' Icon Button (Visible only after scrolling) ── */}
        <div
          style={{ opacity: scrollVal >= 0.5 ? 1 : 0, pointerEvents: scrollVal >= 0.5 ? 'auto' : 'none' }}
          className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-30 transition-opacity duration-300 hidden md:block"
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0d0e14]/90 border border-white/15 shadow-xl flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-400 hover:scale-105 transition-all cursor-pointer backdrop-blur-md group"
          >
            <span className="font-bold text-xs tracking-tight text-zinc-300 group-hover:text-white transition-colors">
              N
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

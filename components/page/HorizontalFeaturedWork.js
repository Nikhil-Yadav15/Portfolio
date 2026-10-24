'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import { RecentProjects } from '@/data/RecentProjects';

export default function HorizontalFeaturedWork() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeMobileGif, setActiveMobileGif] = useState(null);

  // Measure exact pixel distance for horizontal translation on desktop
  useEffect(() => {
    const updateDistance = () => {
      if (trackRef.current) {
        const fullWidth = trackRef.current.scrollWidth;
        const viewportWidth = window.innerWidth;
        // Total horizontal distance to travel so last item settles at comfortable right margin
        setScrollDistance(Math.max(0, fullWidth - viewportWidth + 80));
      }
    };

    updateDistance();
    window.addEventListener('resize', updateDistance);
    return () => window.removeEventListener('resize', updateDistance);
  }, []);

  // Framer Motion useScroll tied to the 320dvh outer track
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Mathematically exact horizontal translation based on measured pixel scrollDistance
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);

  // Desktop dock scroll progress: as container enters and locks to top of screen
  const { scrollYProgress: dockProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'start start'],
  });
  const desktopUnderlineDraw = useTransform(dockProgress, [0.35, 0.95], [0, 1]);
  const desktopStrokeDasharray = useTransform(desktopUnderlineDraw, (v) => `${v} 1`);
  const desktopUnderlineOpacity = useTransform(dockProgress, [0.25, 0.40], [0, 1]);

  // Mobile scroll progress: tied to mobile title scrolling into view
  const mobileTitleRef = useRef(null);
  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileTitleRef,
    offset: ['start 92%', 'center 50%'],
  });
  const mobileUnderlineDraw = useTransform(mobileScroll, [0.15, 0.90], [0, 1]);
  const mobileStrokeDasharray = useTransform(mobileUnderlineDraw, (v) => `${v} 1`);
  const mobileUnderlineOpacity = useTransform(mobileScroll, [0.10, 0.25], [0, 1]);

  return (
    <div className="relative w-full bg-[#060112] text-white">

      {/* ═════════════════════════════════════════════════════════════
          1. DESKTOP ONLY: PINNED HORIZONTAL SHOWCASE DECK (lg:block)
          - Outer container: h-[320dvh] for smooth vertical scrolling
          - Pinned Viewport: sticky top-0 h-[100dvh] overflow-hidden
          - Natural vertical scroll translates horizontal track seamlessly
          ═════════════════════════════════════════════════════════════ */}
      <div
        ref={containerRef}
        className="hidden lg:block relative w-full h-[320dvh]"
      >
        <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col justify-between pt-14 xl:pt-16 pb-4 xl:pb-6 px-6 xl:px-12 select-none bg-[#060112]">

          {/* Ambient Cosmic Lighting */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[140px]" />
            <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[120px]" />
            {/* Subtle Star Scatter */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_1px,transparent_1px),radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.08)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 pointer-events-none" />
          </div>

          {/* ── Section Title: Welcome to my recent works (Anchored & clearing navbar perfectly) ── */}
          <div className="relative z-20 text-center select-none mb-6 sm:mb-8 xl:mb-10">
            <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent mb-3 sm:mb-4" />
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-tight font-heading">
              Welcome to my{' '}
              <span className="relative inline-block">
                <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                  recent works
                </span>
                {/* Organic Hand-Drawn SVG Underline beneath recent works */}
                <span className="absolute left-0 -bottom-2 sm:-bottom-2.5 w-full block pointer-events-none">
                  <svg
                    viewBox="0 0 400 22"
                    fill="none"
                    preserveAspectRatio="none"
                    className="w-full h-3 sm:h-3.5 md:h-4 overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="featured-underline-grad-desktop" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="50%" stopColor="#c084fc" />
                        <stop offset="100%" stopColor="#818cf8" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 14c40-10 70 6 112 2s64-12 104-6 62 10 96 4 52-8 80-4"
                      stroke="url(#featured-underline-grad-desktop)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDashoffset={0}
                      style={{
                        strokeDasharray: desktopStrokeDasharray,
                        opacity: desktopUnderlineOpacity,
                        filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.75))',
                      }}
                    />
                  </svg>
                </span>
              </span>
            </h2>
          </div>

          {/* ── Main Horizontal Track (Centered, Near-Square Cards with Wide Gap) ── */}
          <div className="relative z-10 w-full flex-1 flex items-center my-auto overflow-visible pt-4 xl:pt-8">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex items-center gap-24 xl:gap-36 pl-8 pr-28"
            >
              {RecentProjects.map((item, index) => {
                const card = item.card;
                const isHovered = hoveredIndex === index;

                return (
                  <div
                    key={index}
                    className="w-[88dvw] max-w-[1280px] shrink-0"
                  >
                    <div className="grid grid-cols-12 gap-8 xl:gap-14 items-center">

                      {/* Left: Glassmorphic Project Card Shell (+10% wider, same vertical length) */}
                      <div className="col-span-7 flex justify-end">
                        <div
                          onMouseEnter={() => setHoveredIndex(index)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          className="group relative w-full max-w-[605px] xl:max-w-[635px] rounded-[20px] p-5.5 sm:p-6 bg-[rgba(18,12,38,0.78)] backdrop-blur-xl border border-[rgba(139,92,246,0.25)] shadow-[0_25px_45px_-10px_rgba(0,0,0,0.85),0_0_24px_rgba(124,58,237,0.18)] hover:border-violet-500/50 transition-all duration-300"
                        >
                          {/* Media Screen: Height kept identical (~275-295px) while width expands */}
                          <div className="relative w-full h-[275px] xl:h-[295px] rounded-[14px] overflow-hidden bg-[#0b0817] border border-white/10 shadow-inner">
                            {/* Static WebP Image */}
                            <Image
                              src={card.src}
                              alt={card.title}
                              fill
                              sizes="(max-width: 1200px) 60dvw, 680px"
                              className={`object-cover object-top transition-opacity duration-500 ${isHovered && card.hoverGifUrl ? 'opacity-0' : 'opacity-100'
                                }`}
                              priority={index === 0}
                            />

                            {/* Animated GIF overlay on hover */}
                            {card.hoverGifUrl && (
                              <Image
                                src={card.hoverGifUrl}
                                alt={`${card.title} preview animation`}
                                fill
                                unoptimized
                                sizes="(max-width: 1200px) 60dvw, 680px"
                                className={`object-cover object-top transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'
                                  }`}
                              />
                            )}

                            {/* Top Badge Overlay */}
                            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-zinc-300 flex items-center gap-1 shadow-md">
                              <Sparkles className="w-2.5 h-2.5 text-violet-400" />
                              <span>0{index + 1}</span>
                            </div>
                          </div>

                          {/* Card Content & Typography */}
                          <div className="pt-4 sm:pt-4.5">
                            <h3 className="text-xl xl:text-2xl font-bold text-white group-hover:text-violet-200 transition-colors font-heading">
                              {card.title}
                            </h3>

                            <p className="text-xs sm:text-sm font-medium text-[#c4b5fd] mt-0.5 mb-2 font-mono">
                              {card.description}
                            </p>

                            <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed mb-3.5 line-clamp-2">
                              {card.short}
                            </p>

                            {/* Tech Badges */}
                            {card.tech && (
                              <div className="flex flex-wrap gap-1.5 mb-4">
                                {card.tech.map((t, tIdx) => (
                                  <span
                                    key={tIdx}
                                    className="px-3 py-1 rounded-full bg-[rgba(76,29,149,0.35)] border border-[rgba(139,92,246,0.3)] text-[#ddd6fe] text-[11px] font-mono font-medium shadow-sm hover:border-violet-400/60 transition-colors"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Action Buttons: Live Site & GitHub */}
                            <div className="flex items-center gap-3 pt-2.5 border-t border-white/[0.08]">
                              {card.ctaLink && (
                                <a
                                  href={card.ctaLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600/30 border border-violet-500/40 hover:bg-violet-600/50 hover:border-violet-400 text-xs sm:text-sm font-semibold text-white transition-all shadow-sm active:scale-95"
                                >
                                  <span>{card.ctaText || 'Visit Live Site'}</span>
                                  <ExternalLink className="w-3.5 h-3.5 text-violet-300" />
                                </a>
                              )}

                              {card.githubLink && (
                                <a
                                  href={card.githubLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 hover:bg-white/[0.1] hover:border-white/20 text-xs sm:text-sm font-medium text-zinc-300 hover:text-white transition-all shadow-sm active:scale-95"
                                >
                                  <Github className="w-3.5 h-3.5 text-zinc-400" />
                                  <span>Source Code</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Category Narrative Block */}
                      <div className="col-span-5 flex flex-col justify-center space-y-3.5 pl-2">
                        <span className="text-xs font-mono tracking-widest text-violet-400 uppercase font-semibold">
                          Category 0{index + 1}
                        </span>

                        <h2 className="text-2xl xl:text-3xl font-bold text-white leading-tight">
                          {item.title}
                        </h2>

                        {/* Accent Bar */}
                        <div className="w-14 h-[2.5px] rounded-full bg-gradient-to-r from-[#9333ea] to-[#6366f1] shadow-[0_0_10px_rgba(147,51,234,0.5)]" />

                        <p className="text-xs xl:text-sm text-[#94a3b8] leading-relaxed max-w-sm">
                          {item.description}
                        </p>
                      </div>

                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════
          2. MOBILE ONLY: NATURAL VERTICAL SCROLL STACK (< lg)
          - Normal vertical scroll with NO scroll-effects / NO pinning
          - Uses dvh, dvw dynamic viewport units
          ═════════════════════════════════════════════════════════════ */}
      <div className="block lg:hidden w-full min-h-[100dvh] pt-16 pb-20 px-4 sm:px-6 bg-[#060112] text-white">

        {/* Mobile Section Title */}
        <div ref={mobileTitleRef} className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-heading leading-snug">
            Welcome to my{' '}
            <span className="relative inline-block">
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                recent works
              </span>
              {/* Hand-Drawn SVG Underline beneath recent works (Mobile) */}
              <span className="absolute left-0 -bottom-2 sm:-bottom-2.5 w-full block pointer-events-none">
                <svg
                  viewBox="0 0 400 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-2.5 sm:h-3 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="featured-underline-grad-mobile" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="50%" stopColor="#c084fc" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M4 14c40-10 70 6 112 2s64-12 104-6 62 10 96 4 52-8 80-4"
                    stroke="url(#featured-underline-grad-mobile)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDashoffset={0}
                    style={{
                      strokeDasharray: mobileStrokeDasharray,
                      opacity: mobileUnderlineOpacity,
                      filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.75))',
                    }}
                  />
                </svg>
              </span>
            </span>
          </h2>
        </div>

        {/* Vertical Stack of Near-Square Cards (+10% size) */}
        <div className="flex flex-col gap-8 max-w-[92dvw] sm:max-w-lg mx-auto">
          {RecentProjects.map((item, index) => {
            const card = item.card;

            return (
              <div
                key={index}
                className="rounded-[18px] p-5 bg-[rgba(18,12,38,0.78)] border border-[rgba(139,92,246,0.25)] shadow-xl"
              >
                {/* Category Header */}
                <div className="mb-3 text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-violet-400 font-semibold">
                    0{index + 1} • {item.title}
                  </span>
                  <div className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#9333ea] to-[#6366f1] mt-1 mb-2 mx-auto sm:mx-0" />
                </div>

                {/* Media Preview (Near-Square 4:3 ratio with tap-to-toggle GIF on mobile) */}
                <div
                  onClick={() => {
                    if (card.hoverGifUrl) {
                      setActiveMobileGif(activeMobileGif === index ? null : index);
                    }
                  }}
                  className="relative w-full aspect-[4/3] rounded-[12px] overflow-hidden bg-[#0b0817] border border-white/10 mb-4 cursor-pointer group"
                >
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 90dvw, 500px"
                    className={`object-cover object-top transition-opacity duration-300 ${activeMobileGif === index && card.hoverGifUrl ? 'opacity-0' : 'opacity-100'
                      }`}
                  />

                  {card.hoverGifUrl && (
                    <Image
                      src={card.hoverGifUrl}
                      alt={`${card.title} animation`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 90dvw, 500px"
                      className={`object-cover object-top transition-opacity duration-300 ${activeMobileGif === index ? 'opacity-100' : 'opacity-0'
                        }`}
                    />
                  )}

                  {/* Mobile Tap-to-preview Pill Badge */}
                  {card.hoverGifUrl && (
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-black/70 backdrop-blur-md border border-violet-500/30 text-violet-200 shadow-md">
                        <Sparkles className="w-2.5 h-2.5 text-violet-400" />
                        <span>{activeMobileGif === index ? 'Static' : 'Preview GIF'}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-base sm:text-lg font-bold text-white mb-1 font-heading text-center sm:text-left">
                  {card.title}
                </h3>
                <p className="text-xs text-[#c4b5fd] font-mono mb-2 text-center sm:text-left">
                  {card.description}
                </p>
                <p className="text-xs text-[#cbd5e1] leading-relaxed mb-4 text-center sm:text-justify">
                  {card.short}
                </p>

                {/* Tech Pills */}
                {card.tech && (
                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mb-5">
                    {card.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-full bg-[rgba(76,29,149,0.35)] border border-[rgba(139,92,246,0.3)] text-[#ddd6fe] text-[10px] font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Mobile Action Buttons with Accessible Min Height 42px */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2 border-t border-white/[0.08]">
                  {card.ctaLink && (
                    <a
                      href={card.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-violet-600/40 border border-violet-500/50 text-xs font-semibold text-white active:scale-95 transition-transform"
                    >
                      <span>{card.ctaText || 'Live Site'}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-violet-300" />
                    </a>
                  )}

                  {card.githubLink && (
                    <a
                      href={card.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-medium text-zinc-300 hover:text-white active:scale-95 transition-transform"
                    >
                      <Github className="w-3.5 h-3.5 text-zinc-400" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

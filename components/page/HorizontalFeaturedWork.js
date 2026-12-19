'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Square,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import { RecentProjects } from '@/data/RecentProjects';

const PROJECT_COUNT = RecentProjects.length;

function CaseStudyDialog({ project, onClose }) {
  const dialogRef = useRef(null);
  const [playGif, setPlayGif] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (project) {
      setPlayGif(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
    return undefined;
  }, [project]);

  // Progressive fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return undefined;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const handleClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    setPlayGif(false);
    onClose();
  }, [onClose]);

  const card = project?.card;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="case-study-title"
      onClose={handleClose}
      className="case-study-dialog m-auto w-[min(92dvw,760px)] max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#0b0817] border border-white/15 p-0 text-white shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
    >
      {project && card && (
        <div className="relative p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="min-w-0">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-400 mb-1.5">
                {project.title}
              </p>
              <h1
                id="case-study-title"
                className="text-xl sm:text-2xl md:text-3xl font-bold tracking-[-0.02em] text-white font-heading leading-tight"
              >
                {card.title}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-violet-200 mt-1">
                {card.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study"
              className="flex-shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.06] border border-white/12 text-zinc-200 hover:text-white hover:bg-white/[0.12] hover:border-violet-400/50 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#060112] border border-white/10 mb-6">
            {playGif && card.hoverGifUrl ? (
              <Image
                src={card.hoverGifUrl}
                alt={`${card.title} animated walkthrough`}
                fill
                unoptimized
                sizes="(max-width: 768px) 92dvw, 700px"
                className="object-cover object-top"
              />
            ) : (
              <Image
                src={card.src}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 92dvw, 700px"
                className="object-cover object-top"
              />
            )}

            {card.hoverGifUrl && (
              <button
                type="button"
                onClick={() => setPlayGif((p) => !p)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] rounded-full bg-black/75 hover:bg-black/90 backdrop-blur-md border border-white/20 text-xs font-mono text-white transition-colors cursor-pointer shadow-lg"
              >
                {playGif ? (
                  <>
                    <Square className="w-3 h-3 fill-violet-300 text-violet-300" aria-hidden="true" />
                    <span>Snapshot</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-violet-300 text-violet-300" aria-hidden="true" />
                    <span>Play preview</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="space-y-5">
            <div>
              <h2 className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-400 mb-2">
                Overview
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {card.overview || card.short}
              </p>
            </div>

            {card.tech && card.tech.length > 0 && (
              <div>
                <h2 className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-400 mb-2">
                  Built with
                </h2>
                <p className="text-xs sm:text-sm font-mono text-zinc-200 leading-relaxed">
                  {card.tech.join(' · ')}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-white/10">
              {card.ctaLink && (
                <a
                  href={card.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm transition-colors"
                >
                  <span>{card.ctaText || 'Visit Live Site'}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {card.githubLink && card.githubLink !== card.ctaLink && (
                <a
                  href={card.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span>Source code</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function HorizontalFeaturedWork() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const mobileTitleRef = useRef(null);
  const [scrollDistance, setScrollDistance] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [activeMobileGif, setActiveMobileGif] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const updateDistance = () => {
      const fullWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      setScrollDistance(Math.max(0, fullWidth - viewportWidth + 80));
    };

    updateDistance();
    const ro = new ResizeObserver(updateDistance);
    ro.observe(track);
    window.addEventListener('resize', updateDistance);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateDistance);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const idx = Math.min(
        PROJECT_COUNT - 1,
        Math.max(0, Math.round(v * (PROJECT_COUNT - 1)))
      );
      setActiveProjectIndex((prev) => (prev === idx ? prev : idx));
    });
  }, [scrollYProgress]);

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollDistance]);
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  const jumpToProject = useCallback((index) => {
    const container = containerRef.current;
    if (!container) return;
    const clamped = Math.min(PROJECT_COUNT - 1, Math.max(0, index));
    const maxScroll = container.offsetHeight - window.innerHeight;
    if (maxScroll <= 0) return;
    const targetY = container.offsetTop + (clamped / (PROJECT_COUNT - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  // Keyboard Left/Right navigation while horizontal deck is in view
  useEffect(() => {
    const onKeyDown = (e) => {
      if (selectedProject) return;
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const container = containerRef.current;
      if (!container || window.innerWidth < 1024) return;
      const rect = container.getBoundingClientRect();
      const inView = rect.top <= 40 && rect.bottom >= window.innerHeight - 40;
      if (!inView) return;

      e.preventDefault();
      jumpToProject(activeProjectIndex + (e.key === 'ArrowRight' ? 1 : -1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProjectIndex, jumpToProject, selectedProject]);

  // Underline finishes drawing cleanly across the full "recent works" phrase
  const { scrollYProgress: dockProgress } = useScroll({
    target: containerRef,
    offset: ['start 95%', 'start 25%'],
  });
  const desktopUnderlineDraw = useTransform(dockProgress, [0.1, 0.85], [0, 1]);
  const desktopStrokeDasharray = useTransform(desktopUnderlineDraw, (v) => `${v} 1`);
  const desktopUnderlineOpacity = useTransform(dockProgress, [0.05, 0.25], [0, 1]);

  const { scrollYProgress: mobileScroll } = useScroll({
    target: mobileTitleRef,
    offset: ['start 92%', 'center 50%'],
  });
  const mobileUnderlineDraw = useTransform(mobileScroll, [0.15, 0.9], [0, 1]);
  const mobileStrokeDasharray = useTransform(mobileUnderlineDraw, (v) => `${v} 1`);
  const mobileUnderlineOpacity = useTransform(mobileScroll, [0.1, 0.25], [0, 1]);

  return (
    <div className="relative w-full bg-[#060112] text-white">
      {/* ═════════════════════════════════════════════════════════════
          1. DESKTOP: PINNED HORIZONTAL SHOWCASE DECK (lg:block)
          ═════════════════════════════════════════════════════════════ */}
      <div
        ref={containerRef}
        className="hidden lg:block relative w-full h-[300dvh]"
      >
        <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex flex-col justify-between pt-16 xl:pt-20 pb-6 px-6 xl:px-12 select-none bg-[#060112]">
          {/* Subtle Ambient Depth */}
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[580px] h-[580px] bg-violet-600/[0.08] rounded-full blur-[150px]" />
            <div className="absolute top-1/3 right-1/4 w-[420px] h-[420px] bg-indigo-600/[0.07] rounded-full blur-[130px]" />
          </div>

          {/* Section Title — preserved generous spacing above the cards */}
          <div className="relative z-20 text-center select-none mb-10 xl:mb-14">
            <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent mb-4" />
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
              Projects
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-white leading-tight font-heading">
              Welcome to my{' '}
              <span className="relative inline-block">
                <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                  recent works
                </span>
                <span className="absolute left-0 -bottom-2 w-full block pointer-events-none">
                  <svg
                    viewBox="0 0 400 22"
                    fill="none"
                    preserveAspectRatio="none"
                    className="w-full h-3.5 overflow-visible"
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

          {/* Horizontal Project Track */}
          <div className="relative z-10 w-full flex-1 flex items-center my-auto pt-4 overflow-visible">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex items-center gap-24 xl:gap-36 pl-8 pr-28"
            >
              {RecentProjects.map((item, index) => {
                const card = item.card;
                const isHovered = hoveredIndex === index;

                return (
                  <article
                    key={item.id}
                    className="w-[88dvw] max-w-[1260px] shrink-0"
                  >
                    <div className="grid grid-cols-12 gap-10 xl:gap-16 items-center">
                      {/* Left: Clean Calm Obsidian Card */}
                      <div className="col-span-7 flex justify-end">
                        <div
                          onMouseEnter={() => setHoveredIndex(index)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          className="group relative w-full max-w-[605px] xl:max-w-[635px] rounded-2xl p-5 bg-[#0b0817]/90 border border-white/10 shadow-[0_24px_55px_rgba(0,0,0,0.7)] hover:border-violet-400/40 transition-colors duration-300"
                        >
                          {/* Media Frame — animated WebP lazy-mounted ONLY on hover */}
                          <button
                            type="button"
                            onClick={() => setSelectedProject(item)}
                            aria-label={`Open ${card.title} case study`}
                            className="relative block w-full h-[250px] xl:h-[280px] rounded-xl overflow-hidden bg-[#030007] border border-white/10 cursor-pointer text-left"
                          >
                            <Image
                              src={card.src}
                              alt={card.title}
                              fill
                              sizes="(max-width: 1200px) 60dvw, 680px"
                              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                              priority={index === 0}
                            />

                            {isHovered && card.hoverGifUrl && (
                              <Image
                                src={card.hoverGifUrl}
                                alt={`${card.title} live preview`}
                                fill
                                unoptimized
                                sizes="(max-width: 1200px) 60dvw, 680px"
                                className="object-cover object-top"
                              />
                            )}

                            {card.hoverGifUrl && !isHovered && (
                              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-mono text-zinc-200 inline-flex items-center gap-1.5">
                                <Play className="w-2.5 h-2.5 fill-violet-300 text-violet-300" aria-hidden="true" />
                                <span>Hover to preview</span>
                              </span>
                            )}
                          </button>

                          {/* Clean Card Footer — zero purple pill soup */}
                          <div className="pt-4">
                            <h3 className="text-xl xl:text-2xl font-bold tracking-[-0.02em] text-white font-heading">
                              {card.title}
                            </h3>

                            <p className="text-xs font-mono text-violet-200 mt-1 mb-2.5">
                              {card.description}
                            </p>

                            <p className="text-sm text-slate-300 leading-relaxed mb-3.5 line-clamp-2">
                              {card.short}
                            </p>

                            {card.tech && (
                              <p className="text-xs font-mono text-zinc-400 leading-relaxed mb-4 line-clamp-1">
                                {card.tech.join(' · ')}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-white/10">
                              {card.ctaLink && (
                                <a
                                  href={card.ctaLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full bg-white text-zinc-950 hover:bg-zinc-200 text-xs sm:text-sm font-semibold transition-colors active:scale-95"
                                >
                                  <span>{card.ctaText || 'Visit Live Site'}</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              )}

                              {card.githubLink && card.githubLink !== card.ctaLink && (
                                <a
                                  href={card.githubLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group/link inline-flex items-center gap-1 text-sm font-medium text-zinc-200 hover:text-white transition-colors"
                                >
                                  <span>Code</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-white transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
                                </a>
                              )}

                              <button
                                type="button"
                                onClick={() => setSelectedProject(item)}
                                className="group/cs inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer ml-auto"
                              >
                                <BookOpen className="w-3.5 h-3.5 text-zinc-400 group-hover/cs:text-violet-200" aria-hidden="true" />
                                <span>Case study</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Balanced Editorial Narrative Column */}
                      <div className="col-span-5 flex flex-col justify-center items-start space-y-4">
                        <span className="text-xs font-mono tracking-[0.2em] text-zinc-400 tabular-nums">
                          0{index + 1} / 0{PROJECT_COUNT}
                        </span>

                        <h3 className="text-2xl xl:text-3xl font-bold tracking-[-0.02em] text-white leading-tight font-heading">
                          {item.title}
                        </h3>

                        <div className="w-12 h-px bg-violet-400/70" aria-hidden="true" />

                        <p className="text-sm xl:text-[15px] text-slate-300 leading-relaxed max-w-sm">
                          {item.description}
                        </p>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(item)}
                          className="group/read mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-violet-200 hover:text-white transition-colors cursor-pointer"
                        >
                          <span>Read full overview</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/read:translate-x-1" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </div>

          {/* Interactive Deck Progress & Jump Bar */}
          <div className="relative z-20 flex items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => jumpToProject(activeProjectIndex - 1)}
              disabled={activeProjectIndex === 0}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 text-zinc-200 hover:text-white hover:border-violet-400/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#0b0817]/90 border border-white/10 backdrop-blur-md">
              <span className="text-[11px] font-mono text-zinc-200 tabular-nums">
                0{activeProjectIndex + 1}
              </span>
              <div className="relative w-28 h-1 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                <motion.div
                  style={{ scaleX: smoothScaleX, transformOrigin: '0% 50%' }}
                  className="absolute inset-0 bg-gradient-to-r from-violet-400 to-indigo-400 rounded-full"
                />
              </div>
              <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
                0{PROJECT_COUNT}
              </span>
              <div className="flex items-center gap-1.5 pl-2 border-l border-white/10">
                {RecentProjects.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToProject(idx)}
                    aria-label={`Jump to ${item.card.title}`}
                    aria-current={activeProjectIndex === idx ? 'true' : undefined}
                    className={`h-2 rounded-full transition-[width,background-color] duration-200 cursor-pointer ${
                      activeProjectIndex === idx
                        ? 'w-5 bg-violet-400'
                        : 'w-2 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => jumpToProject(activeProjectIndex + 1)}
              disabled={activeProjectIndex === PROJECT_COUNT - 1}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.04] border border-white/10 text-zinc-200 hover:text-white hover:border-violet-400/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════
          2. MOBILE: CLEAN LEFT-ALIGNED VERTICAL STACK (< lg)
          ═════════════════════════════════════════════════════════════ */}
      <div className="block lg:hidden w-full pt-20 pb-16 px-5 sm:px-8 bg-[#060112] text-white">
        <div ref={mobileTitleRef} className="text-center mb-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
            Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white font-heading leading-snug">
            Welcome to my{' '}
            <span className="relative inline-block">
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                recent works
              </span>
              <span className="absolute left-0 -bottom-2 w-full block pointer-events-none">
                <svg
                  viewBox="0 0 400 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-3 overflow-visible"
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

        <div className="flex flex-col gap-7 max-w-lg mx-auto">
          {RecentProjects.map((item, index) => {
            const card = item.card;
            const isGifActive = activeMobileGif === index;

            return (
              <article
                key={item.id}
                className="rounded-2xl p-4 sm:p-5 bg-[#0b0817]/90 border border-white/10 shadow-xl text-left"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                    {item.title}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
                    0{index + 1} / 0{PROJECT_COUNT}
                  </span>
                </div>

                {/* Tapping screenshot opens Case Study; Preview toggle plays WebP inline */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#030007] border border-white/10 mb-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    aria-label={`Open ${card.title} case study`}
                    className="relative block w-full h-full cursor-pointer"
                  >
                    {isGifActive && card.hoverGifUrl ? (
                      <Image
                        src={card.hoverGifUrl}
                        alt={`${card.title} animated preview`}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 92dvw, 500px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <Image
                        src={card.src}
                        alt={card.title}
                        fill
                        sizes="(max-width: 768px) 92dvw, 500px"
                        className="object-cover object-top"
                      />
                    )}
                  </button>

                  {card.hoverGifUrl && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMobileGif(isGifActive ? null : index);
                      }}
                      className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full text-[11px] font-mono font-medium bg-black/80 backdrop-blur-md border border-white/20 text-zinc-100 shadow-md cursor-pointer"
                    >
                      {isGifActive ? (
                        <>
                          <Square className="w-2.5 h-2.5 fill-violet-300 text-violet-300" aria-hidden="true" />
                          <span>Static</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-2.5 h-2.5 fill-violet-300 text-violet-300" aria-hidden="true" />
                          <span>Preview</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white tracking-[-0.02em] font-heading">
                  {card.title}
                </h3>
                <p className="text-xs text-violet-200 font-mono mt-0.5 mb-2">
                  {card.description}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mb-3">
                  {card.short}
                </p>

                {card.tech && (
                  <p className="text-[11px] font-mono text-zinc-400 leading-relaxed mb-4">
                    {card.tech.join(' · ')}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-white text-zinc-950 text-xs font-semibold active:scale-95 transition-transform cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Case Study</span>
                  </button>

                  {card.ctaLink && (
                    <a
                      href={card.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 hover:text-white"
                    >
                      <span>{card.ctaText === 'View Repository' ? 'GitHub' : 'Live'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    </a>
                  )}

                  {card.githubLink && card.githubLink !== card.ctaLink && (
                    <a
                      href={card.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 hover:text-white"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CaseStudyDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Square,
  BookOpen,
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

  // Progressive fallback for browsers without native <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if ('closedBy' in HTMLDialogElement.prototype) return undefined;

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
      className="case-study-dialog m-auto w-[min(92dvw,760px)] max-h-[88dvh] overflow-y-auto rounded-3xl bg-[#0c071b] border border-violet-400/30 p-0 text-white shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_50px_rgba(139,92,246,0.2)]"
    >
      {project && card && (
        <div className="relative p-5 sm:p-7">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="min-w-0">
              <span className="inline-block text-[11px] font-mono uppercase tracking-[0.18em] text-violet-300 font-semibold mb-1.5">
                {project.title}
              </span>
              <h1
                id="case-study-title"
                className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white font-heading leading-tight"
              >
                {card.title}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-violet-200/90 mt-1">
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

          {/* Interactive Media Preview — GIF loads ONLY when user clicks Play */}
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#060112] border border-white/10 mb-5">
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
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[36px] rounded-full bg-black/75 hover:bg-black/90 backdrop-blur-md border border-violet-400/40 text-xs font-mono text-white transition-colors cursor-pointer shadow-lg"
              >
                {playGif ? (
                  <>
                    <Square className="w-3 h-3 fill-violet-300 text-violet-300" />
                    <span>Show snapshot</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-violet-300 text-violet-300" />
                    <span>Play demo preview</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Full Overview Narrative */}
          <div className="space-y-4">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-400 mb-2">
                Overview &amp; Outcome
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {card.overview || card.short}
              </p>
            </div>

            {card.tech && card.tech.length > 0 && (
              <div>
                <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-400 mb-2">
                  Built With
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {card.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-violet-950/60 border border-violet-400/30 text-violet-100 text-xs font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              {card.ctaLink && (
                <a
                  href={card.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm transition-colors"
                >
                  <span>{card.ctaText || 'Visit Live Site'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {card.githubLink && card.githubLink !== card.ctaLink && (
                <a
                  href={card.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-white/[0.06] border border-white/12 hover:bg-white/[0.12] hover:border-white/25 text-white font-medium text-sm transition-colors"
                >
                  <Github className="w-4 h-4 text-zinc-300" />
                  <span>Source Code</span>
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

  // Measure horizontal scroll track accurately with ResizeObserver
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

  // Update active slide indicator only when index actually changes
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

  // Jump cleanly to any project card in the pinned horizontal deck
  const jumpToProject = useCallback((index) => {
    const container = containerRef.current;
    if (!container) return;
    const clamped = Math.min(PROJECT_COUNT - 1, Math.max(0, index));
    const maxScroll = container.offsetHeight - window.innerHeight;
    if (maxScroll <= 0) return;
    const targetY = container.offsetTop + (clamped / (PROJECT_COUNT - 1)) * maxScroll;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  // Desktop underline reveal
  const { scrollYProgress: dockProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'start start'],
  });
  const desktopUnderlineDraw = useTransform(dockProgress, [0.35, 0.95], [0, 1]);
  const desktopStrokeDasharray = useTransform(desktopUnderlineDraw, (v) => `${v} 1`);
  const desktopUnderlineOpacity = useTransform(dockProgress, [0.25, 0.4], [0, 1]);

  // Mobile underline reveal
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
          {/* Ambient Cosmic Lighting */}
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[140px]" />
            <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[120px]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_1px,transparent_1px),radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.08)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40" />
          </div>

          {/* Section Title */}
          <div className="relative z-20 text-center select-none mb-10 xl:mb-14">
            <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent mb-3" />
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-tight font-heading">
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
                    className="w-[88dvw] max-w-[1280px] shrink-0"
                  >
                    <div className="grid grid-cols-12 gap-8 xl:gap-14 items-center">
                      {/* Left: Project Card */}
                      <div className="col-span-7 flex justify-end">
                        <div
                          onMouseEnter={() => setHoveredIndex(index)}
                          onMouseLeave={() => setHoveredIndex(null)}
                          className="group relative w-full max-w-[605px] xl:max-w-[635px] rounded-3xl p-5 sm:p-6 bg-[#120c26]/80 backdrop-blur-xl border border-violet-400/25 shadow-[0_25px_45px_-10px_rgba(0,0,0,0.85),0_0_24px_rgba(124,58,237,0.16)] hover:border-violet-400/55 transition-[border-color,box-shadow] duration-300"
                        >
                          {/* Media Screen — Hover GIF is lazy-mounted ONLY while hovered (saves 16.5 MB!) */}
                          <div className="relative w-full h-[260px] xl:h-[290px] rounded-2xl overflow-hidden bg-[#0b0817] border border-white/10 shadow-inner">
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

                            {/* Index Badge */}
                            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono text-zinc-200 flex items-center gap-1 shadow-md">
                              <Sparkles className="w-2.5 h-2.5 text-violet-300" aria-hidden="true" />
                              <span>0{index + 1}</span>
                            </div>

                            {/* Subtle live preview hint on cards that have a GIF */}
                            {card.hoverGifUrl && !isHovered && (
                              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[10px] font-mono text-zinc-200 flex items-center gap-1.5">
                                <Play className="w-2.5 h-2.5 fill-violet-300 text-violet-300" aria-hidden="true" />
                                <span>Hover to preview</span>
                              </div>
                            )}
                          </div>

                          {/* Card Typography & Actions */}
                          <div className="pt-4">
                            <h3 className="text-xl xl:text-2xl font-bold text-white group-hover:text-violet-200 transition-colors font-heading">
                              {card.title}
                            </h3>

                            <p className="text-xs sm:text-sm font-medium text-[#c4b5fd] mt-0.5 mb-2 font-mono">
                              {card.description}
                            </p>

                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3.5 line-clamp-2">
                              {card.short}
                            </p>

                            {card.tech && (
                              <div className="flex flex-wrap gap-1.5 mb-4">
                                {card.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="px-2.5 py-0.5 rounded-full bg-violet-950/60 border border-violet-400/30 text-violet-100 text-[11px] font-mono font-medium"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/10">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(item)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 text-xs sm:text-sm font-semibold transition-colors active:scale-95 cursor-pointer"
                              >
                                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Case Study</span>
                              </button>

                              {card.ctaLink && (
                                <a
                                  href={card.ctaLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-xl bg-violet-600/30 border border-violet-400/40 hover:bg-violet-600/45 hover:border-violet-300 text-xs sm:text-sm font-semibold text-white transition-[background-color,border-color,transform] active:scale-95"
                                >
                                  <span>{card.ctaText || 'Visit Live Site'}</span>
                                  <ExternalLink className="w-3.5 h-3.5 text-violet-200" aria-hidden="true" />
                                </a>
                              )}

                              {card.githubLink && card.githubLink !== card.ctaLink && (
                                <a
                                  href={card.githubLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-xl bg-white/[0.05] border border-white/12 hover:bg-white/[0.1] hover:border-white/25 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-[background-color,border-color,color,transform] active:scale-95"
                                >
                                  <Github className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
                                  <span>Code</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Category Narrative Block */}
                      <div className="col-span-5 flex flex-col justify-center space-y-3.5 pl-2">
                        <span className="text-xs font-mono tracking-widest text-violet-300 uppercase font-semibold">
                          0{index + 1} / 0{PROJECT_COUNT}
                        </span>

                        <h3 className="text-2xl xl:text-3xl font-bold text-white leading-tight font-heading">
                          {item.title}
                        </h3>

                        <div className="w-14 h-[2.5px] rounded-full bg-gradient-to-r from-[#a855f7] to-[#6366f1] shadow-[0_0_10px_rgba(168,85,247,0.5)]" />

                        <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                          {item.description}
                        </p>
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
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.05] border border-white/12 text-zinc-200 hover:text-white hover:border-violet-400/50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#0b0817]/85 border border-white/10 backdrop-blur-md">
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
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.05] border border-white/12 text-zinc-200 hover:text-white hover:border-violet-400/50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════
          2. MOBILE: NATURAL VERTICAL STACK (< lg)
          ═════════════════════════════════════════════════════════════ */}
      <div className="block lg:hidden w-full min-h-[100dvh] pt-16 pb-20 px-4 sm:px-6 bg-[#060112] text-white">
        <div ref={mobileTitleRef} className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-heading leading-snug">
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

        <div className="flex flex-col gap-7 max-w-[92dvw] sm:max-w-lg mx-auto">
          {RecentProjects.map((item, index) => {
            const card = item.card;
            const isGifActive = activeMobileGif === index;

            return (
              <article
                key={item.id}
                className="rounded-2xl p-5 bg-[#120c26]/85 border border-violet-400/25 shadow-xl"
              >
                <div className="mb-3 text-center sm:text-left">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-violet-300 font-semibold">
                    0{index + 1} · {item.title}
                  </span>
                  <div className="w-10 h-[2px] rounded-full bg-gradient-to-r from-[#a855f7] to-[#6366f1] mt-1.5 mb-2 mx-auto sm:mx-0" />
                </div>

                {/* Media Preview — GIF lazy-mounted ONLY when user taps toggle */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#0b0817] border border-white/10 mb-4">
                  {isGifActive && card.hoverGifUrl ? (
                    <Image
                      src={card.hoverGifUrl}
                      alt={`${card.title} animated preview`}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 90dvw, 500px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 90dvw, 500px"
                      className="object-cover object-top"
                    />
                  )}

                  {card.hoverGifUrl && (
                    <button
                      type="button"
                      onClick={() => setActiveMobileGif(isGifActive ? null : index)}
                      className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full text-[11px] font-mono font-medium bg-black/75 backdrop-blur-md border border-violet-400/40 text-violet-100 shadow-md cursor-pointer"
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

                <h3 className="text-base sm:text-lg font-bold text-white mb-1 font-heading text-center sm:text-left">
                  {card.title}
                </h3>
                <p className="text-xs text-[#c4b5fd] font-mono mb-2 text-center sm:text-left">
                  {card.description}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 text-center sm:text-left">
                  {card.short}
                </p>

                {card.tech && (
                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mb-5">
                    {card.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full bg-violet-950/60 border border-violet-400/30 text-violet-100 text-[11px] font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-white text-zinc-950 text-xs font-semibold active:scale-95 transition-transform cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Case Study</span>
                  </button>

                  {card.ctaLink && (
                    <a
                      href={card.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-violet-600/35 border border-violet-400/45 text-xs font-semibold text-white active:scale-95 transition-transform"
                    >
                      <span>{card.ctaText || 'Live Site'}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-violet-200" aria-hidden="true" />
                    </a>
                  )}

                  {card.githubLink && card.githubLink !== card.ctaLink && (
                    <a
                      href={card.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-white/[0.05] border border-white/12 text-xs font-medium text-zinc-200 hover:text-white active:scale-95 transition-transform"
                    >
                      <Github className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Native Accessible Case Study Dialog */}
      <CaseStudyDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

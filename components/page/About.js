'use client';

import React, { useState, useRef, useMemo } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { Layers, Cpu, Compass, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

const TAB_ORDER = ['systems', 'ai', 'craft'];

export default function About() {
  const [activeTab, setActiveTab] = useState('systems');
  const tabRefs = useRef({});
  const prefersReducedMotion = useReducedMotion();

  // 3D Card Tilt Physics (disabled automatically for reduced motion)
  const tiltCardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 260 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], ['-7deg', '7deg']);
  const glareX = useTransform(smoothMouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(smoothMouseY, [-0.5, 0.5], ['0%', '100%']);
  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${glareX} ${glareY}, rgba(255,255,255,0.16), transparent 70%)`;

  const handleCardMouseMove = (e) => {
    if (prefersReducedMotion || !tiltCardRef.current) return;
    const rect = tiltCardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const pillars = useMemo(
    () => ({
      systems: {
        ...PORTFOLIO.aboutPillars.systems,
        shortLabel: 'Systems',
        icon: <Layers className="w-4 h-4" aria-hidden="true" />,
      },
      ai: {
        ...PORTFOLIO.aboutPillars.ai,
        shortLabel: 'AI & ML',
        icon: <Cpu className="w-4 h-4" aria-hidden="true" />,
      },
      craft: {
        ...PORTFOLIO.aboutPillars.craft,
        shortLabel: 'UX Craft',
        icon: <Compass className="w-4 h-4" aria-hidden="true" />,
      },
    }),
    []
  );

  // Scannable verified highlights derived directly from portfolio data
  const highlights = useMemo(
    () => [
      { value: `0${PORTFOLIO.projects.length}`, label: 'Shipped Projects' },
      { value: '96%', label: 'CNN Accuracy' },
      { value: '1st', label: "Turing's Playground" },
      { value: `${Object.keys(PORTFOLIO.techStack).length}`, label: 'Core Technologies' },
    ],
    []
  );

  const selectTab = (id, shouldFocus = false) => {
    setActiveTab(id);
    const el = tabRefs.current[id];
    if (el) {
      if (shouldFocus) el.focus();
      el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
  };

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TAB_ORDER.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TAB_ORDER.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectTab(TAB_ORDER[nextIdx], true);
    }
  };

  const currentPillar = pillars[activeTab];

  return (
    <section className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-12 flex items-center justify-center bg-[#060112] text-white overflow-hidden">
      {/* Ambient background glows */}
      <div aria-hidden="true" className="absolute top-1/4 -left-20 w-[480px] h-[480px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-1/4 -right-20 w-[480px] h-[480px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: 3D Interactive Portrait Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center [perspective:1200px]"
          >
            <motion.div
              ref={tiltCardRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: 'preserve-3d' }
              }
              className="relative group w-full max-w-xs sm:max-w-md aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(139,92,246,0.22)]"
            >
              <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#0b0817]">
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-full z-30 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                    style={{ background: glareBackground }}
                  />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-transparent to-indigo-500/10 opacity-70 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"
                />

                <Image
                  src="/coder.webp"
                  alt="Nikhil Yadav — Full-Stack and Multi-Agent AI Engineer"
                  fill
                  sizes="(max-width: 768px) 90dvw, 420px"
                  className="object-cover object-center grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.04] transition-[filter,transform] duration-700 ease-out"
                  priority
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060112] via-transparent to-transparent opacity-90"
                />

                <div
                  style={prefersReducedMotion ? undefined : { transform: 'translateZ(36px)' }}
                  className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0b0817]/85 border border-white/15 backdrop-blur-md shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
                  <span className="text-[11px] font-mono tracking-wider text-zinc-100 uppercase font-medium">
                    Full Stack · AI
                  </span>
                </div>

                <div
                  style={prefersReducedMotion ? undefined : { transform: 'translateZ(32px)' }}
                  className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between p-3 rounded-2xl bg-[#0b0817]/90 border border-white/15 backdrop-blur-md shadow-xl"
                >
                  <span className="flex items-center gap-2 text-xs font-mono text-zinc-200">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    <span>Available for Roles</span>
                  </span>
                  <span className="text-[11px] font-mono text-zinc-300 tracking-wider">
                    PRAYAGRAJ, IN
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Highlights + Accessible Focus Pillar Tabs */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left justify-center space-y-6"
          >
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] text-violet-300 bg-violet-950/50 border border-violet-500/30">
                About Me
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-[2.85rem] font-bold tracking-tight text-white leading-[1.15] font-heading">
              Architecting Reliable Systems with{' '}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                Engineering Precision
              </span>
            </h2>

            {/* Scannable Verified Highlight Strip */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-[#120c26]/65 border border-white/10 px-3.5 py-3 text-center lg:text-left"
                >
                  <dt className="text-[11px] font-mono text-zinc-400 leading-snug">
                    {item.label}
                  </dt>
                  <dd className="text-xl sm:text-2xl font-bold font-heading text-white mt-0.5 tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Accessible Single-Row WAI-ARIA Tablist */}
            <div className="w-full flex justify-center lg:justify-start">
              <div
                role="tablist"
                aria-label="Engineering focus areas"
                className="no-scrollbar inline-flex flex-nowrap p-1 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md gap-1 max-w-full overflow-x-auto"
              >
                {TAB_ORDER.map((id, idx) => {
                  const p = pillars[id];
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      ref={(el) => {
                        tabRefs.current[id] = el;
                      }}
                      id={`about-tab-${id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectTab(id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`relative flex-none flex items-center gap-2 px-3.5 sm:px-4 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="about-pillar-pill"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-xl bg-violet-600/28 border border-violet-400/45 shadow-inner"
                          transition={{
                            type: 'spring',
                            stiffness: 320,
                            damping: 32,
                          }}
                        />
                      )}
                      <span
                        className={`relative z-10 transition-colors duration-200 ${
                          isActive ? 'text-violet-300' : 'text-zinc-400'
                        }`}
                      >
                        {p.icon}
                      </span>
                      <span className="relative z-10 sm:hidden">{p.shortLabel}</span>
                      <span className="relative z-10 hidden sm:inline">{p.title}</span>
                      {/* Non-color active indicator bar (WCAG 1.4.1 / forced colors safe) */}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 bottom-0 border-b-2 border-violet-300 z-10"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Tab Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                role="tabpanel"
                aria-labelledby={`about-tab-${activeTab}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4 w-full rounded-xl"
              >
                <p className="text-sm sm:text-base font-medium text-violet-200 italic text-center lg:text-left">
                  &ldquo;{currentPillar.tagline}&rdquo;
                </p>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed text-center lg:text-left">
                  {currentPillar.description}
                </p>

                <div className="pt-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-2.5 text-center lg:text-left">
                    Key Competencies
                  </span>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                    {currentPillar.skills.map((skill, idx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: idx * 0.025,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="px-3 py-1 rounded-lg text-xs font-mono font-medium text-zinc-200 bg-white/[0.04] border border-white/10 hover:border-violet-400/50 hover:bg-violet-950/40 hover:text-white transition-[background-color,border-color,color] duration-200 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

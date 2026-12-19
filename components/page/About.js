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
import { PORTFOLIO } from '@/data/portfolio';

const TAB_ORDER = ['systems', 'ai', 'craft'];

export default function About() {
  const [activeTab, setActiveTab] = useState('systems');
  const tabRefs = useRef({});
  const prefersReducedMotion = useReducedMotion();

  // Subtle 3D tilt on portrait card (disabled for reduced motion)
  const tiltCardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 260 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], ['-6deg', '6deg']);
  const glareX = useTransform(smoothMouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(smoothMouseY, [-0.5, 0.5], ['0%', '100%']);
  const glareBackground = useMotionTemplate`radial-gradient(360px circle at ${glareX} ${glareY}, rgba(255,255,255,0.12), transparent 70%)`;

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

  // Single-line, baseline-aligned facts (no wrapped labels!)
  const facts = useMemo(
    () => [
      { value: `0${PORTFOLIO.projects.length}`, label: 'Projects' },
      { value: '96%', label: 'CNN accuracy' },
      { value: '1st', label: 'ML hackathon' },
      { value: `${Object.keys(PORTFOLIO.techStack).length}`, label: 'Tools' },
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

  const currentPillar = PORTFOLIO.aboutPillars[activeTab];

  return (
    <section className="relative w-full py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#060112] text-white overflow-hidden">
      {/* Subtle single ambient depth glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 w-[520px] h-[520px] bg-violet-600/[0.07] rounded-full blur-[160px] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start lg:items-center">
          {/* Left Column: Unobstructed Artwork Frame + Quiet Caption (aligned to one spine) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start lg:items-stretch [perspective:1200px]"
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
              className="relative group w-full max-w-[300px] sm:max-w-sm lg:max-w-md aspect-[4/5] rounded-2xl overflow-hidden bg-[#0b0817] ring-1 ring-inset ring-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
            >
              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-full z-20 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{ background: glareBackground }}
                />
              )}
              <Image
                src="/coder.webp"
                alt="Nikhil Yadav — Full-Stack and Multi-Agent AI Engineer"
                fill
                sizes="(max-width: 768px) 88dvw, 420px"
                className="object-cover object-center grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.03] transition-[filter,transform] duration-700 ease-out"
                priority
              />
            </motion.div>

            {/* Clean caption underneath the image instead of overlapping pills */}
            <div className="w-full max-w-[300px] sm:max-w-sm lg:max-w-md flex items-center justify-between pt-3.5 text-xs font-mono text-zinc-400">
              <span className="text-zinc-200">{PORTFOLIO.personal.name}</span>
              <span>{PORTFOLIO.personal.location}</span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Intro + Hairline Stats + Underline Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-8"
          >
            {/* Plain eyebrow — no pill wrapper */}
            <div className="space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                About
              </p>

              <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-[-0.03em] text-white leading-[1.12] font-heading max-w-xl">
                A bit about me and{' '}
                <span className="font-serif italic font-normal text-violet-200">
                  what I build.
                </span>
              </h2>
            </div>

            {/* Baseline-aligned hairline metrics (no cookie-cutter boxes) */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 w-full py-5 border-y border-white/10">
              {facts.map((item) => (
                <div key={item.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-xs font-mono text-zinc-400 whitespace-nowrap">
                    {item.label}
                  </dt>
                  <dd className="text-2xl sm:text-3xl font-bold font-heading tracking-tight text-white tabular-nums leading-none">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Minimal underline tab bar (clean, zero pill-inside-pill bloat) */}
            <div className="w-full">
              <div
                role="tablist"
                aria-label="Engineering focus areas"
                className="no-scrollbar flex flex-nowrap gap-6 sm:gap-8 border-b border-white/10 overflow-x-auto [mask-image:linear-gradient(to_right,black_88%,transparent)] sm:[mask-image:none]"
              >
                {TAB_ORDER.map((id, idx) => {
                  const p = PORTFOLIO.aboutPillars[id];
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
                      className={`relative flex-none pb-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <span>{p.title}</span>
                      {isActive && (
                        <motion.span
                          layoutId="about-tab-underline"
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-px border-b-2 border-violet-300"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Single direct, grounded paragraph + plain tool list */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  role="tabpanel"
                  aria-labelledby={`about-tab-${activeTab}`}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-5 space-y-5"
                >
                  <p className="text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-xl">
                    {currentPillar.description}
                  </p>

                  <div className="space-y-2">
                    <span className="text-xs font-mono text-zinc-400 block">
                      Core tools
                    </span>
                    <p className="text-xs sm:text-sm font-mono text-zinc-200 leading-relaxed">
                      {currentPillar.skills.join(' · ')}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

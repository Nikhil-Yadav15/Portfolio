'use client';

import React, { useState, useMemo, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useNav } from '@/components/contexts/NavigationContext';

const TECH_DATABASE = PORTFOLIO.techStack;

const GROUPS = [
  {
    id: 'ai',
    label: 'AI & ML',
    heading: 'AI & Multi-Agent',
    keys: ['langgraph', 'langchain', 'tensorflow', 'keras', 'opencv', 'pandas', 'numpy'],
  },
  {
    id: 'web',
    label: 'Frontend',
    heading: 'Frontend & Web',
    keys: ['nextjs', 'react', 'vite', 'tailwind', 'javascript', 'html5', 'css3'],
  },
  {
    id: 'backend',
    label: 'Backend',
    heading: 'Backend & Data',
    keys: ['python', 'fastapi', 'mongodb', 'mongoose', 'mysql', 'cloudinary'],
  },
  {
    id: 'systems',
    label: 'Systems',
    heading: 'Systems & DevOps',
    keys: ['docker', 'git', 'github', 'cpp', 'csharp', 'unity'],
  },
];

const ALL_KEYS = GROUPS.flatMap((g) => g.keys);

const FILTERS = [
  { id: 'all', label: 'All', count: ALL_KEYS.length },
  ...GROUPS.map((g) => ({ id: g.id, label: g.label, count: g.keys.length })),
];

function TechIcon({ tech, size = 16 }) {
  if (tech.iconType === 'custom') {
    return (
      <Image
        src={tech.iconSrc}
        alt=""
        width={size}
        height={size}
        className="object-contain shrink-0"
        style={{ width: size, height: size }}
        unoptimized
      />
    );
  }
  const Icon = tech.Icon;
  return (
    <Icon
      className="shrink-0"
      style={{ width: size, height: size, color: tech.color }}
      aria-hidden="true"
    />
  );
}

/**
 * Find matching featured project (if mentioned inside projectLinkage)
 * so the Inspector can offer a real contextual link.
 */
function findLinkedProject(linkage = '') {
  const lower = linkage.toLowerCase();
  return PORTFOLIO.projects.find((p) => {
    const firstWord = p.title.split(/[–-]/)[0].trim().toLowerCase();
    return lower.includes(p.id.toLowerCase()) || (firstWord.length > 3 && lower.includes(firstWord));
  });
}

export default function TechStack() {
  const { setToNavigate } = useNav();
  const titleRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedKey, setSelectedKey] = useState('langgraph');

  const { scrollYProgress: techScroll } = useScroll({
    target: titleRef,
    offset: ['start 92%', 'center 50%'],
  });
  const techUnderlineDraw = useTransform(techScroll, [0.15, 0.9], [0, 1]);
  const techStrokeDasharray = useTransform(techUnderlineDraw, (v) => `${v} 1`);
  const techUnderlineOpacity = useTransform(techScroll, [0.1, 0.25], [0, 1]);

  const visibleKeys = useMemo(() => {
    if (activeCategory === 'all') return ALL_KEYS;
    return GROUPS.find((g) => g.id === activeCategory)?.keys ?? ALL_KEYS;
  }, [activeCategory]);

  const visibleGroups = useMemo(() => {
    if (activeCategory === 'all') return GROUPS;
    return GROUPS.filter((g) => g.id === activeCategory);
  }, [activeCategory]);

  // Keep selected tool inside active filter list
  const effectiveKey = visibleKeys.includes(selectedKey) ? selectedKey : visibleKeys[0];
  const selectedTech = TECH_DATABASE[effectiveKey] ?? TECH_DATABASE.langgraph;
  const selectedIndex = visibleKeys.indexOf(effectiveKey);
  const linkedProject = useMemo(
    () => findLinkedProject(selectedTech.projectLinkage),
    [selectedTech.projectLinkage]
  );

  const handleCategoryChange = useCallback((id) => {
    setActiveCategory(id);
    const nextKeys =
      id === 'all' ? ALL_KEYS : GROUPS.find((g) => g.id === id)?.keys ?? ALL_KEYS;
    setSelectedKey((curr) => (nextKeys.includes(curr) ? curr : nextKeys[0]));
  }, []);

  const stepTool = useCallback(
    (delta) => {
      const nextIdx = (selectedIndex + delta + visibleKeys.length) % visibleKeys.length;
      setSelectedKey(visibleKeys[nextIdx]);
    },
    [selectedIndex, visibleKeys]
  );

  return (
    <section className="relative w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[#060112] text-white overflow-x-clip">
      {/* One quiet ambient wash for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 w-[520px] h-[520px] bg-violet-600/[0.06] rounded-full blur-[160px]"
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        {/* ── Centered Editorial Header with Signature Hand-Drawn SVG Underline ── */}
        <div ref={titleRef} className="relative z-20 text-center select-none mb-9 sm:mb-11">
          <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent mb-4" />
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-3">
            Stack
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-white leading-tight font-heading">
            My{' '}
            <span className="relative inline-block">
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                tech stack
              </span>
              <span className="absolute left-0 -bottom-2 sm:-bottom-2.5 w-full block pointer-events-none">
                <svg
                  viewBox="0 0 400 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-3 sm:h-3.5 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="tech-stack-underline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="50%" stopColor="#c084fc" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M4 14c40-10 70 6 112 2s64-12 104-6 62 10 96 4 52-8 80-4"
                    stroke="url(#tech-stack-underline-grad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDashoffset={0}
                    style={{
                      strokeDasharray: techStrokeDasharray,
                      opacity: techUnderlineOpacity,
                      filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.75))',
                    }}
                  />
                </svg>
              </span>
            </span>
          </h2>
          <p className="mt-5 text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
            Select any tool to see what I use it for and where it ships.
          </p>
        </div>

        {/* ── Minimal Underline Filter Bar (centered, no pill boxes) ── */}
        <div
          role="group"
          aria-label="Filter stack by discipline"
          className="no-scrollbar flex flex-nowrap items-center justify-start sm:justify-center gap-6 sm:gap-8 border-b border-white/10 mb-8 sm:mb-10 overflow-x-auto"
        >
          {FILTERS.map((f) => {
            const isActive = activeCategory === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(f.id)}
                className={`relative flex-none inline-flex items-baseline gap-1.5 pb-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <span>{f.label}</span>
                <span className="text-[11px] font-mono tabular-nums text-zinc-400">
                  {f.count}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="stack-filter-underline"
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px border-b-2 border-violet-300"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ── Two-Column Index (Left) + Sticky Inspector (Right) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* RIGHT FIRST ON MOBILE, STICKY RIGHT ON DESKTOP: Live Inspector */}
          <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28">
            <div
              aria-live="polite"
              className="relative rounded-2xl bg-[#0b0719]/90 border border-white/10 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
            >
              {/* Razor-thin top accent line in the selected tool's WCAG-safe color */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full transition-colors duration-300"
                style={{
                  background: `linear-gradient(90deg, transparent, ${selectedTech.color}, transparent)`,
                }}
              />

              <div className="p-6 sm:p-7">
                {/* Inspector Top Meta & Prev/Next Controls */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-400">
                    {selectedTech.categoryLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-zinc-400 tabular-nums mr-1">
                      {String(selectedIndex + 1).padStart(2, '0')} / {String(visibleKeys.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepTool(-1)}
                      aria-label="Previous tool"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepTool(1)}
                      aria-label="Next tool"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Animated Tool Details */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedTech.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                        <TechIcon tech={selectedTech} size={24} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-heading leading-tight">
                          {selectedTech.name}
                        </h3>
                        <p
                          className="text-xs font-mono mt-0.5 truncate"
                          style={{ color: selectedTech.color }}
                        >
                          {selectedTech.tag}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                      {selectedTech.description}
                    </p>

                    <div className="pt-5 border-t border-white/10 space-y-2">
                      <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-400 block">
                        Where I used it
                      </span>
                      <p className="text-sm text-zinc-100 leading-relaxed">
                        {selectedTech.projectLinkage}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <a
                        href={selectedTech.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-violet-200 transition-colors underline decoration-white/25 underline-offset-4 hover:decoration-violet-300"
                      >
                        <span>Official docs</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-violet-200 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </a>

                      {linkedProject && (
                        <button
                          type="button"
                          onClick={() => setToNavigate('projects')}
                          className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                        >
                          <span>See {linkedProject.title.split(/[–-]/)[0].trim()}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* LEFT: Clean Hairline-Ruled Typographic Index (Zero Nested Bento Boxes!) */}
          <div className="order-2 lg:order-1 lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
              >
                {/* Discipline Label */}
                <div className="sm:col-span-4 flex sm:flex-col items-baseline justify-between sm:justify-start gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      handleCategoryChange(activeCategory === group.id ? 'all' : group.id)
                    }
                    className="text-left text-sm font-semibold text-white hover:text-violet-200 transition-colors cursor-pointer font-heading"
                  >
                    {group.heading}
                  </button>
                  <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
                    {group.keys.length} tools
                  </span>
                </div>

                {/* Clean Open Interactive Tool List */}
                <ul className="sm:col-span-8 flex flex-wrap gap-x-2 gap-y-2">
                  {group.keys.map((key) => {
                    const tech = TECH_DATABASE[key];
                    if (!tech) return null;
                    const isSelected = effectiveKey === key;

                    return (
                      <li key={key}>
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onMouseEnter={() => setSelectedKey(key)}
                          onFocus={() => setSelectedKey(key)}
                          onClick={() => setSelectedKey(key)}
                          className={`group relative inline-flex items-center gap-2.5 px-3 py-2 min-h-[40px] rounded-lg text-sm transition-[background-color,color] duration-150 cursor-pointer ${
                            isSelected
                              ? 'bg-white/[0.08] text-white font-medium'
                              : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <TechIcon tech={tech} size={17} />
                          <span className="font-sans tracking-[-0.01em]">{tech.name}</span>
                          {/* Active underline bar in tool's WCAG-safe accent */}
                          {isSelected && (
                            <motion.span
                              layoutId="stack-tool-indicator"
                              aria-hidden="true"
                              className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full"
                              style={{ backgroundColor: tech.color }}
                              transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

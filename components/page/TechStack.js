'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Database,
  Wrench,
  ArrowUpRight,
} from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

const TECH_DATABASE = PORTFOLIO.techStack;

const AI_KEYS = ['langgraph', 'langchain', 'tensorflow', 'keras', 'opencv', 'pandas', 'numpy'];
const WEB_KEYS = ['nextjs', 'react', 'vite', 'tailwind', 'javascript', 'html5', 'css3'];
const BACKEND_KEYS = ['python', 'fastapi', 'mongodb', 'mongoose', 'mysql', 'cloudinary'];
const SYSTEMS_KEYS = ['docker', 'git', 'github', 'cpp', 'csharp', 'unity'];

const CATEGORIES = [
  { id: 'all', label: 'All', icon: Sparkles },
  { id: 'ai', label: 'AI & Multi-Agent', icon: Cpu },
  { id: 'web', label: 'Frontend & Web', icon: Layers },
  { id: 'backend', label: 'Backend & Data', icon: Database },
  { id: 'systems', label: 'Systems & DevOps', icon: Wrench },
];

/**
 * SpotlightCard
 * Zero-re-render cursor spotlight using CSS custom properties (--mx, --my).
 */
function SpotlightCard({ children, className = '', spotColor = 'rgba(168, 85, 247, 0.14)' }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={{ '--spot-color': spotColor }}
      className={`spotlight-surface relative rounded-3xl border border-white/10 bg-[#0c081e]/78 backdrop-blur-xl transition-colors duration-300 hover:border-white/20 overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTech, setSelectedTech] = useState(TECH_DATABASE.langgraph);
  const titleRef = useRef(null);

  const { scrollYProgress: techScroll } = useScroll({
    target: titleRef,
    offset: ['start 92%', 'center 50%'],
  });
  const techUnderlineDraw = useTransform(techScroll, [0.15, 0.9], [0, 1]);
  const techStrokeDasharray = useTransform(techUnderlineDraw, (v) => `${v} 1`);
  const techUnderlineOpacity = useTransform(techScroll, [0.1, 0.25], [0, 1]);

  const renderPill = (key) => {
    const tech = TECH_DATABASE[key];
    if (!tech) return null;

    const isMatchCategory = activeCategory === 'all' || tech.category === activeCategory;
    const isSelected = selectedTech.id === tech.id;

    return (
      <button
        key={key}
        type="button"
        onMouseEnter={() => setSelectedTech(tech)}
        onFocus={() => setSelectedTech(tech)}
        onClick={() => setSelectedTech(tech)}
        aria-pressed={isSelected}
        className={`group/pill relative flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-xl border transition-[opacity,transform,background-color,border-color,box-shadow] duration-200 cursor-pointer ${
          isMatchCategory ? 'opacity-100 scale-100' : 'opacity-35 scale-95'
        } ${
          isSelected
            ? 'bg-violet-950/85 border-violet-300/75 text-white'
            : 'bg-white/[0.04] border-white/10 text-zinc-200 hover:border-violet-400/50 hover:bg-white/[0.08]'
        }`}
        style={
          isSelected
            ? { boxShadow: `0 0 18px ${tech.color}30, inset 0 0 10px ${tech.color}18` }
            : undefined
        }
      >
        <span className="relative w-4 h-4 flex-shrink-0 flex items-center justify-center transition-transform duration-200 group-hover/pill:scale-110">
          {tech.iconType === 'custom' ? (
            <Image
              src={tech.iconSrc}
              alt=""
              width={16}
              height={16}
              className="object-contain w-4 h-4"
              unoptimized
            />
          ) : (
            <tech.Icon className="w-4 h-4" style={{ color: tech.color }} aria-hidden="true" />
          )}
        </span>
        <span className="text-xs font-mono font-medium">{tech.name}</span>
      </button>
    );
  };

  return (
    <section className="relative w-full py-14 sm:py-20 px-4 sm:px-6 lg:px-12 bg-[#060112] text-white overflow-hidden">
      {/* Ambient Blueprint Grid */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_65%,transparent_100%)] opacity-40" />
        <div className="absolute top-1/4 left-1/3 w-[560px] h-[560px] bg-violet-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[480px] h-[480px] bg-indigo-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        {/* Section Title */}
        <div ref={titleRef} className="relative z-20 text-center select-none mb-8 sm:mb-10">
          <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent mb-3 sm:mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-tight font-heading">
            The Technical{' '}
            <span className="relative inline-block">
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                Arsenal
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
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 font-mono">
            Hover or tap any tool below to see where it ships in production.
          </p>
        </div>

        {/* Category Filter Dock (intentional click/keyboard switching) */}
        <div
          role="group"
          aria-label="Filter technologies by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-7"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 min-h-[38px] rounded-full text-xs font-mono transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-zinc-300 hover:text-white bg-white/[0.04] border border-white/10 hover:border-violet-400/40'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCategoryPill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600/90 to-indigo-600/90 border border-violet-300/60 shadow-[0_0_14px_rgba(147,51,234,0.4)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 text-violet-200" aria-hidden="true" />
                  <span>{cat.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Proof-of-Work HUD (Now visible & interactive on BOTH mobile and desktop!) */}
        <div
          aria-live="polite"
          className="relative rounded-2xl p-4 sm:p-5 mb-5 sm:mb-6 bg-[#0e0824]/92 backdrop-blur-2xl border border-violet-400/35 shadow-[0_18px_45px_rgba(0,0,0,0.7)] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full blur-[100px] transition-colors duration-500 opacity-20"
            style={{ backgroundColor: selectedTech.color || '#a855f7' }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTech.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-5"
            >
              <div className="flex items-start gap-3.5 sm:gap-4">
                <div
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center border flex-shrink-0 shadow-lg"
                  style={{
                    backgroundColor: `${selectedTech.color}18`,
                    borderColor: `${selectedTech.color}55`,
                    boxShadow: `0 0 20px ${selectedTech.color}25`,
                  }}
                >
                  {selectedTech.iconType === 'custom' ? (
                    <Image
                      src={selectedTech.iconSrc}
                      alt=""
                      width={24}
                      height={24}
                      className="object-contain w-6 h-6"
                      unoptimized
                    />
                  ) : (
                    <selectedTech.Icon
                      className="w-6 h-6"
                      style={{ color: selectedTech.color }}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight font-heading">
                      {selectedTech.name}
                    </h3>
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border font-medium"
                      style={{
                        backgroundColor: `${selectedTech.color}18`,
                        borderColor: `${selectedTech.color}4d`,
                        color: selectedTech.color,
                      }}
                    >
                      {selectedTech.tag}
                    </span>
                    <a
                      href={selectedTech.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono text-zinc-300 hover:text-white underline decoration-white/25 underline-offset-4 transition-colors"
                    >
                      <span>Docs</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                    {selectedTech.description}
                  </p>
                </div>
              </div>

              <div className="w-full md:w-auto md:max-w-sm pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet-300 font-semibold">
                  <Terminal className="w-3.5 h-3.5 text-violet-300" aria-hidden="true" />
                  <span>Production Usage</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedTech.projectLinkage}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-12 gap-4 sm:gap-5">
          <div className="col-span-12 lg:col-span-7">
            <SpotlightCard spotColor="rgba(168, 85, 247, 0.16)" className="p-5 sm:p-6 h-full">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-xl bg-violet-600/20 border border-violet-400/35 text-violet-200">
                    <Cpu className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    AI &amp; Multi-Agent Intelligence
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed max-w-lg">
                  Multi-agent systems, deep neural networks, computer vision, and generative AI pipelines.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">{AI_KEYS.map(renderPill)}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 text-[11px] font-mono text-violet-200/90">
                <span>Multi-Agent Graphs</span>
                <span aria-hidden="true">·</span>
                <span>Contextual RAG</span>
                <span aria-hidden="true">·</span>
                <span>Computer Vision</span>
              </div>
            </SpotlightCard>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <SpotlightCard spotColor="rgba(99, 102, 241, 0.16)" className="p-5 sm:p-6 h-full">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-400/35 text-indigo-200">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    Frontend &amp; Web
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  Modern web applications, responsive interfaces, and component systems.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">{WEB_KEYS.map(renderPill)}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 text-[11px] font-mono text-indigo-200/90">
                <span>Next.js 15</span>
                <span aria-hidden="true">·</span>
                <span>React 19</span>
                <span aria-hidden="true">·</span>
                <span>Tailwind CSS</span>
              </div>
            </SpotlightCard>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <SpotlightCard spotColor="rgba(56, 189, 248, 0.14)" className="p-5 sm:p-6 h-full">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-xl bg-sky-600/20 border border-sky-400/35 text-sky-200">
                    <Database className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    Backend &amp; Databases
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  REST APIs, async microservices, and scalable database schemas.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">{BACKEND_KEYS.map(renderPill)}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 text-[11px] font-mono text-sky-200/90">
                <span>FastAPI</span>
                <span aria-hidden="true">·</span>
                <span>Python</span>
                <span aria-hidden="true">·</span>
                <span>MongoDB &amp; MySQL</span>
              </div>
            </SpotlightCard>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <SpotlightCard spotColor="rgba(139, 92, 246, 0.16)" className="p-5 sm:p-6 h-full">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-2 rounded-xl bg-violet-600/20 border border-violet-400/35 text-violet-200">
                    <Wrench className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    Systems &amp; DevOps
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                  Containerization, version control, native C++, and 3D simulation engines.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">{SYSTEMS_KEYS.map(renderPill)}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 text-[11px] font-mono text-violet-200/90">
                <span>Docker</span>
                <span aria-hidden="true">·</span>
                <span>Git &amp; GitHub</span>
                <span aria-hidden="true">·</span>
                <span>C++ &amp; Unity</span>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Database,
  Wrench,
  ArrowUpRight
} from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

const TECH_DATABASE = PORTFOLIO.techStack;

// ── Linear / Vercel Precision Spotlight Card ──
function VercelSpotlightCard({ children, className = '', accentColor = '#8b5cf6' }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      className={`relative rounded-3xl border border-white/[0.08] bg-[#0c081e]/75 backdrop-blur-xl transition-all duration-300 hover:border-white/[0.18] overflow-hidden ${className}`}
    >
      {/* Vercel-Style Cursor-Following Radial Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isFocused ? 1 : 0,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, ${accentColor}18, transparent 75%)`,
        }}
      />
      {/* 1px Specular Top Border Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedTech, setSelectedTech] = useState(TECH_DATABASE.langgraph);

  // Categorized lists
  const aiKeys = ['langgraph', 'langchain', 'tensorflow', 'keras', 'opencv', 'pandas', 'numpy'];
  const webKeys = ['nextjs', 'react', 'vite', 'tailwind', 'javascript', 'html5', 'css3'];
  const backendKeys = ['python', 'fastapi', 'mongodb', 'mongoose', 'mysql', 'cloudinary'];
  const systemsKeys = ['docker', 'git', 'github', 'cpp', 'csharp', 'unity'];

  const categories = [
    { id: 'all', label: 'All', icon: Sparkles },
    { id: 'ai', label: 'AI & Multi-Agent', icon: Cpu },
    { id: 'web', label: 'Frontend & Web', icon: Layers },
    { id: 'backend', label: 'Backend & Data', icon: Database },
    { id: 'systems', label: 'Systems & DevOps', icon: Wrench },
  ];

  // Helper to render interactive pill chip
  const renderPill = (key) => {
    const tech = TECH_DATABASE[key];
    if (!tech) return null;

    const isMatchCategory = activeCategory === 'all' || tech.category === activeCategory;
    const isSelected = selectedTech.id === tech.id;

    return (
      <a
        key={key}
        href={tech.link}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => {
          setSelectedTech(tech);
        }}
        onClick={() => {
          setSelectedTech(tech);
        }}
        className={`group/pill relative flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl border transition-all duration-200 cursor-pointer ${isMatchCategory ? 'opacity-100 scale-100' : 'opacity-40 scale-95'
          } ${isSelected
            ? 'bg-violet-950/80 border-violet-400 shadow-[0_0_16px_rgba(168,85,247,0.4)]'
            : 'bg-white/[0.03] border-white/[0.08] hover:border-violet-500/50 hover:bg-white/[0.07]'
          }`}
        style={{
          boxShadow: isSelected
            ? `0 0 16px ${tech.color}35, inset 0 0 8px ${tech.color}15`
            : undefined,
        }}
      >
        {/* Brand SVG / Vector Icon */}
        <div className="relative w-4 h-4 flex-shrink-0 flex items-center justify-center transition-transform group-hover/pill:scale-110">
          {tech.iconType === 'custom' ? (
            <div className="relative w-4 h-4">
              <Image
                src={tech.iconSrc}
                alt={tech.name}
                fill
                sizes="16px"
                className="object-contain"
                unoptimized
              />
            </div>
          ) : (
            <tech.Icon className="w-4 h-4" style={{ color: tech.color }} />
          )}
        </div>

        {/* Name Label */}
        <span className="text-[11px] sm:text-xs font-mono font-medium text-zinc-200 group-hover/pill:text-white transition-colors">
          {tech.name}
        </span>

        {/* External Link Arrow */}
        <ArrowUpRight className="w-3 h-3 text-white/30 group-hover/pill:text-white/80 transition-opacity ml-0.5" />
      </a>
    );
  };

  const titleRef = useRef(null);
  const { scrollYProgress: techScroll } = useScroll({
    target: titleRef,
    offset: ['start 92%', 'center 50%'],
  });
  const techUnderlineDraw = useTransform(techScroll, [0.15, 0.90], [0, 1]);
  const techStrokeDasharray = useTransform(techUnderlineDraw, (v) => `${v} 1`);
  const techUnderlineOpacity = useTransform(techScroll, [0.10, 0.25], [0, 1]);

  return (
    <section className="relative w-full pt-10 sm:pt-14 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-12 bg-[#060112] text-white overflow-hidden select-none">

      {/* ── Linear / Vercel Blueprint Ambient Grid ── */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_65%,transparent_100%)] opacity-40" />
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">

        {/* ── Section Title: The Technical Arsenal (Centered matching Featured Work) ── */}
        <div ref={titleRef} className="relative z-20 text-center select-none mb-8 sm:mb-10 lg:mb-12 pb-1 sm:pb-2">
          <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent mb-3 sm:mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-tight font-heading">
            The Technical{' '}
            <span className="relative inline-block">
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-fuchsia-200 to-indigo-300">
                Arsenal
              </span>
              {/* Organic Hand-Drawn SVG Underline beneath "Arsenal" */}
              <span className="absolute left-0 -bottom-2 sm:-bottom-2.5 w-full block pointer-events-none">
                <svg
                  viewBox="0 0 400 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-3 sm:h-3.5 md:h-4 overflow-visible"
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
        </div>

        {/* ── Category Filter Dock ── */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-7 px-1">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onMouseEnter={() => setActiveCategory(cat.id)}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-mono transition-all duration-200 cursor-pointer min-h-[34px] sm:min-h-[36px] ${isActive
                    ? 'text-white font-semibold shadow-[0_0_14px_rgba(147,51,234,0.4)]'
                    : 'text-zinc-400 hover:text-white bg-white/[0.03] border border-white/[0.08] hover:border-violet-500/30'
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600/90 to-indigo-600/90 border border-violet-400/60"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 text-violet-300" />
                  <span>{cat.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Asymmetric Bento Grid (Linear x Vercel Style) ── */}
        <div className="grid grid-cols-12 gap-4 sm:gap-5 mb-5 sm:mb-6">

          {/* ═════════════════════════════════════════════════════════════
              SECTOR 01: AI & MACHINE LEARNING (Col 7)
              ═════════════════════════════════════════════════════════════ */}
          <div className="col-span-12 lg:col-span-7">
            <VercelSpotlightCard accentColor="#a855f7" className="p-5 sm:p-6 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading text-center sm:text-left">
                    AI &amp; Multi-Agent Intelligence
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed max-w-lg text-center sm:text-left">
                  Multi-agent systems, deep neural networks, computer vision, and generative AI pipelines.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 sm:gap-2 mb-4">
                  {aiKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-violet-300/80">
                <span>Multi-Agent Graphs</span>
                <span>•</span>
                <span>Contextual RAG</span>
                <span>•</span>
                <span>Computer Vision</span>
              </div>
            </VercelSpotlightCard>
          </div>

          {/* ═════════════════════════════════════════════════════════════
              SECTOR 02: FRONTEND & WEB (Col 5)
              ═════════════════════════════════════════════════════════════ */}
          <div className="col-span-12 lg:col-span-5">
            <VercelSpotlightCard accentColor="#61DAFB" className="p-5 sm:p-6 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading text-center sm:text-left">
                    Frontend &amp; Web
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed text-center sm:text-left">
                  Modern web applications, responsive user interfaces, and component libraries.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 sm:gap-2 mb-4">
                  {webKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-indigo-300/80">
                <span>Next.js 15</span>
                <span>•</span>
                <span>React 19</span>
                <span>•</span>
                <span>Tailwind CSS</span>
              </div>
            </VercelSpotlightCard>
          </div>

          {/* ═════════════════════════════════════════════════════════════
              SECTOR 03: BACKEND & DATABASES (Col 6)
              ═════════════════════════════════════════════════════════════ */}
          <div className="col-span-12 lg:col-span-6">
            <VercelSpotlightCard accentColor="#009688" className="p-5 sm:p-6 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-teal-600/20 border border-teal-500/30 text-teal-300">
                    <Database className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading text-center sm:text-left">
                    Backend &amp; Databases
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed text-center sm:text-left">
                  REST APIs, asynchronous microservices, and scalable database schemas.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 sm:gap-2 mb-4">
                  {backendKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-teal-300/80">
                <span>FastAPI</span>
                <span>•</span>
                <span>Python</span>
                <span>•</span>
                <span>MongoDB &amp; MySQL</span>
              </div>
            </VercelSpotlightCard>
          </div>

          {/* ═════════════════════════════════════════════════════════════
              SECTOR 04: SYSTEMS & DEVOPS (Col 6)
              ═════════════════════════════════════════════════════════════ */}
          <div className="col-span-12 lg:col-span-6">
            <VercelSpotlightCard accentColor="#2496ED" className="p-5 sm:p-6 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading text-center sm:text-left">
                    Systems &amp; DevOps
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed text-center sm:text-left">
                  Containerization, version control, native C++, and 3D simulation engines.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 sm:gap-2 mb-4">
                  {systemsKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-violet-300/80">
                <span>Docker</span>
                <span>•</span>
                <span>Git &amp; GitHub</span>
                <span>•</span>
                <span>C++ &amp; Unity</span>
              </div>
            </VercelSpotlightCard>
          </div>

        </div>

        {/* ═════════════════════════════════════════════════════════════
            LIVE PROOF-OF-WORK & PROJECT LINKAGE HUD (Hidden on Mobile)
            ═════════════════════════════════════════════════════════════ */}
        <div className="hidden md:block relative rounded-2xl p-4 sm:p-5 bg-[#0e0824]/90 backdrop-blur-2xl border border-violet-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-300">

          {/* Subtle Ambient HUD Glow in Selected Brand Color */}
          <div
            className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full blur-[100px] transition-all duration-500 opacity-20"
            style={{ backgroundColor: selectedTech.color || '#a855f7' }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-center justify-between gap-5 text-center sm:text-left">

            {/* Left: Tech Badge & Description */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center border flex-shrink-0 shadow-lg transition-all duration-300"
                style={{
                  backgroundColor: `${selectedTech.color}15`,
                  borderColor: `${selectedTech.color}50`,
                  boxShadow: `0 0 20px ${selectedTech.color}30`,
                }}
              >
                {selectedTech.iconType === 'custom' ? (
                  <div className="relative w-6 h-6">
                    <Image
                      src={selectedTech.iconSrc}
                      alt={selectedTech.name}
                      fill
                      sizes="24px"
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                ) : (
                  <selectedTech.Icon
                    className="w-6 h-6 transition-colors"
                    style={{ color: selectedTech.color }}
                  />
                )}
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2.5 flex-wrap">
                  <h4 className="text-base sm:text-lg font-bold text-white tracking-tight font-heading">
                    {selectedTech.name}
                  </h4>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border"
                    style={{
                      backgroundColor: `${selectedTech.color}18`,
                      borderColor: `${selectedTech.color}40`,
                      color: selectedTech.color,
                    }}
                  >
                    {selectedTech.tag}
                  </span>
                  <a
                    href={selectedTech.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors ml-1"
                  >
                    <span>Docs</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-xs text-zinc-300 font-normal leading-relaxed max-w-xl text-center sm:text-left">
                  {selectedTech.description}
                </p>
              </div>
            </div>

            {/* Right: Production Proof-of-Work Linkage */}
            <div className="w-full md:w-auto md:max-w-md pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-6 space-y-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet-300 font-semibold">
                <Terminal className="w-3.5 h-3.5 text-violet-400" />
                <span>Project Usage</span>
              </div>
              <p className="text-xs text-[#cbd5e1] leading-relaxed">
                {selectedTech.projectLinkage}
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}


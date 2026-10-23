'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, useMotionTemplate } from 'framer-motion';
import { Layers, Cpu, Compass, Sparkles } from 'lucide-react';

export default function About() {
  const [activeTab, setActiveTab] = useState('systems');

  // ── 3D Card Tilt Physics (useSpring + useMotionValue) ──
  const tiltCardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 260 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothMouseY, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(smoothMouseX, [-0.5, 0.5], ['-8deg', '8deg']);
  const glareX = useTransform(smoothMouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(smoothMouseY, [-0.5, 0.5], ['0%', '100%']);

  // Top-level declared motion template ensures strict adherence to React Hook rules
  const glareBackground = useMotionTemplate`radial-gradient(400px circle at ${glareX} ${glareY}, rgba(255,255,255,0.18), transparent 70%)`;

  const handleCardMouseMove = (e) => {
    if (!tiltCardRef.current) return;
    const rect = tiltCardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // ── Architectural Pillars / Interactive Focus Tabs ──
  const pillars = {
    systems: {
      id: 'systems',
      title: 'Systems & Architecture',
      icon: <Layers className="w-4 h-4" />,
      tagline: 'Designing resilient distributed backends, clean state machines, and low-latency APIs.',
      description:
        'With a foundation in engineering and systems thinking, I build software that scales reliably under pressure. I architect modular codebases with strict type safety, event-driven pipelines, and relational & vector data storage that power modern, dependable web apps.',
      skills: ['Next.js 15', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Redis', 'REST & GraphQL'],
    },
    ai: {
      id: 'ai',
      title: 'AI & Intelligence',
      icon: <Cpu className="w-4 h-4" />,
      tagline: 'Bridging deep learning models, neural pipelines, and real-time inference into user applications.',
      description:
        'From developing computer vision and NLP models to orchestrating agentic LLM workflows, I integrate machine intelligence seamlessly into digital products. I specialize in latency-optimized inference, automated pipeline telemetry, and practical AI tooling.',
      skills: ['PyTorch', 'Transformers', 'FastAPI', 'LangChain', 'Scikit-Learn', 'Pandas', 'Vector Search'],
    },
    craft: {
      id: 'craft',
      title: 'Precision & UX Craft',
      icon: <Compass className="w-4 h-4" />,
      tagline: 'Obsessed with fluid 60fps physics, micro-interactions, and accessibility.',
      description:
        'Technical depth meets meticulous visual polish. I craft experiences that feel responsive and alive with silky spring animations, WebGL canvas effects, and zero-compromise Core Web Vitals. Every click, scroll, and micro-transition is tuned with intentional weight.',
      skills: ['Framer Motion', 'WebGL / Three.js', 'TailwindCSS', 'Design Systems', 'A11y (WCAG)', 'Performance'],
    },
  };

  return (
    <section className="relative w-full min-h-screen py-24 sm:py-32 px-4 sm:px-6 lg:px-12 flex items-center justify-center bg-[#060112] text-white overflow-hidden select-none">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        {/* ═════════════════════════════════════════════════════════
            3D Holographic Card (Left) & Narrative Bento (Right)
            ═════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* ── Left Column: 3D Interactive Holographic Portrait Card ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center [perspective:1200px]"
          >
            <motion.div
              ref={tiltCardRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative group w-full max-w-md aspect-[4/5] rounded-3xl p-1 bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] cursor-pointer transition-shadow duration-500 hover:shadow-[0_25px_60px_rgba(139,92,246,0.25)]"
            >
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#090a12]">
                
                {/* Dynamic Specular Glare following mouse */}
                <motion.div
                  className="pointer-events-none absolute -inset-full z-30 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                  style={{
                    background: glareBackground,
                  }}
                />

                {/* Ambient Violet Rim Glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/25 via-transparent to-indigo-500/10 opacity-70 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Portrait Image */}
                <Image
                  src="/coder.webp"
                  alt="Nikhil Yadav - Full Stack & AI Engineer"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-cover object-center grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  priority
                />

                {/* Bottom dark fade vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050509] via-transparent to-transparent opacity-90" />

                {/* 3D Floating Pill 1: Top Floating Tech Chip (Parallax Z: 40px) */}
                <div
                  style={{ transform: 'translateZ(40px)' }}
                  className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d0e17]/85 border border-white/15 backdrop-blur-md shadow-lg"
                >
                  <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
                  <span className="text-[11px] font-mono tracking-wider text-zinc-200 uppercase font-medium">
                    Full Stack • AI
                  </span>
                </div>

                {/* 3D Floating Pill 2: Bottom Status & Location (Parallax Z: 35px) */}
                <div
                  style={{ transform: 'translateZ(35px)' }}
                  className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-between p-3 rounded-2xl bg-[#0d0e17]/90 border border-white/15 backdrop-blur-md shadow-xl"
                >
                  <span className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span>Available for Roles</span>
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400 tracking-wider">
                    PUNE, IN
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right Column: Interactive Narrative & Focus Pillars ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            {/* Pill Badge */}
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-violet-300 bg-violet-950/40 border border-violet-800/40">
                ABOUT ME
              </span>
            </div>

            {/* Main Section Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.18] font-heading">
              Architecting Scalable Systems with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-purple-300 to-indigo-300 hover:from-white hover:to-violet-300 transition-colors cursor-default">
                Engineering Precision
              </span>
            </h2>

            {/* ── Interactive Focus Pillar Tabs (Hover-Triggered with Friction Physics) ── */}
            <div className="pt-2">
              <div className="inline-flex p-1 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md gap-1">
                {Object.values(pillars).map((p) => {
                  const isActive = activeTab === p.id;
                  return (
                    <button
                      key={p.id}
                      onPointerEnter={() => setActiveTab(p.id)}
                      onFocus={() => setActiveTab(p.id)}
                      onClick={() => setActiveTab(p.id)}
                      className="relative flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer select-none"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="about-pillar-pill"
                          className="absolute inset-0 rounded-xl bg-violet-600/30 border border-violet-500/40 shadow-inner"
                          transition={{
                            type: 'spring',
                            stiffness: 250,
                            damping: 32, // Heavy physical friction
                            mass: 1.15,
                          }}
                        />
                      )}
                      <span className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-violet-300' : 'text-zinc-400'}`}>
                        {p.icon}
                      </span>
                      <span className={`relative z-10 hidden sm:inline transition-colors duration-200 ${isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'}`}>
                        {p.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── Dynamic Tab Content Transition with Weighted Friction Easing (AnimatePresence) ── */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
                transition={{
                  duration: 0.42,
                  ease: [0.16, 1, 0.3, 1], // Heavy viscous friction curve
                }}
                className="space-y-4"
              >
                <p className="text-sm sm:text-base font-medium text-violet-200/90 italic">
                  &ldquo;{pillars[activeTab].tagline}&rdquo;
                </p>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
                  {pillars[activeTab].description}
                </p>

                {/* Interactive Technical Skill Tags with Cascade Stagger */}
                <div className="pt-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block mb-2">
                    Key Competencies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {pillars[activeTab].skills.map((skill, idx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 8, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.38,
                          delay: idx * 0.035, // Smooth physical stagger
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="px-3 py-1 rounded-lg text-xs font-mono font-medium text-zinc-300 bg-white/[0.04] border border-white/10 hover:border-violet-400/60 hover:bg-violet-950/40 hover:text-white hover:scale-105 active:scale-95 transition-all cursor-default shadow-sm"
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

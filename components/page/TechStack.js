'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Database,
  Wrench,
  ArrowUpRight
} from 'lucide-react';
import {
  SiNextdotjs,
  SiReact,
  SiPython,
  SiTensorflow,
  SiKeras,
  SiFastapi,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiDocker,
  SiGit,
  SiCplusplus,
  SiUnity,
  SiVite,
  SiTailwindcss,
  SiOpencv,
  SiPandas,
  SiNumpy,
  SiJavascript,
  SiHtml5,
  SiCss3
} from 'react-icons/si';
import { TbBrandCSharp } from 'react-icons/tb';

// ── Complete 26-Technology Registry with signature brand hexes, domain tags, and project linkages ──
const TECH_DATABASE = {
  // ── 1. AI & Multi-Agent Intelligence ──
  langgraph: {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'ai',
    categoryLabel: 'AI & Multi-Agent',
    iconType: 'custom',
    iconSrc: '/tech_svg/langgraph-color.svg',
    color: '#a855f7',
    tag: 'Agentic State Loops',
    link: 'https://www.langchain.com/langgraph',
    description: 'Cyclic stateful multi-agent workflows with autonomous ReAct feedback loops and human-in-the-loop checkpoints.',
    projectLinkage: 'Architected CoPilotX multi-agent workspace orchestrating autonomous CEO, CTO, and CMO workflows.',
  },
  langchain: {
    id: 'langchain',
    name: 'LangChain',
    category: 'ai',
    categoryLabel: 'AI & Multi-Agent',
    iconType: 'custom',
    iconSrc: '/tech_svg/langchain-color.svg',
    color: '#00d26a',
    tag: 'Contextual RAG & Chains',
    link: 'https://www.langchain.com/',
    description: 'Chaining LLM prompt engineering, vector index retrievers, output parsing, and structured agent memory.',
    projectLinkage: 'Engineered contextual document intelligence pipelines and business pack generator tools.',
  },
  tensorflow: {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'ai',
    categoryLabel: 'Machine Learning',
    iconType: 'react-icon',
    Icon: SiTensorflow,
    color: '#FF6F00',
    tag: 'Deep Neural Networks',
    link: 'https://www.tensorflow.org/',
    description: 'Production training and deployment of deep convolutional neural networks and tensor computations.',
    projectLinkage: 'Trained neural image feature extractors and predictive regression benchmarks.',
  },
  keras: {
    id: 'keras',
    name: 'Keras',
    category: 'ai',
    categoryLabel: 'Machine Learning',
    iconType: 'react-icon',
    Icon: SiKeras,
    color: '#D00000',
    tag: 'Modular Deep Learning',
    link: 'https://keras.io/',
    description: 'Rapid prototyping of sequential & functional neural layers with customized loss functions.',
    projectLinkage: 'Prototyped multi-class classification networks and evaluation pipelines.',
  },
  opencv: {
    id: 'opencv',
    name: 'OpenCV',
    category: 'ai',
    categoryLabel: 'Computer Vision',
    iconType: 'react-icon',
    Icon: SiOpencv,
    color: '#5C3EE8',
    tag: 'Real-Time Vision Processing',
    link: 'https://opencv.org/',
    description: 'Spatial filtering, contour extraction, bounding-box tracking, and matrix pixel transforms.',
    projectLinkage: 'Developed real-time video stream feature extraction and edge-detection analysis.',
  },
  pandas: {
    id: 'pandas',
    name: 'Pandas',
    category: 'ai',
    categoryLabel: 'Data Engineering',
    iconType: 'react-icon',
    Icon: SiPandas,
    color: '#150458',
    tag: 'Dataframe Manipulation',
    link: 'https://pandas.pydata.org/',
    description: 'Time-series analysis, structured tabular aggregation, ETL parsing, and dataset cleansing.',
    projectLinkage: 'Preprocessed high-dimensional datasets for machine learning training runs.',
  },
  numpy: {
    id: 'numpy',
    name: 'NumPy',
    category: 'ai',
    categoryLabel: 'Scientific Computing',
    iconType: 'react-icon',
    Icon: SiNumpy,
    color: '#013243',
    tag: 'N-Dimensional Vectors',
    link: 'https://numpy.org/',
    description: 'Vectorized linear algebra, matrix factorization, and high-performance numerical kernels.',
    projectLinkage: 'Accelerated mathematical transformations and custom embedding distance calculations.',
  },

  // ── 2. Frontend & Modern Web Craft ──
  nextjs: {
    id: 'nextjs',
    name: 'Next.js 15',
    category: 'web',
    categoryLabel: 'Full-Stack Web',
    iconType: 'react-icon',
    Icon: SiNextdotjs,
    color: '#ffffff',
    tag: 'App Router & SSR',
    link: 'https://nextjs.org/',
    description: 'React Server Components, dynamic route handlers, streaming SSR, and edge bundle optimization.',
    projectLinkage: 'Engineered StorageCube cloud dashboard and high-performance portfolio infrastructure.',
  },
  react: {
    id: 'react',
    name: 'React 19',
    category: 'web',
    categoryLabel: 'Frontend Architecture',
    iconType: 'react-icon',
    Icon: SiReact,
    color: '#61DAFB',
    tag: 'Reactive UI Engine',
    link: 'https://react.dev/',
    description: 'Declarative component lifecycle, concurrent rendering, custom hooks, and state orchestration.',
    projectLinkage: 'Built high-cadence reactive applications with micro-interactions and smooth state transitions.',
  },
  vite: {
    id: 'vite',
    name: 'Vite',
    category: 'web',
    categoryLabel: 'Frontend Tooling',
    iconType: 'react-icon',
    Icon: SiVite,
    color: '#646CFF',
    tag: 'Native ESM Bundler',
    link: 'https://vitejs.dev/',
    description: 'Sub-millisecond Hot Module Replacement (HMR) powered by native ES modules and Rollup builds.',
    projectLinkage: 'Packaged lightning-fast client-side single page applications and web widgets.',
  },
  tailwind: {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'web',
    categoryLabel: 'Design Engineering',
    iconType: 'react-icon',
    Icon: SiTailwindcss,
    color: '#06B6D4',
    tag: 'Design System Tokens',
    link: 'https://tailwindcss.com/',
    description: 'Design token architecture, modern layout engines, responsive breakpoints, and glassmorphism styling.',
    projectLinkage: 'Handcrafted responsive, dark-mode cosmic design systems across all portfolio platforms.',
  },
  javascript: {
    id: 'javascript',
    name: 'JavaScript',
    category: 'web',
    categoryLabel: 'Web Language',
    iconType: 'react-icon',
    Icon: SiJavascript,
    color: '#F7DF1E',
    tag: 'Modern ES6+ Runtime',
    link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    description: 'Asynchronous event loop, promises, closures, dynamic DOM manipulation, and modern web APIs.',
    projectLinkage: 'Authored client-side mathematical animations, physics canvas overlays, and application logic.',
  },
  html5: {
    id: 'html5',
    name: 'HTML5',
    category: 'web',
    categoryLabel: 'Web Semantics',
    iconType: 'react-icon',
    Icon: SiHtml5,
    color: '#E34F26',
    tag: 'Semantic Accessibility',
    link: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    description: 'Accessible DOM hierarchy, SEO microdata, ARIA roles, and rich media canvas elements.',
    projectLinkage: 'Structured accessible, responsive web foundations for search indexing and screen readers.',
  },
  css3: {
    id: 'css3',
    name: 'CSS3',
    category: 'web',
    categoryLabel: 'Web Styling',
    iconType: 'react-icon',
    Icon: SiCss3,
    color: '#1572B6',
    tag: 'GPU-Accelerated FX',
    link: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    description: '3D perspective transforms, keyframe timelines, flexbox/grid mechanics, and backdrop filters.',
    projectLinkage: 'Engineered hardware-accelerated fluid motion graphics and glowing particle field overlays.',
  },

  // ── 3. Backend & Cloud Infrastructure ──
  python: {
    id: 'python',
    name: 'Python',
    category: 'backend',
    categoryLabel: 'Core Language',
    iconType: 'react-icon',
    Icon: SiPython,
    color: '#3776AB',
    tag: 'Enterprise Backend & AI',
    link: 'https://www.python.org/',
    description: 'Object-oriented backend services, asynchronous coroutines, and deep integration with scientific packages.',
    projectLinkage: 'Built the core AI orchestration engine and automated multi-agent pipelines for CoPilotX.',
  },
  fastapi: {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    categoryLabel: 'API Microservices',
    iconType: 'react-icon',
    Icon: SiFastapi,
    color: '#009688',
    tag: 'Async High-Throughput',
    link: 'https://fastapi.tiangolo.com/',
    description: 'High-performance ASGI microservices with Pydantic validation, OpenAPI documentation, and async IO.',
    projectLinkage: 'Deployed streaming inference endpoints connecting AI multi-agents to Next.js clients.',
  },
  mongodb: {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'backend',
    categoryLabel: 'Distributed Database',
    iconType: 'react-icon',
    Icon: SiMongodb,
    color: '#47A248',
    tag: 'Document & Vector Store',
    link: 'https://www.mongodb.com/',
    description: 'Scalable JSON document storage, aggregation pipelines, replica sets, and vector embeddings indexing.',
    projectLinkage: 'Structured document metadata, user file hierarchies, and authentication sessions in StorageCube.',
  },
  mongoose: {
    id: 'mongoose',
    name: 'Mongoose',
    category: 'backend',
    categoryLabel: 'Database ODM',
    iconType: 'react-icon',
    Icon: SiMongoose,
    color: '#880000',
    tag: 'Schema Validation',
    link: 'https://mongoosejs.com/',
    description: 'Strongly-typed ODM models, middleware pre/post hooks, relationship references, and custom validations.',
    projectLinkage: 'Architected data integrity schemas and automated cascading soft-delete triggers in StorageCube.',
  },
  mysql: {
    id: 'mysql',
    name: 'MySQL',
    category: 'backend',
    categoryLabel: 'Relational Database',
    iconType: 'react-icon',
    Icon: SiMysql,
    color: '#4479A1',
    tag: 'ACID Transactions',
    link: 'https://www.mysql.com/',
    description: 'ACID-compliant relational database management with optimized query execution and composite indexing.',
    projectLinkage: 'Designed normalized relational database schemas with foreign key integrity and transactional safety.',
  },
  cloudinary: {
    id: 'cloudinary',
    name: 'Cloudinary',
    category: 'backend',
    categoryLabel: 'Cloud Asset CDN',
    iconType: 'custom',
    iconSrc: '/tech_svg/cloudinary-color.svg',
    color: '#3448C5',
    tag: 'Media Transformation CDN',
    link: 'https://cloudinary.com/',
    description: 'Automated on-the-fly media transformation, multi-region CDN caching, and secure tokenized uploads.',
    projectLinkage: 'Integrated seamless image compression, asset delivery, and storage buckets in StorageCube.',
  },

  // ── 4. Systems, DevOps & Native Core ──
  docker: {
    id: 'docker',
    name: 'Docker',
    category: 'systems',
    categoryLabel: 'DevOps & Containers',
    iconType: 'react-icon',
    Icon: SiDocker,
    color: '#2496ED',
    tag: 'Container Virtualization',
    link: 'https://www.docker.com/',
    description: 'Containerized reproducible runtime environments, multi-stage Dockerfiles, and compose orchestrations.',
    projectLinkage: 'Containerized localized development microservices and database volumes with instant spins.',
  },
  git: {
    id: 'git',
    name: 'Git',
    category: 'systems',
    categoryLabel: 'Version Control',
    iconType: 'react-icon',
    Icon: SiGit,
    color: '#F05032',
    tag: 'Branching & Integrity',
    link: 'https://git-scm.com/',
    description: 'Distributed version control, atomic commits, interactive rebases, git workflows, and cherry-picks.',
    projectLinkage: 'Maintained atomic git history, clean PR reviews, and feature branch deployments.',
  },
  github: {
    id: 'github',
    name: 'GitHub',
    category: 'systems',
    categoryLabel: 'Collaboration & CI',
    iconType: 'custom',
    iconSrc: '/tech_svg/github-color.svg',
    color: '#ffffff',
    tag: 'CI/CD Pipelines & Actions',
    link: 'https://github.com/Nikhil-Yadav15',
    description: 'Remote repository governance, automated GitHub Actions workflows, issues tracking, and release tags.',
    projectLinkage: 'Configured automated CI testing and production deployments for open-source repositories.',
  },
  cpp: {
    id: 'cpp',
    name: 'C++',
    category: 'systems',
    categoryLabel: 'Systems Language',
    iconType: 'react-icon',
    Icon: SiCplusplus,
    color: '#00599C',
    tag: 'Low-Level Memory Control',
    link: 'https://isocpp.org/',
    description: 'Manual memory management, pointers, cache-friendly data structures, templates, and high throughput.',
    projectLinkage: 'Engineered memory-optimized algorithms and data structure simulation benchmarks.',
  },
  csharp: {
    id: 'csharp',
    name: 'C#',
    category: 'systems',
    categoryLabel: 'Software & Game Dev',
    iconType: 'react-icon',
    Icon: TbBrandCSharp,
    color: '#239120',
    tag: '.NET & Spatial Logic',
    link: 'https://learn.microsoft.com/en-us/dotnet/csharp/',
    description: 'Object-oriented programming, asynchronous tasks, LINQ queries, and real-time game physics logic.',
    projectLinkage: 'Programmed interactive 3D physics mechanics, player movement, and collision handlers.',
  },
  unity: {
    id: 'unity',
    name: 'Unity 3D',
    category: 'systems',
    categoryLabel: 'Game Engine',
    iconType: 'react-icon',
    Icon: SiUnity,
    color: '#ffffff',
    tag: 'Spatial Real-Time Engine',
    link: 'https://unity.com/',
    description: 'Rigid-body spatial physics, custom shader graphs, lighting baking, and C# component architecture.',
    projectLinkage: 'Built interactive 3D simulation loops and physics-driven interactive prototypes.',
  },
};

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
        className={`group/pill relative flex items-center gap-2.5 px-3 py-1.5 rounded-xl border transition-all duration-200 cursor-pointer ${
          isMatchCategory ? 'opacity-100 scale-100' : 'opacity-40 scale-95'
        } ${
          isSelected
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
        <span className="text-xs font-mono font-medium text-zinc-200 group-hover/pill:text-white transition-colors">
          {tech.name}
        </span>

        {/* External Link Arrow */}
        <ArrowUpRight className="w-3 h-3 text-white/30 group-hover/pill:text-white/80 transition-opacity ml-0.5" />
      </a>
    );
  };

  return (
    <section className="relative w-full pt-10 sm:pt-14 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-12 bg-[#060112] text-white overflow-hidden select-none">
      
      {/* ── Linear / Vercel Blueprint Ambient Grid ── */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_65%,transparent_100%)] opacity-40" />
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        
        {/* ── Section Title: Tech Stack (Centered matching Featured Work) ── */}
        <div className="relative z-20 text-center select-none mb-4 sm:mb-5">
          <div className="w-full max-w-4xl mx-auto h-px bg-gradient-to-r from-transparent via-violet-500/35 to-transparent mb-3" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight font-heading">
            Tech Stack
          </h2>
          <div className="w-16 h-1 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 mx-auto mt-2.5 shadow-[0_0_12px_rgba(139,92,246,0.5)]" />
        </div>

        {/* ── Category Filter Dock ── */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6 sm:mb-7">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onMouseEnter={() => setActiveCategory(cat.id)}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer ${
                  isActive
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
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    AI &amp; Multi-Agent Intelligence
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed max-w-lg">
                  Multi-agent systems, deep neural networks, computer vision, and generative AI pipelines.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                  {aiKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex items-center gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-violet-300/80">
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
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    Frontend &amp; Web
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed">
                  Modern web applications, responsive user interfaces, and component libraries.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                  {webKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex items-center gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-indigo-300/80">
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
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-teal-600/20 border border-teal-500/30 text-teal-300">
                    <Database className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    Backend &amp; Databases
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed">
                  REST APIs, asynchronous microservices, and scalable database schemas.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                  {backendKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex items-center gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-teal-300/80">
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
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                    Systems &amp; DevOps
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 mb-3.5 font-normal leading-relaxed">
                  Containerization, version control, native C++, and 3D simulation engines.
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                  {systemsKeys.map(renderPill)}
                </div>
              </div>

              {/* Bottom Spec Summary */}
              <div className="flex items-center gap-2.5 pt-2.5 border-t border-white/[0.08] text-[11px] font-mono text-violet-300/80">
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
            LIVE PROOF-OF-WORK & PROJECT LINKAGE HUD
            ═════════════════════════════════════════════════════════════ */}
        <div className="relative rounded-2xl p-4 sm:p-5 bg-[#0e0824]/90 backdrop-blur-2xl border border-violet-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-300">
          
          {/* Subtle Ambient HUD Glow in Selected Brand Color */}
          <div
            className="pointer-events-none absolute -right-16 -bottom-16 w-72 h-72 rounded-full blur-[100px] transition-all duration-500 opacity-20"
            style={{ backgroundColor: selectedTech.color || '#a855f7' }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            
            {/* Left: Tech Badge & Description */}
            <div className="flex items-start gap-4">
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
                <div className="flex items-center gap-2.5 flex-wrap">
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
                <p className="text-xs text-zinc-300 font-normal leading-relaxed max-w-xl">
                  {selectedTech.description}
                </p>
              </div>
            </div>

            {/* Right: Production Proof-of-Work Linkage */}
            <div className="w-full md:w-auto md:max-w-md pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-6 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-violet-300 font-semibold">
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

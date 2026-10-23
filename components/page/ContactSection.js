'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Mail, ArrowUpRight, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useNav } from '@/components/contexts/NavigationContext';

export default function ContactSection() {
  const { setToNavigate } = useNav();
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // ── Scroll-Linked Motion Physics ──
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // 1. Top Horizon Beam Expansion on scroll entry
  const beamScaleX = useTransform(smoothProgress, [0, 0.65], [0, 1]);
  const beamOpacity = useTransform(smoothProgress, [0, 0.4], [0, 1]);

  // 2. CTA Content Vertical Float & Fade
  const contentY = useTransform(smoothProgress, [0, 0.7], [40, 0]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.4], [0.3, 1]);

  // 3. Ambient Cosmic Glow Expansion
  const glowScale = useTransform(smoothProgress, [0, 1], [0.85, 1.35]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.8], [0.06, 0.16]);

  // 4. Massive Background Watermark Cinematic Parallax Drift
  const watermarkX = useTransform(smoothProgress, [0.1, 1], ['4%', '-4%']);
  const watermarkOpacity = useTransform(smoothProgress, [0.2, 0.85], [0.008, 0.035]);

  const onEmailClick = () => {
    window.location.href = 'mailto:nikhil.2202yadav@gmail.com';
  };

  const onResumeClick = () => {
    window.open('/resume.pdf', '_blank');
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <footer
      ref={containerRef}
      className="relative w-full bg-[#030007] text-white overflow-hidden select-none border-t border-white/[0.08]"
    >
      {/* ── Scroll-Driven Glowing Top Horizon Beam ── */}
      <motion.div
        style={{ scaleX: beamScaleX, opacity: beamOpacity }}
        className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-violet-500/80 to-transparent origin-center z-20 pointer-events-none shadow-[0_0_12px_rgba(139,92,246,0.6)]"
      />

      {/* ── Ambient Radial Glow with Scroll-Driven Scale ── */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <motion.div
          style={{ scale: glowScale, opacity: glowOpacity }}
          className="w-[650px] h-[380px] bg-violet-600 rounded-full blur-[160px]"
        />
      </div>

      {/* ═════════════════════════════════════════════════════════
          1. CENTERED CTA BLOCK WITH SCROLL-INERTIA FLOAT
          ═════════════════════════════════════════════════════════ */}
      <div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center text-center"
      >
        {/* Subtle Cursor-Following Ambient Light on Hover */}
        {isHovering && (
          <div
            className="pointer-events-none absolute -inset-px rounded-3xl opacity-100 transition-opacity duration-300"
            style={{
              background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.07), transparent 70%)`,
            }}
          />
        )}

        {/* Scroll-Animated Content Group */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="flex flex-col items-center"
        >
          {/* Minimalist Contact Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center mb-6"
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 bg-white/[0.04] border border-white/[0.08] shadow-sm">
              Contact
            </span>
          </motion.div>

          {/* Editorial Heading: Bold Sans + Italic Serif */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-5 leading-tight">
            Thank you <span className="font-serif italic font-normal text-zinc-400">for visiting!</span>
          </h2>

          {/* Clean Subtitle */}
          <p className="text-zinc-400 text-sm sm:text-base md:text-lg mb-10 max-w-lg leading-relaxed">
            Let&apos;s work together! You can also say hi to me on
          </p>

          {/* Horizontal Row of Dark Pill Capsules with Staggered Scroll Spring Reveal */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={onEmailClick}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-zinc-900/90 border border-white/10 hover:border-violet-400/50 hover:bg-zinc-800/90 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-200 cursor-pointer shadow-lg"
            >
              <Mail className="w-3.5 h-3.5 text-violet-400 transition-transform group-hover:scale-110" />
              <span>Email</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.button>

            <motion.a
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              href="https://linkedin.com/in/nikhil-yadav"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-zinc-900/90 border border-white/10 hover:border-blue-400/50 hover:bg-zinc-800/90 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-200 cursor-pointer shadow-lg"
            >
              <FaLinkedin className="w-3.5 h-3.5 text-blue-400 transition-transform group-hover:scale-110" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>

            <motion.a
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              href="https://github.com/Nikhil-Yadav15"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-zinc-900/90 border border-white/10 hover:border-violet-400/50 hover:bg-zinc-800/90 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-200 cursor-pointer shadow-lg"
            >
              <FaGithub className="w-3.5 h-3.5 text-zinc-300 transition-transform group-hover:scale-110" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.a>

            <motion.button
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={onResumeClick}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-colors duration-200 cursor-pointer shadow-xl"
            >
              <FileText className="w-3.5 h-3.5 text-zinc-900 transition-transform group-hover:scale-110" />
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* ═════════════════════════════════════════════════════════
          2. STRUCTURED FOOTER WITH PARALLAX WATERMARK DRIFT
          ═════════════════════════════════════════════════════════ */}
      <div className="relative z-10 border-t border-white/[0.08] bg-black/40">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-16 pb-12">
          
          {/* Top Row: Brand Info (Left) + 2-Column Links (Right) */}
          <div className="flex flex-col md:flex-row items-start justify-between gap-10 pb-12">
            
            {/* Left Column: Brand & Tagline */}
            <div className="space-y-3.5 max-w-sm">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-violet-600 text-white font-bold text-xs shadow-[0_0_12px_rgba(139,92,246,0.5)]">
                  N
                </div>
                <span className="text-lg font-bold text-white tracking-tight">Nikhil Yadav</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Full Stack Developer &amp; AI Engineer crafting clean, resilient, and modern digital experiences.
              </p>
              <div>
                <a
                  href="mailto:nikhil.2202yadav@gmail.com"
                  className="text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                >
                  nikhil.2202yadav@gmail.com
                </a>
              </div>
            </div>

            {/* Right Column: 2-Column Links List */}
            <div className="grid grid-cols-2 gap-12 sm:gap-16 text-xs text-zinc-400 font-mono">
              
              {/* Col 1: Sitemap */}
              <div className="space-y-3">
                <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
                  Navigation
                </div>
                <div>
                  <button
                    onClick={() => setToNavigate('hero')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Home
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => setToNavigate('about')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    About
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => setToNavigate('projects')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Portfolio
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => setToNavigate('tech')}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Tech Stack
                  </button>
                </div>
              </div>

              {/* Col 2: Connect */}
              <div className="space-y-3">
                <div className="font-semibold text-white uppercase tracking-wider text-[11px]">
                  Connect
                </div>
                <div>
                  <a
                    href="https://linkedin.com/in/nikhil-yadav"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                </div>
                <div>
                  <a
                    href="https://github.com/Nikhil-Yadav15"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </a>
                </div>
                <div>
                  <button
                    onClick={onResumeClick}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Download CV</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-500" />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Middle Row: Copyright & Back to Top */}
          <div className="pt-8 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500">
            <div>
              © {new Date().getFullYear()} Nikhil Yadav. All rights reserved.
            </div>

            <div>
              <button
                onClick={scrollToTop}
                className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 group"
              >
                <span>Back to top</span>
                <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Giant Typographic Watermark with Cinematic Scroll Parallax Drift */}
        <div className="relative w-full overflow-hidden text-center select-none pointer-events-none pb-4">
          <motion.div
            style={{ x: watermarkX, opacity: watermarkOpacity }}
            className="text-[14vw] font-black tracking-tighter text-white leading-none whitespace-nowrap will-change-transform"
          >
            NIKHIL YADAV
          </motion.div>
        </div>

      </div>

    </footer>
  );
}
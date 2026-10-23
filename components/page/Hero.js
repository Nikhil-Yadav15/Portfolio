'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import WarpStarfield from '@/components/hero/WarpStarfield';
import CosmicHorizon from '@/components/hero/CosmicHorizon';
import { useNav } from '@/components/contexts/NavigationContext';
import { ChevronDown, Mail, Send, CheckCircle2, AlertCircle, X, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import emailjs from '@emailjs/browser';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export default function HeroSection() {
  const containerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [scrollVal, setScrollVal] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { setCurrentSection } = useNav();

  useEffect(() => {
    setMounted(true);
    setCurrentSection('hero');

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [setCurrentSection]);

  // Track scroll across the 200vh pinned container (Virtual scroll distance: 150-200vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Track scroll value for 3D model morphing and section indicator
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setScrollVal(v);
      if (v > 0.45) {
        setCurrentSection('hero');
      }
    });
  }, [scrollYProgress, setCurrentSection]);

  // ════════════════════════════════════════════════════════════
  // PHASE 1: DEPARTURE (0% -> 16%)
  // ════════════════════════════════════════════════════════════
  // intro_pill: { opacity: [1, 0], y: [0, -25] }
  const pillOpacity = useTransform(scrollYProgress, [0, 0.16], [1, 0]);
  const pillY       = useTransform(scrollYProgress, [0, 0.16], [0, -25]);

  // headline: { opacity: [1, 0], y: [0, -35], scale: [1, 0.95] }
  const headlineOpacity = useTransform(scrollYProgress, [0.02, 0.16], [1, 0]);
  const headlineY       = useTransform(scrollYProgress, [0.02, 0.16], [0, -35]);
  const headlineScale   = useTransform(scrollYProgress, [0.02, 0.16], [1, 0.95]);

  // subdomains focus row:
  const subdomainsOpacity = useTransform(scrollYProgress, [0.03, 0.15], [1, 0]);
  const subdomainsY       = useTransform(scrollYProgress, [0.03, 0.15], [0, -22]);

  // scroll_hint: { opacity: [1, 0], y: [0, -15] }
  const hintOpacity = useTransform(scrollYProgress, [0, 0.10], [1, 0]);
  const hintY       = useTransform(scrollYProgress, [0, 0.10], [0, -15]);

  // starfield: { scale: [1, 1.4], opacity: [0.85, 0.2] }
  const starfieldScale   = useTransform(scrollYProgress, [0, 0.50], [1, 1.4]);
  const starfieldOpacity = useTransform(scrollYProgress, [0, 0.50], [0.85, 0.25]);

  // ════════════════════════════════════════════════════════════
  // PHASE 3: ARRIVAL (52% -> 90%)
  // ════════════════════════════════════════════════════════════
  // status_badge: { opacity: [0, 1], y: [20, 0] }
  const statusBadgeOpacity = useTransform(scrollYProgress, [0.52, 0.70], [0, 1]);
  const statusBadgeY       = useTransform(scrollYProgress, [0.52, 0.70], [20, 0]);

  // main_heading: { opacity: [0, 1], y: [30, 0], scale: [0.95, 1] }
  const connectHeadingOpacity = useTransform(scrollYProgress, [0.56, 0.75], [0, 1]);
  const connectHeadingY       = useTransform(scrollYProgress, [0.56, 0.75], [30, 0]);
  const connectHeadingScale   = useTransform(scrollYProgress, [0.56, 0.75], [0.95, 1]);

  // subtitle: { opacity: [0, 1], y: [25, 0] }
  const connectSubOpacity = useTransform(scrollYProgress, [0.62, 0.80], [0, 1]);
  const connectSubY       = useTransform(scrollYProgress, [0.62, 0.80], [25, 0]);

  // cta_button: { opacity: [0, 1], y: [20, 0], scale: [0.9, 1] }
  const ctaOpacity = useTransform(scrollYProgress, [0.68, 0.86], [0, 1]);
  const ctaY       = useTransform(scrollYProgress, [0.68, 0.86], [20, 0]);
  const ctaScale   = useTransform(scrollYProgress, [0.68, 0.86], [0.9, 1]);

  // location_meta: { opacity: [0, 1], y: [15, 0] }
  const metaOpacity = useTransform(scrollYProgress, [0.74, 0.92], [0, 1]);
  const metaY       = useTransform(scrollYProgress, [0.74, 0.92], [15, 0]);

  const scrollToConnect = () => {
    if (containerRef.current) {
      const targetY = containerRef.current.offsetTop + window.innerHeight * 0.95;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const scrollToNextSection = () => {
    const nextEl = document.getElementById('about');
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_default',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_default',
        data,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'key_default'
      );
      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[220vh] select-none bg-[#030007]"
    >
      {/* ═══ Sticky Viewport (100vh) — holds both states with seamless transition ═══ */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#030007]">

        {/* ── 1. Warp-Speed Canvas Starfield (with scale & fade on departure) ── */}
        {mounted && (
          <motion.div
            style={{
              scale: starfieldScale,
              opacity: starfieldOpacity,
            }}
            className="absolute inset-0 pointer-events-none"
          >
            <WarpStarfield scrollProgress={scrollVal} />
          </motion.div>
        )}

        {/* ── 2. Cosmic Celestial Horizon & Morphing Concave Eclipse Arc ── */}
        {mounted && (
          <CosmicHorizon
            scrollProgress={scrollVal}
            mouseX={mousePos.x}
            mouseY={mousePos.y}
          />
        )}

        {/* ═════════════════════════════════════════════════════════
            STATE 1: HERO VIEW (Visible at scroll 0%)
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: scrollVal < 0.16 ? 'auto' : 'none' }}
          className="absolute inset-x-0 top-0 z-20 flex flex-col items-center text-center px-4 pt-28 sm:pt-32"
        >
          {/* Badge: "Hello, I'm Nikhil ✨" */}
          <motion.div
            style={{ opacity: pillOpacity, y: pillY }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-white/[0.05] border border-white/[0.12] backdrop-blur-md shadow-lg"
          >
            <span className="text-xs sm:text-[13px] font-medium text-zinc-200 tracking-[0.04em]">
              Hello, I&apos;m Nikhil ✨
            </span>
          </motion.div>

          {/* Main H1 Heading */}
          <motion.h1
            style={{
              opacity: headlineOpacity,
              y: headlineY,
              scale: headlineScale,
            }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.12] max-w-4xl drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)] font-heading"
          >
            Architecting Scalable UX,<br />
            Code &amp; AI
          </motion.h1>

          {/* Subtitle / Focus domains */}
          <motion.div
            style={{ opacity: subdomainsOpacity, y: subdomainsY }}
            className="flex flex-wrap items-center justify-center gap-2.5 mt-5 text-[#A19EB3] text-xs sm:text-sm font-normal font-sans"
          >
            <span>Full Stack Developer</span>
            <span className="text-violet-500 font-bold">•</span>
            <span>Machine Learning</span>
            <span className="text-violet-500 font-bold">•</span>
            <span>Data Science &amp; Automation</span>
          </motion.div>

          {/* Scroll cue: "SCROLL TO CONNECT" with downward chevron */}
          <motion.button
            style={{ opacity: hintOpacity, y: hintY }}
            onClick={scrollToConnect}
            className="mt-7 flex flex-col items-center gap-1.5 cursor-pointer group focus:outline-none transition-transform hover:scale-105"
            aria-label="Scroll to connect"
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7E7896] group-hover:text-white transition-colors font-mono font-medium">
              SCROLL TO CONNECT
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-[#7E7896] group-hover:text-violet-300 transition-colors" />
            </motion.div>
          </motion.button>
        </div>

        {/* ═════════════════════════════════════════════════════════
            STATE 2: "Let's build something great" (Scroll Phase 3)
            Positioned above and inside the concave glowing eclipse arc
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: scrollVal >= 0.52 ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-3xl mx-auto -translate-y-8 sm:-translate-y-12"
        >
          {/* Status Badge: "• AVAILABLE FOR WORK" */}
          <motion.div
            style={{ opacity: statusBadgeOpacity, y: statusBadgeY }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-violet-500/25 shadow-[0_0_15px_rgba(168,85,247,0.15)] backdrop-blur-md mb-4"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#c084fc] animate-pulse" />
            <span className="text-[11px] font-medium text-violet-300 tracking-[0.04em] font-mono">
              • AVAILABLE FOR WORK
            </span>
          </motion.div>

          {/* Headline: "Let's build something great" */}
          <motion.h2
            style={{
              opacity: connectHeadingOpacity,
              y: connectHeadingY,
              scale: connectHeadingScale,
            }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.18] drop-shadow-[0_4px_40px_rgba(0,0,0,0.95)] font-heading"
          >
            Let&apos;s build something{' '}
            <span className="text-[#c084fc] font-serif italic font-normal drop-shadow-[0_0_35px_rgba(168,85,247,0.85)]">
              great
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            style={{ opacity: connectSubOpacity, y: connectSubY }}
            className="text-[#A19EB3] text-sm sm:text-base md:text-lg max-w-[540px] mx-auto leading-[1.6] mt-4"
          >
            Product design, front-end and AI-accelerated delivery — end to end.
          </motion.p>

          {/* CTA Button: "Connect Now" (resting right above the glowing curve) */}
          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY, scale: ctaScale }}
            className="mt-7"
          >
            <button
              onClick={() => setFormOpen(true)}
              className="group flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#0d0e18]/90 border border-violet-500/35 text-white font-medium text-sm transition-all duration-300 hover:border-violet-400 hover:bg-[#161729] hover:shadow-[0_0_35px_rgba(139,92,246,0.45)] hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
            >
              <Mail className="w-4 h-4 text-violet-300 group-hover:scale-110 transition-transform" />
              <span>Connect Now</span>
            </button>
          </motion.div>
        </div>

        {/* ── Geographical & Availability Metadata (Directly below the lowest trough) ── */}
        <motion.div
          style={{
            opacity: metaOpacity,
            y: metaY,
            pointerEvents: scrollVal >= 0.70 ? 'auto' : 'none',
          }}
          className="absolute bottom-20 sm:bottom-24 inset-x-0 z-20 flex flex-col items-center gap-2 text-center pointer-events-none"
        >
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#7E7896] uppercase font-medium">
            PUNE • AVAILABLE JUN 2026
          </span>
          <div className="flex gap-4 text-zinc-400 mt-1 pointer-events-auto">
            <a
              href="https://github.com/Nikhil-Yadav15"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:text-white hover:bg-white/[0.08] transition-all"
              aria-label="GitHub"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/nikhil-yadav"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-full hover:text-white hover:bg-white/[0.08] transition-all"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* ── Portfolio Continuation Prompt: Centered at the bottom edge ── */}
        <motion.div
          style={{
            opacity: metaOpacity,
            pointerEvents: scrollVal >= 0.70 ? 'auto' : 'none',
          }}
          className="absolute bottom-6 inset-x-0 z-20 flex justify-center"
        >
          <button
            onClick={scrollToNextSection}
            className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#12131c]/80 border border-white/10 hover:border-violet-500/40 backdrop-blur-md text-[11px] font-mono tracking-[0.2em] text-zinc-400 hover:text-white transition-all shadow-lg hover:shadow-violet-500/20 cursor-pointer"
          >
            <span>ABOUT</span>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-400 group-hover:text-violet-300 group-hover:translate-y-0.5 transition-all" />
          </button>
        </motion.div>

        {/* ── Floating Control: Bottom-Left Stylized 'N' Icon Button (Visible only after scrolling) ── */}
        <div
          style={{ opacity: scrollVal >= 0.5 ? 1 : 0, pointerEvents: scrollVal >= 0.5 ? 'auto' : 'none' }}
          className="fixed bottom-6 left-6 z-30 transition-opacity duration-300"
        >
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0d0e14]/90 border border-white/15 shadow-xl flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-400 hover:scale-105 transition-all cursor-pointer backdrop-blur-md group"
          >
            <span className="font-bold text-xs tracking-tight text-zinc-300 group-hover:text-white transition-colors">
              N
            </span>
          </button>
        </div>
      </div>

      {/* ═══ Contact Modal (Triggered by Connect Now button) ═══ */}
      <AnimatePresence>
        {formOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFormOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              className="relative z-10 w-full max-w-lg p-7 rounded-3xl bg-[#0d0e14] border border-white/10 shadow-2xl"
            >
              <button
                onClick={() => setFormOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest text-violet-300 bg-violet-950/40 border border-violet-800/40">
                  Get in touch
                </span>
                <h3 className="text-2xl font-bold text-white mt-3">Send a Message</h3>
                <p className="text-sm text-zinc-400 mt-1">Have a project or opportunity? Drop me a message below.</p>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-4 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex gap-3 text-emerald-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Message sent! I&apos;ll get back to you soon.</span>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="mb-4 p-4 rounded-xl bg-red-950/40 border border-red-500/30 flex gap-3 text-red-300 text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>Failed to send. Please reach out on LinkedIn.</span>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {[
                  { field: 'name', placeholder: 'Your Name', type: 'text' },
                  { field: 'email', placeholder: 'Your Email', type: 'email' },
                  { field: 'subject', placeholder: 'Subject', type: 'text' },
                ].map(({ field, placeholder, type }) => (
                  <div key={field}>
                    <input
                      {...register(field)}
                      type={type}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500 transition-colors"
                    />
                    {errors[field] && (
                      <span className="text-xs text-red-400 mt-1 block">{errors[field].message}</span>
                    )}
                  </div>
                ))}

                <div>
                  <textarea
                    {...register('message')}
                    placeholder="Your Message..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500 transition-colors resize-none"
                  />
                  {errors.message && (
                    <span className="text-xs text-red-400 mt-1 block">{errors.message.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-white text-zinc-950 font-semibold text-sm hover:bg-zinc-100 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending…' : 'Send Message'}</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

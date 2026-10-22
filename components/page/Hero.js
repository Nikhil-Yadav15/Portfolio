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
  // PHASE 1: DEPARTURE (0% -> 35%)
  // ════════════════════════════════════════════════════════════
  // intro_pill: { opacity: [1, 0], y: [0, -25] }
  const pillOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const pillY       = useTransform(scrollYProgress, [0, 0.28], [0, -25]);

  // headline: { opacity: [1, 0], y: [0, -35], scale: [1, 0.95] }
  const headlineOpacity = useTransform(scrollYProgress, [0.04, 0.35], [1, 0]);
  const headlineY       = useTransform(scrollYProgress, [0.04, 0.35], [0, -35]);
  const headlineScale   = useTransform(scrollYProgress, [0.04, 0.35], [1, 0.95]);

  // subdomains focus row:
  const subdomainsOpacity = useTransform(scrollYProgress, [0.06, 0.30], [1, 0]);
  const subdomainsY       = useTransform(scrollYProgress, [0.06, 0.30], [0, -22]);

  // scroll_hint: { opacity: [1, 0], y: [0, -15] }
  const hintOpacity = useTransform(scrollYProgress, [0, 0.20], [1, 0]);
  const hintY       = useTransform(scrollYProgress, [0, 0.20], [0, -15]);

  // starfield: { scale: [1, 1.4], opacity: [0.85, 0.2] }
  const starfieldScale   = useTransform(scrollYProgress, [0, 0.50], [1, 1.4]);
  const starfieldOpacity = useTransform(scrollYProgress, [0, 0.50], [0.85, 0.25]);

  // ════════════════════════════════════════════════════════════
  // PHASE 3: ARRIVAL (65% -> 100%)
  // ════════════════════════════════════════════════════════════
  // status_badge: { opacity: [0, 1], y: [20, 0] }
  const statusBadgeOpacity = useTransform(scrollYProgress, [0.60, 0.80], [0, 1]);
  const statusBadgeY       = useTransform(scrollYProgress, [0.60, 0.80], [20, 0]);

  // main_heading: { opacity: [0, 1], y: [30, 0], scale: [0.95, 1] }
  const connectHeadingOpacity = useTransform(scrollYProgress, [0.65, 0.85], [0, 1]);
  const connectHeadingY       = useTransform(scrollYProgress, [0.65, 0.85], [30, 0]);
  const connectHeadingScale   = useTransform(scrollYProgress, [0.65, 0.85], [0.95, 1]);

  // subtitle: { opacity: [0, 1], y: [25, 0] }
  const connectSubOpacity = useTransform(scrollYProgress, [0.70, 0.90], [0, 1]);
  const connectSubY       = useTransform(scrollYProgress, [0.70, 0.90], [25, 0]);

  // cta_button: { opacity: [0, 1], y: [20, 0], scale: [0.9, 1] }
  const ctaOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);
  const ctaY       = useTransform(scrollYProgress, [0.75, 0.95], [20, 0]);
  const ctaScale   = useTransform(scrollYProgress, [0.75, 0.95], [0.9, 1]);

  // location_meta: { opacity: [0, 1], y: [15, 0] }
  const metaOpacity = useTransform(scrollYProgress, [0.80, 1.00], [0, 1]);
  const metaY       = useTransform(scrollYProgress, [0.80, 1.00], [15, 0]);

  const scrollToConnect = () => {
    if (containerRef.current) {
      const targetY = containerRef.current.offsetTop + window.innerHeight * 0.95;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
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
      className="relative w-full h-[200vh] select-none bg-[#050507]"
    >
      {/* ═══ Sticky Viewport (100vh) — holds both states with seamless transition ═══ */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-[#050507]">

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
          style={{ pointerEvents: scrollVal < 0.2 ? 'auto' : 'none' }}
          className="absolute inset-x-0 top-0 z-20 flex flex-col items-center text-center px-4 pt-28 sm:pt-32"
        >
          {/* Badge: "Hello, I'm Nikhil 👋" (Pill with departure transform) */}
          <motion.div
            style={{ opacity: pillOpacity, y: pillY }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-[#12131a]/80 backdrop-blur-md border border-white/[0.1] shadow-lg"
          >
            <span className="text-xs sm:text-sm font-medium text-zinc-200">
              Hello, I&apos;m Nikhil <span className="inline-block animate-pulse">👋</span>
            </span>
          </motion.div>

          {/* Main H1 Heading (with departure opacity, scale, and y) */}
          <motion.h1
            style={{
              opacity: headlineOpacity,
              y: headlineY,
              scale: headlineScale,
            }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08] max-w-4xl drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)]"
          >
            Architecting Scalable<br />
            Web, Machine Learning<br />
            &amp; AI
          </motion.h1>

          {/* Subtitle / Focus domains */}
          <motion.div
            style={{ opacity: subdomainsOpacity, y: subdomainsY }}
            className="flex flex-wrap items-center justify-center gap-2.5 mt-5 text-zinc-400 text-xs sm:text-sm"
          >
            <span>Full Stack Developer</span>
            <span className="text-violet-500 font-bold">•</span>
            <span>Machine Learning</span>
            <span className="text-violet-500 font-bold">•</span>
            <span>Data Science &amp; Automation</span>
          </motion.div>

          {/* Scroll cue: "/ SCROLL TO CONNECT /" (with subtle breathing bounce: y: [0, 6, 0]) */}
          <motion.button
            style={{ opacity: hintOpacity, y: hintY }}
            onClick={scrollToConnect}
            className="mt-7 flex flex-col items-center gap-1.5 cursor-pointer group focus:outline-none transition-transform hover:scale-105"
            aria-label="Scroll to connect"
          >
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#71717A] group-hover:text-white transition-colors font-mono">
              / SCROLL TO CONNECT /
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="w-4 h-4 text-[#71717A] group-hover:text-violet-300 transition-colors" />
            </motion.div>
          </motion.button>
        </div>

        {/* ═════════════════════════════════════════════════════════
            STATE 2: "Let's build something great" (Scroll Phase 3)
            Positioned above and inside the concave glowing eclipse arc
            ═════════════════════════════════════════════════════════ */}
        <div
          style={{ pointerEvents: scrollVal >= 0.6 ? 'auto' : 'none' }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-3xl mx-auto -translate-y-8 sm:-translate-y-12"
        >
          {/* Status Badge: "● AVAILABLE FOR WORK" */}
          <motion.div
            style={{ opacity: statusBadgeOpacity, y: statusBadgeY }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12131c]/90 border border-white/[0.1] shadow-md backdrop-blur-md mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10B981] animate-pulse" />
            <span className="text-[11px] font-semibold text-zinc-300 tracking-[0.18em] uppercase font-mono">
              Available For Work
            </span>
          </motion.div>

          {/* Headline: "Let's build something great" */}
          <motion.h2
            style={{
              opacity: connectHeadingOpacity,
              y: connectHeadingY,
              scale: connectHeadingScale,
            }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_4px_40px_rgba(0,0,0,0.95)]"
          >
            Let&apos;s build something{' '}
            <span className="text-[#a855f7] font-serif-italic font-normal drop-shadow-[0_0_35px_rgba(168,85,247,0.85)]">
              great
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            style={{ opacity: connectSubOpacity, y: connectSubY }}
            className="text-zinc-300/80 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed mt-4"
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
              className="group flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0d0e18]/90 border border-violet-500/40 text-white font-semibold text-sm transition-all duration-300 hover:border-violet-400 hover:bg-[#161729] hover:shadow-[0_0_35px_rgba(139,92,246,0.4)] hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
            >
              <Mail className="w-4 h-4 text-violet-300 group-hover:scale-110 transition-transform" />
              <span>Connect Now</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* ── Metadata below the glowing concave curve (State 2) ── */}
        <motion.div
          style={{
            opacity: metaOpacity,
            y: metaY,
            pointerEvents: scrollVal >= 0.75 ? 'auto' : 'none',
          }}
          className="absolute bottom-16 inset-x-0 z-20 flex flex-col items-center gap-3 text-center pointer-events-none"
        >
          <span className="text-[11px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
            NEW DELHI, INDIA · AVAILABLE FOR WORK
          </span>
          <div className="flex gap-4 text-zinc-400 pointer-events-auto">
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

        {/* ── Floating Control: Bottom-Left Stylized 'N' Icon Button ── */}
        <div className="fixed bottom-6 left-6 z-30 pointer-events-auto">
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

        {/* ── Floating Control: Bottom-Center Anchor Toggle on Horizon Arc ── */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
          <button
            onClick={scrollToConnect}
            aria-label="Scroll or explore"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0a0b10]/90 border border-white/20 shadow-2xl flex items-center justify-center text-zinc-300 hover:text-white hover:scale-110 hover:border-violet-400 transition-all cursor-pointer backdrop-blur-md group"
          >
            <svg
              className="w-4 h-4 text-violet-300 group-hover:text-white transition-colors"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3a9 9 0 0 1 6.36 15.36L12 12" />
              <path d="M12 3a9 9 0 0 0-6.36 15.36L12 12" />
              <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            </svg>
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

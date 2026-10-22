'use client';

import React, { useEffect, useState, useRef, Suspense } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { BlackHoleModel } from '@/components/scenes/BlackHoleModel';
import { useNav } from '@/components/contexts/NavigationContext';
import { ChevronDown, Mail, Send, CheckCircle2, AlertCircle, X } from 'lucide-react';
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
  const [scrollValue, setScrollValue] = useState(0);

  const { setCurrentSection } = useNav();

  useEffect(() => {
    setMounted(true);
    setCurrentSection('hero');
  }, [setCurrentSection]);

  // Track scroll across the 220vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  // Push scroll value into Three.js scene
  useEffect(() => {
    return smoothProgress.on('change', (v) => {
      setScrollValue(v);
      setCurrentSection(v > 0.45 ? 'contact' : 'hero');
    });
  }, [smoothProgress, setCurrentSection]);

  // ─── Hero text: fades up and out as user begins scrolling ───
  const heroOpacity  = useTransform(smoothProgress, [0, 0.28], [1, 0]);
  const heroY        = useTransform(smoothProgress, [0, 0.28], [0, -55]);

  // ─── "Let's build something great": rises in after hero fades ───
  const connectOpacity = useTransform(smoothProgress, [0.32, 0.68], [0, 1]);
  const connectY       = useTransform(smoothProgress, [0.32, 0.68], [80, 0]);
  const connectScale   = useTransform(smoothProgress, [0.32, 0.68], [0.92, 1]);

  // ─── Perspective grid fades in with the connect section ───
  const gridOpacity  = useTransform(smoothProgress, [0.28, 0.72], [0, 0.45]);
  const gridRotateX  = useTransform(smoothProgress, [0.28, 0.72], [82, 65]);

  const scrollToConnect = () => {
    if (containerRef.current) {
      // Scroll to 55% of the container height to land on the connect section
      const top = containerRef.current.offsetTop + window.innerHeight;
      window.scrollTo({ top, behavior: 'smooth' });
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
      className="relative w-full h-[220vh] select-none"
    >
      {/* ═══ Sticky viewport — everything inside scrolls as one unit ═══ */}
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">

        {/* ── 3D Canvas: full-bleed behind everything ── */}
        <div className="absolute inset-0 z-0">
          {mounted && (
            <Canvas
              camera={{ position: [0, 0, 4.8], fov: 52 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: false }}
              className="w-full h-full"
            >
              <Suspense fallback={null}>
                <BlackHoleModel scrollProgress={scrollValue} />
              </Suspense>
            </Canvas>
          )}
        </div>

        {/* ── Perspective grid floor (revealed when "Let's build" appears) ── */}
        <motion.div
          style={{ opacity: gridOpacity, rotateX: gridRotateX }}
          className="absolute bottom-0 inset-x-0 h-72 perspective-grid pointer-events-none z-10"
        />

        {/* ── Soft bottom gradient to blend canvas into content ── */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />

        {/* ═══════════════════════════════════════════════════════
            SECTION A — HERO (visible at scroll 0%)
            ═══════════════════════════════════════════════════════ */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-x-0 top-0 z-20 flex flex-col items-center text-center px-4 pt-28 sm:pt-32 pointer-events-none"
        >
          {/* "Hello I'm Nikhil" badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-zinc-900/90 border border-white/10 shadow-md">
            <span className="text-xs sm:text-sm font-medium text-zinc-200">
              Hello, I&apos;m Nikhil <span className="animate-pulse inline-block">👋</span>
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05] max-w-3xl drop-shadow-[0_4px_32px_rgba(0,0,0,0.8)]">
            Architecting Scalable<br />Web, Machine Learning<br />&amp; AI
          </h1>

          {/* Sub-roles */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5 text-zinc-400 text-xs sm:text-sm">
            <span>Full Stack Developer</span>
            <span className="text-violet-500">•</span>
            <span>Machine Learning</span>
            <span className="text-violet-500">•</span>
            <span>Data Science &amp; Automation</span>
          </div>

          {/* Scroll cue */}
          <button
            onClick={scrollToConnect}
            className="pointer-events-auto mt-9 flex flex-col items-center gap-1 cursor-pointer group focus:outline-none"
            aria-label="Scroll to connect"
          >
            <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-400 group-hover:text-white transition-colors font-medium">
              Scroll to connect
            </span>
            <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
              <ChevronDown className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
            </motion.div>
          </button>
        </motion.div>

        {/* ═══════════════════════════════════════════════════════
            SECTION B — "Let's build something great" (scroll ~50%)
            ═══════════════════════════════════════════════════════ */}
        <motion.div
          style={{ opacity: connectOpacity, y: connectY, scale: connectScale }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-3xl mx-auto space-y-6"
        >
          {/* Available badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full cosmic-glass-pill shadow-lg">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="text-xs font-medium text-zinc-300 tracking-widest uppercase font-mono">
              Available for Work
            </span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-tight drop-shadow-[0_4px_40px_rgba(0,0,0,0.9)]">
            Let&apos;s build something{' '}
            <span className="text-violet-400 drop-shadow-[0_0_40px_rgba(168,85,247,0.8)]">
              great
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-zinc-300/80 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Product design, front-end and AI-accelerated delivery — end to end.
          </p>

          {/* Connect Now button */}
          <button
            onClick={() => setFormOpen(true)}
            className="flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0f0e1e] border border-violet-500/50 text-white font-semibold text-sm transition-all duration-300 hover:border-violet-400 hover:bg-[#1a1730] hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Mail className="w-4 h-4 text-violet-300" />
            <span>Connect Now</span>
          </button>

          {/* Location + socials */}
          <div className="flex flex-col items-center gap-3 text-[10px] text-zinc-500 font-mono tracking-widest uppercase pt-2">
            <span>New Delhi, India · Available for Work</span>
            <div className="flex gap-4 text-zinc-400">
              <a href="https://github.com/Nikhil-Yadav15" target="_blank" rel="noopener noreferrer"
                className="hover:text-white transition-colors p-1.5" aria-label="GitHub">
                <FaGithub className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com/in/nikhil-yadav" target="_blank" rel="noopener noreferrer"
                className="hover:text-white transition-colors p-1.5" aria-label="LinkedIn">
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* ── Aperture / Lens badge pinned at the very bottom center ── */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30">
          <button
            onClick={scrollToConnect}
            aria-label="Scroll"
            className="w-9 h-9 rounded-full bg-black/80 border border-white/20 shadow-lg flex items-center justify-center text-white/70 hover:text-white hover:scale-110 hover:border-violet-400 transition-all cursor-pointer"
          >
            <svg className="w-4 h-4 text-violet-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3a9 9 0 0 1 6.36 15.36L12 12" />
              <path d="M12 3a9 9 0 0 0-6.36 15.36L12 12" />
              <circle cx="12" cy="12" r="2.5" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>

      {/* ═══ Contact modal (fixed, triggered by Connect Now) ═══ */}
      <AnimatePresence>
        {formOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setFormOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              className="relative z-10 w-full max-w-lg p-7 rounded-3xl bg-[#0d0e14] border border-white/10 shadow-2xl"
            >
              <button onClick={() => setFormOpen(false)}
                className="absolute top-5 right-5 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer">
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
                    <input {...register(field)} type={type} placeholder={placeholder}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500 transition-colors" />
                    {errors[field] && (
                      <span className="text-xs text-red-400 mt-1 block">{errors[field].message}</span>
                    )}
                  </div>
                ))}

                <div>
                  <textarea {...register('message')} placeholder="Your Message..." rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900/80 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500 transition-colors resize-none" />
                  {errors.message && <span className="text-xs text-red-400 mt-1 block">{errors.message.message}</span>}
                </div>

                <button type="submit" disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-white text-zinc-950 font-semibold text-sm hover:bg-zinc-100 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-colors">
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

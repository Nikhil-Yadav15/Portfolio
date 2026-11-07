'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, ArrowUpRight, FileText, Sparkles, X, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useNav } from '@/components/contexts/NavigationContext';
import { PORTFOLIO } from '@/data/portfolio';

// ── Outro Choreography 2-Beat Sequence with Weighted Kinetic Friction ──
// Track: 240dvh (140dvh of scrollable runway for tactile weight and deliberate pacing)
// Beat 1: "that's all from my side." (0.00 → 0.46)
// Beat 2: Direct Links Beat (0.50 → 1.00)
const BEAT1 = {
  from: 0.02,
  to: 0.28,
  lines: [
    [{ text: "that's" }, { text: "all" }, { text: "from" }],
    [
      { text: "my", className: "font-serif italic font-normal" },
      { text: "side.", className: "font-serif italic font-normal" },
    ],
  ],
};

// ── Per-Word Deep Optical Rack-Focus Kinetic Component ──
function OutroWord({ word, progress, start, end }) {
  // Heavy bokeh blur (14px) down to razor-sharp (0px), opacity 0.06 -> 1.0
  const opacity = useTransform(progress, [start, end], [0.06, 1.0]);
  const y = useTransform(progress, [start, end], ['0.22em', '0em']);
  const blurVal = useTransform(progress, [start, end], [14, 0]);
  const filter = useTransform(blurVal, (b) => `blur(${b}px)`);

  return (
    <motion.span
      className={`inline-block will-change-transform will-change-opacity ${word.className ?? ''}`}
      style={{ opacity, y, filter }}
    >
      {word.text}
    </motion.span>
  );
}

// ── Typographic Beat Component (Beat 1: "that's all from my side.") ──
function OutroBeat({ beat, progress }) {
  // Extended reading window for prominent text visibility on mobile (active until 0.44, fades 0.44 -> 0.54)
  const opacity = useTransform(
    progress,
    [0.0, 0.02, 0.44, 0.54],
    [1, 1, 1, 0]
  );

  // Floats upward as it exits
  const y = useTransform(
    progress,
    [0.0, 0.02, 0.44, 0.54],
    [0, 0, 0, -40]
  );

  // Dissolves into exit optical blur
  const exitBlur = useTransform(progress, [0.44, 0.54], [0, 10]);
  const exitFilter = useTransform(exitBlur, (b) => `blur(${b}px)`);

  // Organic Hand-drawn SVG Underline drawing progress tied to scroll (0.22 -> 0.36)
  const underlineDraw = useTransform(progress, [0.22, 0.36], [0, 1]);
  const strokeDasharray = useTransform(underlineDraw, (v) => `${v} 1`);
  const underlineOpacity = useTransform(progress, [0.20, 0.24], [0, 1]);

  const allWords = beat.lines.flat();
  // Rack focus staggered across 0.02 to 0.28 (deliberate, weighted friction)
  const rackDuration = beat.to - beat.from; // 0.26
  const wordStep = rackDuration / allWords.length; // ~0.052
  const lineOffsets = beat.lines.map((_, lineIdx) =>
    beat.lines.slice(0, lineIdx).reduce((acc, line) => acc + line.length, 0)
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center gap-1 sm:gap-2 px-4 will-change-transform will-change-opacity pointer-events-none"
      style={{ opacity, y, filter: exitFilter }}
    >
      {beat.lines.map((line, lineIdx) => {
        const isSecondLine = lineIdx === 1;

        if (isSecondLine) {
          return (
            <div
              key={lineIdx}
              className="relative flex flex-col items-center"
            >
              <div className="flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-4 md:gap-x-6 text-[1.85rem] xs:text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-serif italic font-normal tracking-tight text-white leading-[1.08]">
                {line.map((wordObj, wordIdx) => {
                  const start = beat.from + wordStep * (lineOffsets[lineIdx] + wordIdx);
                  const end = start + wordStep * 1.4;
                  return (
                    <OutroWord
                      key={`${lineIdx}-${wordObj.text}`}
                      word={wordObj}
                      progress={progress}
                      start={start}
                      end={end}
                    />
                  );
                })}
              </div>

              {/* Hand-Drawn SVG Underline beneath "my side." (Both Desktop & Mobile) */}
              <div className="w-full max-w-[200px] xs:max-w-[250px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[540px] -mt-1 sm:-mt-2 md:-mt-3 px-1">
                <svg
                  viewBox="0 0 400 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-3 sm:h-4.5 md:h-5.5 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="outro-underline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#a855f7" />
                      <stop offset="50%" stopColor="#c084fc" />
                      <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M4 14c40-10 70 6 112 2s64-12 104-6 62 10 96 4 52-8 80-4"
                    stroke="url(#outro-underline-grad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDashoffset={0}
                    style={{
                      strokeDasharray,
                      opacity: underlineOpacity,
                      filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.75))',
                    }}
                  />
                </svg>
              </div>
            </div>
          );
        }

        return (
          <div
            key={lineIdx}
            className="flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-4 md:gap-x-6 text-[1.85rem] xs:text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.08] font-heading"
          >
            {line.map((wordObj, wordIdx) => {
              const start = beat.from + wordStep * (lineOffsets[lineIdx] + wordIdx);
              const end = start + wordStep * 1.4;
              return (
                <OutroWord
                  key={`${lineIdx}-${wordObj.text}`}
                  word={wordObj}
                  progress={progress}
                  start={start}
                  end={end}
                />
              );
            })}
          </div>
        );
      })}
    </motion.div>
  );
}

// ── Links Beat (Directly follows Beat 1) ──
function ContactLinksBeat({ progress, onEmailClick, onResumeClick }) {
  // Enters with optical rack-focus from 0.58, fully crisp by 0.72, remains steady & interactive through 1.00
  const opacity = useTransform(progress, [0.58, 0.72], [0, 1]);
  const y = useTransform(progress, [0.58, 0.72], [40, 0]);
  const scale = useTransform(progress, [0.58, 0.72], [0.95, 1.0]);
  const blurVal = useTransform(progress, [0.58, 0.72], [14, 0]);
  const filter = useTransform(blurVal, (b) => `blur(${b}px)`);
  const pointerEvents = useTransform(progress, (p) => (p >= 0.60 ? 'auto' : 'none'));

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 will-change-transform will-change-opacity z-20"
      style={{ opacity, y, scale, filter, pointerEvents }}
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center space-y-6 sm:space-y-8">

        {/* Minimalist Contact Pill */}
        <div className="inline-flex items-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-violet-300 bg-white/[0.04] border border-white/[0.08] shadow-sm">
            <Sparkles className="w-3 h-3 text-violet-400" />
            <span>Contact</span>
          </span>
        </div>

        {/* Editorial Header */}
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight font-heading">
            Thank you <span className="font-serif italic font-normal text-zinc-400">for visiting!</span>
          </h2>
          <p className="text-zinc-400 text-xs sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed px-2">
            Let&apos;s work together! You can also say hi to me on
          </p>
        </div>

        {/* Contact Action Pills Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 pt-2">
          <button
            onClick={onEmailClick}
            className="group inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[42px] rounded-full bg-zinc-900/90 border border-white/10 hover:border-violet-400/50 hover:bg-zinc-800/90 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-200 cursor-pointer shadow-lg active:scale-95"
          >
            <Mail className="w-3.5 h-3.5 text-violet-400 transition-transform group-hover:scale-110" />
            <span>Email</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </button>

          <a
            href={PORTFOLIO.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[42px] rounded-full bg-zinc-900/90 border border-white/10 hover:border-blue-400/50 hover:bg-zinc-800/90 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-200 cursor-pointer shadow-lg active:scale-95"
          >
            <FaLinkedin className="w-3.5 h-3.5 text-blue-400 transition-transform group-hover:scale-110" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          <a
            href={PORTFOLIO.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[42px] rounded-full bg-zinc-900/90 border border-white/10 hover:border-violet-400/50 hover:bg-zinc-800/90 text-xs sm:text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-200 cursor-pointer shadow-lg active:scale-95"
          >
            <FaGithub className="w-3.5 h-3.5 text-zinc-300 transition-transform group-hover:scale-110" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>

          <button
            onClick={onResumeClick}
            className="group inline-flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 min-h-[42px] rounded-full bg-white text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-all duration-200 cursor-pointer shadow-xl active:scale-95"
          >
            <FileText className="w-3.5 h-3.5 text-zinc-900 transition-transform group-hover:scale-110" />
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </button>
        </div>

        {/* Direct Email Link */}
        <div className="pt-2">
          <a
            href={`mailto:${PORTFOLIO.personal.email}`}
            className="text-xs sm:text-sm font-mono text-zinc-400 hover:text-white transition-colors"
          >
            {PORTFOLIO.personal.email}
          </a>
        </div>

      </div>
    </motion.div>
  );
}

export default function ContactSection() {
  const [showModal, setShowModal] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null); // 'success' | 'error' | null
  const { setToNavigate } = useNav();
  const outroTrackRef = useRef(null);

  // ── Scroll Progress across the 240dvh Outro Track ──
  // offset starts at 'start start' so that the blur rack-focus starts cleanly once the stage is pinned at the top
  const { scrollYProgress } = useScroll({
    target: outroTrackRef,
    offset: ['start start', 'end end'],
  });

  const handleEmailClick = () => setShowModal(true);

  const onResumeClick = () => {
    window.open(PORTFOLIO.personal.resumeUrl, '_blank');
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-[#060112] text-white select-none">

      {/* ═════════════════════════════════════════════════════════════
          1. OUTRO STAGE: 2-BEAT SEQUENTIAL SCROLL WITH WEIGHTED FRICTION
          - Runway: 240dvh gives authentic kinetic resistance and scroll weight
          - Beat 1 (0.00 → 0.46): "that's all from my side." with 14px optical rack-focus
          - Reading Window (0.24 → 0.36): Crisp, centered, legible
          - Beat 2 (0.50 → 1.00): Direct Links Beat (Email, LinkedIn, GitHub, Resume)
          ═════════════════════════════════════════════════════════════ */}
      <div ref={outroTrackRef} className="relative w-full h-[320dvh] md:h-[240dvh] z-10">
        <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex items-center justify-center bg-[#060112]">

          {/* Subtle Ambient Cosmic Glows matching website identity */}
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <div className="w-[680px] h-[400px] bg-violet-600/15 rounded-full blur-[160px]" />
            <div className="absolute top-1/4 right-1/4 w-[420px] h-[420px] bg-indigo-600/10 rounded-full blur-[140px]" />
          </div>

          {/* Container for the Beats */}
          <div className="relative z-10 w-full max-w-5xl h-full flex items-center justify-center">
            {/* Beat 1: "that's all from my side." */}
            <OutroBeat
              beat={BEAT1}
              progress={scrollYProgress}
            />

            {/* Direct Links Beat: Action Pills & Contact */}
            <ContactLinksBeat
              progress={scrollYProgress}
              onEmailClick={handleEmailClick}
              onResumeClick={onResumeClick}
            />
          </div>

        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════
          2. BASE FOOTER & COLOPHON
          - Follows naturally in normal document flow below the outro track
          - Navigation links, copyright, and watermark
          ═════════════════════════════════════════════════════════════ */}
      <footer className="relative w-full bg-[#060112] px-6 sm:px-10 lg:px-16 pt-10 pb-12 border-t border-white/[0.08]">
        <div className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO.personal.name} · {PORTFOLIO.personal.location}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => setToNavigate('hero')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => setToNavigate('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => setToNavigate('projects')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Portfolio
            </button>
            <button
              onClick={() => setToNavigate('tech')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Tech Stack
            </button>
            <button
              onClick={scrollToTop}
              className="hover:text-white transition-colors cursor-pointer flex items-center gap-1 group text-zinc-400"
            >
              <span>Top</span>
              <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
            </button>
          </div>
        </div>

        {/* Giant Typographic Watermark */}
        <div className="relative w-full overflow-hidden text-center select-none pointer-events-none pt-10 pb-4">
          <span className="text-[13dvw] font-black tracking-tighter text-white/[0.03] leading-none whitespace-nowrap block font-heading">
            {PORTFOLIO.personal.name.toUpperCase()}
          </span>
        </div>
      </footer>

      {/* ── Quick Contact Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div
            className="relative z-10 w-full max-w-md bg-[#0c0916] border border-violet-500/30 rounded-2xl shadow-[0_0_60px_rgba(139,92,246,0.25)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => { setShowModal(false); setSubmitResult(null); }}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {submitResult === 'success' ? (
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                <h3 className="text-xl font-bold text-white font-heading">Message Sent!</h3>
                <p className="text-zinc-400 text-sm">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                <button onClick={() => { setShowModal(false); setSubmitResult(null); }} className="mt-2 px-6 py-2 rounded-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors">Done</button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-white mb-1 font-heading">Send a Message</h3>
                <p className="text-zinc-400 text-sm mb-6">I read every message and reply within 48 hours.</p>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setSubmitting(true);
                    setSubmitResult(null);
                    try {
                      const res = await fetch('/api/contact', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(formState),
                      });
                      if (res.ok) {
                        setSubmitResult('success');
                        setFormState({ name: '', email: '', subject: '', message: '' });
                      } else {
                        setSubmitResult('error');
                      }
                    } catch {
                      setSubmitResult('error');
                    } finally {
                      setSubmitting(false);
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your name"
                      required
                      minLength={2}
                      value={formState.name}
                      onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
                      className="col-span-1 w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500/60 transition-colors"
                    />
                    <input
                      type="email"
                      placeholder="Your email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
                      className="col-span-1 w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500/60 transition-colors"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Subject"
                    required
                    minLength={3}
                    value={formState.subject}
                    onChange={(e) => setFormState(s => ({ ...s, subject: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500/60 transition-colors"
                  />
                  <textarea
                    placeholder="Your message..."
                    required
                    minLength={10}
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-violet-500/60 transition-colors resize-none"
                  />
                  {submitResult === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>Something went wrong. Try emailing directly.</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors"
                  >
                    {submitting ? (
                      <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    {submitting ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
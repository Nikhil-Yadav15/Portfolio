'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Mail, ArrowUpRight, FileText, Sparkles, Copy, Check } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useNav } from '@/components/contexts/NavigationContext';
import { PORTFOLIO } from '@/data/portfolio';

const BEAT1 = {
  from: 0.02,
  to: 0.28,
  lines: [
    [{ text: "that's" }, { text: 'all' }, { text: 'from' }],
    [
      { text: 'my', className: 'font-serif italic font-normal' },
      { text: 'side.', className: 'font-serif italic font-normal' },
    ],
  ],
};

function OutroWord({ word, progress, start, end, reduced }) {
  const opacity = useTransform(progress, [start, end], [reduced ? 0.35 : 0.08, 1]);
  const y = useTransform(progress, [start, end], [reduced ? '0em' : '0.2em', '0em']);
  const blurVal = useTransform(progress, [start, end], [reduced ? 0 : 12, 0]);
  const filter = useTransform(blurVal, (b) => (b > 0.2 ? `blur(${b}px)` : 'none'));

  return (
    <motion.span
      className={`inline-block will-change-transform ${word.className ?? ''}`}
      style={{ opacity, y, filter }}
    >
      {word.text}
    </motion.span>
  );
}

function OutroBeat({ beat, progress, reduced }) {
  const opacity = useTransform(progress, [0.0, 0.02, 0.42, 0.52], [1, 1, 1, 0]);
  const y = useTransform(progress, [0.0, 0.02, 0.42, 0.52], [0, 0, 0, reduced ? 0 : -36]);
  const exitBlur = useTransform(progress, [0.42, 0.52], [0, reduced ? 0 : 8]);
  const exitFilter = useTransform(exitBlur, (b) => (b > 0.2 ? `blur(${b}px)` : 'none'));

  const underlineDraw = useTransform(progress, [0.22, 0.36], [0, 1]);
  const strokeDasharray = useTransform(underlineDraw, (v) => `${v} 1`);
  const underlineOpacity = useTransform(progress, [0.2, 0.24], [0, 1]);

  const allWords = beat.lines.flat();
  const wordStep = (beat.to - beat.from) / allWords.length;
  const lineOffsets = beat.lines.map((_, lineIdx) =>
    beat.lines.slice(0, lineIdx).reduce((acc, line) => acc + line.length, 0)
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center gap-1 sm:gap-2 px-4 pointer-events-none"
      style={{ opacity, y, filter: exitFilter }}
    >
      {beat.lines.map((line, lineIdx) => {
        const isSecondLine = lineIdx === 1;

        if (isSecondLine) {
          return (
            <div key={lineIdx} className="relative flex flex-col items-center">
              <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-4 md:gap-x-6 text-[2rem] sm:text-6xl md:text-7xl lg:text-8xl font-serif italic font-normal tracking-tight text-white leading-[1.08]">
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
                      reduced={reduced}
                    />
                  );
                })}
              </div>
              <div className="w-full max-w-[200px] sm:max-w-[380px] md:max-w-[460px] lg:max-w-[540px] -mt-1 sm:-mt-2 md:-mt-3 px-1">
                <svg
                  viewBox="0 0 400 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-3 sm:h-4 md:h-5 overflow-visible"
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
            className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-4 md:gap-x-6 text-[2rem] sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.08] font-heading"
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
                  reduced={reduced}
                />
              );
            })}
          </div>
        );
      })}
    </motion.div>
  );
}

function ContactLinksBeat({ progress, reduced, active, copied, onCopyEmail }) {
  const opacity = useTransform(progress, [0.56, 0.7], [0, 1]);
  const y = useTransform(progress, [0.56, 0.7], [reduced ? 0 : 32, 0]);
  const scale = useTransform(progress, [0.56, 0.7], [reduced ? 1 : 0.96, 1]);
  const blurVal = useTransform(progress, [0.56, 0.7], [reduced ? 0 : 12, 0]);
  const filter = useTransform(blurVal, (b) => (b > 0.2 ? `blur(${b}px)` : 'none'));

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20"
      style={{
        opacity,
        y,
        scale,
        filter,
        pointerEvents: active ? 'auto' : 'none',
      }}
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center space-y-6 sm:space-y-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] text-violet-300 bg-white/[0.04] border border-white/10">
            <Sparkles className="w-3 h-3 text-violet-300" aria-hidden="true" />
            <span>Contact</span>
          </span>
        </div>

        <div className="space-y-3">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight font-heading">
            Thank you{' '}
            <span className="font-serif italic font-normal text-zinc-300">
              for visiting!
            </span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed px-2">
            Let&apos;s work together. Reach out directly or find me on LinkedIn and GitHub.
          </p>
        </div>

        {/* Action Pills Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 pt-1">
          <a
            href={`mailto:${PORTFOLIO.personal.email}`}
            className="group inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#120c26]/90 border border-white/12 hover:border-violet-400/55 hover:bg-[#1a1135] text-sm font-medium text-zinc-100 hover:text-white transition-[background-color,border-color,color,transform] duration-200 shadow-lg active:scale-95"
          >
            <Mail className="w-4 h-4 text-violet-300 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            <span>Email</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#120c26]/90 border border-white/12 hover:border-sky-400/55 hover:bg-[#1a1135] text-sm font-medium text-zinc-100 hover:text-white transition-[background-color,border-color,color,transform] duration-200 shadow-lg active:scale-95"
          >
            <FaLinkedin className="w-4 h-4 text-sky-400 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#120c26]/90 border border-white/12 hover:border-violet-400/55 hover:bg-[#1a1135] text-sm font-medium text-zinc-100 hover:text-white transition-[background-color,border-color,color,transform] duration-200 shadow-lg active:scale-95"
          >
            <FaGithub className="w-4 h-4 text-zinc-200 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>

          <a
            href={PORTFOLIO.personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-200 transition-[background-color,transform] duration-200 shadow-xl active:scale-95"
          >
            <FileText className="w-4 h-4 text-zinc-900 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-900 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>

        {/* Direct Email + One-Click Copy Pill */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <a
            href={`mailto:${PORTFOLIO.personal.email}`}
            className="text-xs sm:text-sm font-mono text-zinc-300 hover:text-white transition-colors underline decoration-white/20 underline-offset-4"
          >
            {PORTFOLIO.personal.email}
          </a>
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[34px] rounded-full border text-[11px] font-mono font-medium transition-colors cursor-pointer ${
              copied
                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                : 'bg-white/[0.05] border-white/12 text-zinc-200 hover:border-violet-400/50 hover:text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? `Copied ${PORTFOLIO.personal.email} to clipboard` : ''}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ContactSection() {
  const { setToNavigate } = useNav();
  const outroTrackRef = useRef(null);
  const copyTimerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [linksActive, setLinksActive] = useState(false);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: outroTrackRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      const next = v >= 0.58;
      setLinksActive((prev) => (prev === next ? prev : next));
    });
  }, [scrollYProgress]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.personal.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO.personal.email}`;
    }
  }, []);

  return (
    <section className="relative w-full bg-[#060112] text-white">
      {/* Tightened Outro Stage (snappier on both mobile and desktop) */}
      <div ref={outroTrackRef} className="relative w-full h-[185dvh] md:h-[195dvh] z-10">
        {/* Direct anchor for navbar/CTA "Contact" jumps — lands on revealed links */}
        <div
          id="contact-links"
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[100dvh] pointer-events-none"
        />
        <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex items-center justify-center bg-[#060112]">
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center" aria-hidden="true">
            <div className="w-[680px] h-[400px] bg-violet-600/14 rounded-full blur-[160px]" />
            <div className="absolute top-1/4 right-1/4 w-[420px] h-[420px] bg-indigo-600/10 rounded-full blur-[140px]" />
          </div>

          <div className="relative z-10 w-full max-w-5xl h-full flex items-center justify-center">
            <OutroBeat beat={BEAT1} progress={scrollYProgress} reduced={prefersReduced} />
            <ContactLinksBeat
              progress={scrollYProgress}
              reduced={prefersReduced}
              active={linksActive}
              copied={copied}
              onCopyEmail={handleCopyEmail}
            />
          </div>
        </div>
      </div>

      {/* Footer & Colophon (WCAG AA+ zinc-400 text on #060112) */}
      <footer className="relative w-full bg-[#060112] px-6 sm:px-10 lg:px-16 pt-10 pb-12 border-t border-white/10">
        <div className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO.personal.name} · {PORTFOLIO.personal.location}. All rights reserved.
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={() => setToNavigate('hero')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setToNavigate('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => setToNavigate('projects')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => setToNavigate('tech')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Stack
            </button>
            <button
              type="button"
              onClick={() => setToNavigate('hero')}
              className="hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1 group text-zinc-300"
            >
              <span>Top</span>
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5">
                ↑
              </span>
            </button>
          </nav>
        </div>

        {/* Typographic Watermark */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden text-center select-none pointer-events-none pt-10 pb-4"
        >
          <span className="text-[13dvw] font-black tracking-tighter text-white/[0.035] leading-none whitespace-nowrap block font-heading">
            {PORTFOLIO.personal.name.toUpperCase()}
          </span>
        </div>
      </footer>
    </section>
  );
}

'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { useNav } from '@/components/contexts/NavigationContext';
import { PORTFOLIO } from '@/data/portfolio';

const BEAT1 = {
  from: 0.02,
  to: 0.24,
  lines: [
    [{ text: "that's" }, { text: 'all' }, { text: 'from' }],
    [
      { text: 'my', className: 'font-serif italic font-normal' },
      { text: 'side.', className: 'font-serif italic font-normal' },
    ],
  ],
};

function OutroWord({ word, progress, start, end, reduced }) {
  const opacity = useTransform(progress, [start, end], [reduced ? 0.6 : 0.36, 1]);
  const y = useTransform(progress, [start, end], [reduced ? '0em' : '0.12em', '0em']);
  const blurVal = useTransform(progress, [start, end], [reduced ? 0 : 4, 0]);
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
  const opacity = useTransform(progress, [0.0, 0.02, 0.4, 0.52], [1, 1, 1, 0]);
  const y = useTransform(progress, [0.0, 0.02, 0.4, 0.52], [0, 0, 0, reduced ? 0 : -28]);
  const exitBlur = useTransform(progress, [0.4, 0.52], [0, reduced ? 0 : 5]);
  const exitFilter = useTransform(exitBlur, (b) => (b > 0.2 ? `blur(${b}px)` : 'none'));

  const underlineDraw = useTransform(progress, [0.2, 0.34], [0, 1]);
  const strokeDasharray = useTransform(underlineDraw, (v) => `${v} 1`);
  const underlineOpacity = useTransform(progress, [0.18, 0.22], [0, 1]);

  const allWords = beat.lines.flat();
  const wordStep = (beat.to - beat.from) / allWords.length;
  const lineOffsets = beat.lines.map((_, lineIdx) =>
    beat.lines.slice(0, lineIdx).reduce((acc, line) => acc + line.length, 0)
  );

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center gap-1 sm:gap-2 px-5 pointer-events-none"
      style={{ opacity, y, filter: exitFilter }}
    >
      {beat.lines.map((line, lineIdx) => {
        const isSecondLine = lineIdx === 1;

        if (isSecondLine) {
          return (
            <div key={lineIdx} className="relative flex flex-col items-center">
              <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-4 md:gap-x-6 text-[2.1rem] sm:text-6xl md:text-7xl lg:text-8xl font-serif italic font-normal tracking-tight text-white leading-[1.08]">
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
              <div className="w-full max-w-[200px] sm:max-w-[360px] md:max-w-[440px] lg:max-w-[520px] -mt-1 sm:-mt-2 px-1">
                <svg
                  viewBox="0 0 400 22"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-3 sm:h-4 md:h-5 overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="outro-underline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f59e0b" />
                      <stop offset="50%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#d97706" />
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
                      filter: 'drop-shadow(0 0 8px rgba(245, 158, 11, 0.75))',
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
            className="flex flex-wrap items-baseline justify-center gap-x-2.5 sm:gap-x-4 md:gap-x-6 text-[2.1rem] sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.08] font-heading"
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
  const opacity = useTransform(progress, [0.54, 0.68], [0, 1]);
  const y = useTransform(progress, [0.54, 0.68], [reduced ? 0 : 24, 0]);
  const scale = useTransform(progress, [0.54, 0.68], [reduced ? 1 : 0.97, 1]);

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-20"
      style={{
        opacity,
        y,
        scale,
        pointerEvents: active ? 'auto' : 'none',
      }}
    >
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
        {/* Plain tracked eyebrow matching Hero & About */}
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 mb-5">
          Contact
        </p>

        <h2 className="text-3xl sm:text-5xl md:text-[3.75rem] font-bold tracking-[-0.03em] text-white leading-[1.08] font-heading">
          Thank you{' '}
          <span className="font-serif italic font-normal text-amber-200 whitespace-nowrap">
            for visiting.
          </span>
        </h2>

        <p className="text-slate-300 text-sm sm:text-base md:text-[1.0625rem] max-w-md mx-auto leading-relaxed mt-5">
          Open to internships, freelance projects, and engineering roles.
        </p>

        {/* One crisp primary button + calm inline secondary links (no pill parade) */}
        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${PORTFOLIO.personal.email}`}
            className="group inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm transition-[background-color,transform] duration-200 shadow-[0_10px_35px_rgba(0,0,0,0.45)] active:scale-95"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email me</span>
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
            className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer min-h-[36px] ${copied ? 'text-emerald-300' : 'text-zinc-300 hover:text-white'
              }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>

          <span aria-hidden="true" className="hidden sm:inline text-white/20">
            ·
          </span>

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
            <a
              href={PORTFOLIO.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Plain direct email address underneath */}
        <a
          href={`mailto:${PORTFOLIO.personal.email}`}
          className="mt-7 text-xs sm:text-sm font-mono text-zinc-400 hover:text-white transition-colors underline decoration-white/15 underline-offset-4"
        >
          {PORTFOLIO.personal.email}
        </a>

        <span className="sr-only" aria-live="polite">
          {copied ? `Copied ${PORTFOLIO.personal.email} to clipboard` : ''}
        </span>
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
      const next = v >= 0.56;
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
    <section className="relative w-full bg-[#09090b] text-white">
      {/* Tightened Outro Stage */}
      <div ref={outroTrackRef} className="relative w-full h-[160dvh] md:h-[175dvh] z-10">
        {/* Direct anchor for navbar/CTA "Contact" jumps — lands straight on revealed links */}
        <div
          id="contact-links"
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[100dvh] pointer-events-none"
        />
        <div className="sticky top-0 w-full h-[100dvh] overflow-hidden flex items-center justify-center bg-[#09090b]">
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center" aria-hidden="true">
            <div className="w-[640px] h-[380px] bg-amber-600/12 rounded-full blur-[160px]" />
            <div className="absolute top-1/4 right-1/4 w-[380px] h-[380px] bg-amber-700/8 rounded-full blur-[140px]" />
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

      {/* Footer & Colophon */}
      <footer className="relative w-full bg-[#09090b] px-6 sm:px-10 lg:px-16 pt-10 pb-12 border-t border-white/10">
        <div className="w-full max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-400 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO.personal.name} · {PORTFOLIO.personal.location}
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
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

        {/* Giant Typographic Watermark */}
        <div
          aria-hidden="true"
          className="relative w-full overflow-hidden text-center select-none pointer-events-none pt-10 pb-4"
        >
          <span className="text-[12.5dvw] font-black tracking-tighter bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent bg-clip-text text-transparent leading-none whitespace-nowrap block font-heading">
            {PORTFOLIO.personal.name.toUpperCase()}
          </span>
        </div>
      </footer>
    </section>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useNav } from '@/components/contexts/NavigationContext';

/**
 * ScrollProgressButton
 * - Mobile (< sm): razor-thin 2px reading-progress bar pinned to the top edge
 * - Desktop (sm+): floating bottom-right circular progress ring back-to-top button
 */
export default function ScrollProgressButton() {
  const { setToNavigate } = useNav();
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      const shouldShow = window.scrollY > window.innerHeight * 0.6;
      setVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Mobile Top Edge Hairline Scroll Progress */}
      <div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-[2px] z-[60] pointer-events-none sm:hidden bg-white/[0.04]"
      >
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="h-full w-full bg-gradient-to-r from-violet-400 via-fuchsia-300 to-indigo-400"
        />
      </div>

      {/* Desktop Circular Progress Ring Back-to-Top Button */}
      <motion.button
        type="button"
        onClick={() => setToNavigate('hero')}
        aria-label="Back to top"
        initial={false}
        animate={{
          opacity: visible ? 1 : 0,
          scale: visible ? 1 : 0.85,
          y: visible ? 0 : 10,
        }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: visible ? 'auto' : 'none' }}
        tabIndex={visible ? 0 : -1}
        className="fixed bottom-5 right-5 z-40 group hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-[#0b0817]/90 border border-white/10 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.65)] text-zinc-200 hover:text-white hover:border-violet-400/50 transition-colors cursor-pointer"
      >
        <svg
          viewBox="0 0 44 44"
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          aria-hidden="true"
        >
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
          />
          <motion.circle
            cx="22"
            cy="22"
            r="19"
            fill="none"
            stroke="url(#scroll-ring-grad)"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ pathLength: smoothProgress }}
          />
          <defs>
            <linearGradient id="scroll-ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#c4b5fd" />
            </linearGradient>
          </defs>
        </svg>
        <ArrowUp className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
      </motion.button>
    </>
  );
}

'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNav } from '@/components/contexts/NavigationContext';
import { PORTFOLIO } from '@/data/portfolio';

export default function DarkNavbar({
  desktopClassName = '',
  mobileClassName = '',
  logoText = PORTFOLIO.personal.name,
}) {
  const { currentSection, setToNavigate } = useNav();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLogoClick = useCallback(
    (e) => {
      e.preventDefault();
      setToNavigate('hero');
      setMobileMenuOpen(false);
    },
    [setToNavigate]
  );

  const navLinks = useMemo(
    () => [
      { id: 'about', label: 'About', action: () => setToNavigate('about') },
      { id: 'projects', label: 'Projects', action: () => setToNavigate('projects') },
      { id: 'tech', label: 'Stack', action: () => setToNavigate('tech') },
      { id: 'contact', label: 'Contact', action: () => setToNavigate('contact') },
    ],
    [setToNavigate]
  );

  return (
    <>
      {/* Desktop Floating Centered Pill Header */}
      <header className="fixed top-5 left-0 right-0 z-50 hidden md:flex justify-center px-4 pointer-events-none">
        <div className="w-full max-w-4xl lg:max-w-5xl pointer-events-auto">
          <motion.nav
            aria-label="Primary navigation"
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'relative overflow-hidden rounded-full border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300',
              scrolled
                ? 'bg-[#0b0817]/90 border-white/14 shadow-[0_18px_50px_rgba(0,0,0,0.75)]'
                : 'bg-[#0b0817]/60 border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.45)]',
              desktopClassName
            )}
          >
            {/* Subtle top specular rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/35 to-transparent"
            />
            <div className="flex items-center justify-between h-14 px-5 w-full">
              {/* Brand Logo */}
              <a
                href="#hero"
                onClick={handleLogoClick}
                className="flex items-center gap-2.5 text-base font-semibold text-white tracking-tight hover:opacity-90 transition-opacity rounded-full pr-2"
              >
                <span className="flex items-center justify-center w-7 h-7 bg-white text-zinc-950 rounded-lg font-bold text-sm shadow-sm font-heading">
                  N
                </span>
                <span className="font-heading font-bold tracking-tight">{logoText}</span>
              </a>

              {/* Navigation Links */}
              <div className="flex items-center gap-1">
                {navLinks.map((link) => {
                  const isActive = currentSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={link.action}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative px-4 py-1.5 rounded-full text-sm transition-colors font-medium cursor-pointer',
                        isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-violet-500/20 border border-violet-400/35"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Primary Resume Action */}
              <a
                href={PORTFOLIO.personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap h-9 px-5 text-sm font-semibold rounded-full bg-white text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                Resume
              </a>
            </div>
          </motion.nav>
        </div>
      </header>

      {/* Mobile Floating Brand / Home Anchor (keeps identity visible while scrolling) */}
      <motion.a
        href="#hero"
        onClick={handleLogoClick}
        aria-label="Back to top"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="fixed top-4 left-4 z-50 md:hidden w-12 h-12 rounded-full border border-white/15 bg-[#0b0817]/90 backdrop-blur-xl shadow-2xl flex items-center justify-center text-white hover:border-violet-400/50 active:scale-95 transition-[border-color,transform] duration-200"
      >
        <span className="flex items-center justify-center w-6 h-6 bg-white text-zinc-950 rounded-md font-bold text-xs font-heading">
          N
        </span>
      </motion.a>

      {/* Mobile Floating Menu Button */}
      <div className="fixed top-4 right-4 z-50 md:hidden pointer-events-auto">
        <motion.button
          type="button"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.25 }}
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          className="w-12 h-12 rounded-full border border-white/15 bg-[#0b0817]/90 backdrop-blur-xl shadow-2xl flex items-center justify-center text-white hover:border-violet-400/50 hover:bg-[#120c26] active:scale-95 transition-[background-color,border-color,transform] duration-200 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* Mobile Backdrop & Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs md:hidden"
            />
            <motion.nav
              key="mobile-nav-panel"
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, scale: 0.96, y: -14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -14 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'fixed top-20 right-4 left-4 z-50 md:hidden p-5 rounded-3xl border shadow-[0_25px_60px_rgba(0,0,0,0.95)] bg-[#0b0817]/95 backdrop-blur-2xl border-white/15 pointer-events-auto',
                mobileClassName
              )}
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <a
                  href="#hero"
                  onClick={handleLogoClick}
                  className="flex items-center gap-2.5 text-base font-semibold text-white tracking-tight"
                >
                  <span className="flex items-center justify-center w-6 h-6 bg-white text-zinc-950 rounded-md font-bold text-xs font-heading">
                    N
                  </span>
                  <span className="font-heading font-bold">{logoText}</span>
                </a>
                <span className="text-[11px] font-mono uppercase tracking-wider text-violet-300 font-semibold px-2.5 py-0.5 rounded-full bg-violet-950/60 border border-violet-800/40">
                  Menu
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = currentSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => {
                        link.action();
                        setMobileMenuOpen(false);
                      }}
                      className={cn(
                        'flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors cursor-pointer text-left min-h-[44px]',
                        isActive
                          ? 'bg-violet-600/25 border border-violet-500/40 text-white font-semibold'
                          : 'text-zinc-200 hover:bg-white/[0.06] hover:text-white'
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_#a855f7]" />
                      )}
                    </button>
                  );
                })}

                <div className="pt-2 mt-1 border-t border-white/10">
                  <a
                    href={PORTFOLIO.personal.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] text-sm font-semibold rounded-full bg-white text-zinc-950 hover:bg-zinc-200 px-6 active:scale-95 transition-[background-color,transform] duration-200 shadow-lg"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

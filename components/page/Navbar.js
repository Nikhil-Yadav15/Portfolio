'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { useNav } from '@/components/contexts/NavigationContext';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO } from '@/data/portfolio';

export default function DarkNavbar({
  desktopClassName = '',
  mobileClassName = '',
  logoText = PORTFOLIO.personal.name,
  logoClick = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },
}) {
  const { currentSection, setToNavigate } = useNav();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const onResumeClick = useCallback(() => {
    window.open(PORTFOLIO.personal.resumeUrl, '_blank');
  }, []);

  const navLinks = useMemo(
    () => [
      { id: 'about', label: 'About', action: () => setToNavigate('about') },
      { id: 'projects', label: 'Portfolio', action: () => setToNavigate('projects') },
      { id: 'tech', label: 'Tech Arsenal', action: () => setToNavigate('tech') },
      { id: 'contact', label: 'Contact', action: () => setToNavigate('contact') },
    ],
    [setToNavigate]
  );

  return (
    <>
      {/* Desktop Floating Centered Pill Header (Hidden on Mobile) */}
      <header className="fixed top-6 left-0 right-0 z-50 hidden md:flex justify-center px-4 pointer-events-none">
        <div className="w-full max-w-4xl lg:max-w-5xl pointer-events-auto">
          <motion.nav
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'transition-all duration-300 rounded-full border shadow-lg bg-background/60 backdrop-blur-xl border-border/40',
              scrolled ? 'bg-background/85 shadow-2xl border-border/60' : '',
              desktopClassName
            )}
          >
            <div className="flex items-center justify-between h-16 px-6 w-full">
              {/* Brand Logo & Name */}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  logoClick();
                }}
                className="flex items-center gap-2 font-display text-lg font-semibold text-foreground tracking-tight hover:opacity-90 transition-opacity"
              >
                <span className="flex items-center justify-center w-6 h-6 bg-foreground text-background rounded-md font-bold text-sm shadow-sm">
                  N
                </span>
                <span className="font-heading font-bold tracking-tight">{logoText}</span>
              </a>

              {/* Desktop Navigation Links */}
              <div className="flex items-center gap-8">
                {navLinks.map((link) => {
                  const isActive = currentSection === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => link.action()}
                      className={cn(
                        'text-sm transition-colors font-medium cursor-pointer relative py-1',
                        isActive
                          ? 'text-foreground font-semibold'
                          : 'text-foreground/80 hover:text-foreground'
                      )}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute -bottom-1 left-0 right-0 h-[2px] bg-foreground/70 rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Desktop Actions: Download CV */}
              <div className="flex items-center gap-4">
                <button
                  onClick={onResumeClick}
                  className="inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-9 gap-2 font-medium rounded-full bg-foreground text-background hover:bg-foreground/90 px-6 cursor-pointer"
                >
                  Download CV
                </button>
              </div>
            </div>
          </motion.nav>
        </div>
      </header>

      {/* Mobile Floating Hamburger Button (md:hidden) */}
      <div className="fixed top-4 right-4 z-50 md:hidden pointer-events-auto">
        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-12 h-12 rounded-full border border-white/15 bg-[#090518]/90 backdrop-blur-xl shadow-2xl flex items-center justify-center text-white hover:border-violet-400/50 hover:bg-[#130b2c] active:scale-95 transition-all cursor-pointer"
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" x2="20" y1="12" y2="12"></line>
              <line x1="4" x2="20" y1="6" y2="6"></line>
              <line x1="4" x2="20" y1="18" y2="18"></line>
            </svg>
          )}
        </motion.button>
      </div>

      {/* Mobile Menu Dropdown Modal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "fixed top-18 right-4 left-4 z-40 md:hidden p-5 rounded-3xl border shadow-[0_25px_60px_rgba(0,0,0,0.95)] bg-[#0b061a]/95 backdrop-blur-2xl border-white/15 pointer-events-auto",
              mobileClassName
            )}
          >
            {/* Header inside mobile menu */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  logoClick();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2.5 font-display text-base font-semibold text-white tracking-tight"
              >
                <span className="flex items-center justify-center w-6 h-6 bg-white text-zinc-950 rounded-md font-bold text-xs shadow-sm">
                  N
                </span>
                <span className="font-heading font-bold">{logoText}</span>
              </a>
              <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 font-semibold px-2 py-0.5 rounded-full bg-violet-950/60 border border-violet-800/40">
                Menu
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = currentSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      link.action();
                      setMobileMenuOpen(false);
                    }}
                    className={cn(
                      'flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors cursor-pointer text-left min-h-[44px]',
                      isActive
                        ? 'bg-violet-600/25 border border-violet-500/40 text-white font-semibold'
                        : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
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
                <button
                  onClick={() => {
                    onResumeClick();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] text-sm font-semibold rounded-full bg-white text-zinc-950 hover:bg-zinc-200 px-6 cursor-pointer active:scale-95 transition-all shadow-lg"
                >
                  Download CV
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

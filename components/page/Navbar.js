'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { useNav } from '@/components/contexts/NavigationContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function DarkNavbar({
  desktopClassName = '',
  mobileClassName = '',
  logoText = 'Nikhil Yadav',
  logoClick = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },
}) {
  const { currentSection, setToNavigate } = useNav();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (typeof document !== 'undefined') {
        if (next) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      return next;
    });
  };

  const onResumeClick = useCallback(() => {
    window.open('/resume.pdf', '_blank');
  }, []);

  const navLinks = useMemo(
    () => [
      { id: 'projects', label: 'Portfolio', action: () => setToNavigate('projects') },
      { id: 'about', label: 'Experience', action: () => setToNavigate('about') },
      { id: 'tech', label: 'Tech Stack', action: () => setToNavigate('tech') },
      { id: 'contact', label: 'Contact', action: () => setToNavigate('contact') },
    ],
    [setToNavigate]
  );

  return (
    <>
      {/* Floating Centered Pill Header */}
      <header className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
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
            <div className="flex items-center justify-between h-14 md:h-16 px-4 md:px-6 w-full">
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
                <span className="hidden md:inline-block font-sans">{logoText}</span>
              </a>

              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center gap-8">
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

              {/* Desktop Actions: Theme Toggle & Download CV */}
              <div className="hidden md:flex items-center gap-4">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="cursor-pointer rounded-full bg-neutral-900 border border-white/10 dark:border-white/20 p-1.5 transition-all duration-300 hover:scale-105 active:scale-95 shadow-md flex items-center justify-center size-8"
                  aria-label="Toggle theme"
                >
                  <span className="sr-only">Toggle theme</span>
                  <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <g
                      style={{
                        transform: isDark ? 'rotate(-180deg)' : 'rotate(0deg)',
                        transformOrigin: '50% 50%',
                        transformBox: 'fill-box',
                        transition: 'transform 0.5s ease',
                      }}
                    >
                      <path d="M120 67.5C149.25 67.5 172.5 90.75 172.5 120C172.5 149.25 149.25 172.5 120 172.5" fill="white" />
                      <path d="M120 67.5C90.75 67.5 67.5 90.75 67.5 120C67.5 149.25 90.75 172.5 120 172.5" fill="black" />
                    </g>
                    <path
                      d="M120 3.75C55.5 3.75 3.75 55.5 3.75 120C3.75 184.5 55.5 236.25 120 236.25C184.5 236.25 236.25 184.5 236.25 120C236.25 55.5 184.5 3.75 120 3.75ZM120 214.5V172.5C90.75 172.5 67.5 149.25 67.5 120C67.5 90.75 90.75 67.5 120 67.5V25.5C172.5 25.5 214.5 67.5 214.5 120C214.5 172.5 172.5 214.5 120 214.5Z"
                      fill="white"
                      style={{
                        transform: isDark ? 'rotate(180deg)' : 'rotate(0deg)',
                        transformOrigin: '50% 50%',
                        transformBox: 'fill-box',
                        transition: 'transform 0.5s ease',
                      }}
                    />
                  </svg>
                </button>

                <button
                  onClick={onResumeClick}
                  className="inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-9 gap-2 font-medium rounded-full bg-foreground text-background hover:bg-foreground/90 px-6 cursor-pointer"
                >
                  Download CV
                </button>
              </div>

              {/* Mobile Actions: Theme Toggle & Hamburger */}
              <div className="md:hidden flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="cursor-pointer rounded-full bg-neutral-900 border border-white/10 dark:border-white/20 p-1.5 transition-all duration-300 hover:scale-105 active:scale-95 shadow-md flex items-center justify-center size-8"
                  aria-label="Toggle theme"
                >
                  <span className="sr-only">Toggle theme</span>
                  <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <g
                      style={{
                        transform: isDark ? 'rotate(-180deg)' : 'rotate(0deg)',
                        transformOrigin: '50% 50%',
                        transformBox: 'fill-box',
                        transition: 'transform 0.5s ease',
                      }}
                    >
                      <path d="M120 67.5C149.25 67.5 172.5 90.75 172.5 120C172.5 149.25 149.25 172.5 120 172.5" fill="white" />
                      <path d="M120 67.5C90.75 67.5 67.5 90.75 67.5 120C67.5 149.25 90.75 172.5 120 172.5" fill="black" />
                    </g>
                    <path
                      d="M120 3.75C55.5 3.75 3.75 55.5 3.75 120C3.75 184.5 55.5 236.25 120 236.25C184.5 236.25 236.25 184.5 236.25 120C236.25 55.5 184.5 3.75 120 3.75ZM120 214.5V172.5C90.75 172.5 67.5 149.25 67.5 120C67.5 90.75 90.75 67.5 120 67.5V25.5C172.5 25.5 214.5 67.5 214.5 120C214.5 172.5 172.5 214.5 120 214.5Z"
                      fill="white"
                      style={{
                        transform: isDark ? 'rotate(180deg)' : 'rotate(0deg)',
                        transformOrigin: '50% 50%',
                        transformBox: 'fill-box',
                        transition: 'transform 0.5s ease',
                      }}
                    />
                  </svg>
                </button>

                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-1 text-foreground cursor-pointer"
                  aria-label="Toggle Menu"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-menu w-6 h-6"
                  >
                    {mobileMenuOpen ? (
                      <>
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </>
                    ) : (
                      <>
                        <line x1="4" x2="20" y1="12" y2="12"></line>
                        <line x1="4" x2="20" y1="6" y2="6"></line>
                        <line x1="4" x2="20" y1="18" y2="18"></line>
                      </>
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </motion.nav>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="mt-2 p-4 rounded-3xl border shadow-2xl bg-background/90 backdrop-blur-2xl border-border/40"
              >
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => {
                        link.action();
                        setMobileMenuOpen(false);
                      }}
                      className={cn(
                        'flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors cursor-pointer text-left',
                        currentSection === link.id
                          ? 'bg-foreground/10 text-foreground font-semibold'
                          : 'text-foreground/80 hover:bg-foreground/5 hover:text-foreground'
                      )}
                    >
                      <span>{link.label}</span>
                    </button>
                  ))}

                  <button
                    onClick={() => {
                      onResumeClick();
                      setMobileMenuOpen(false);
                    }}
                    className="mt-2 inline-flex items-center justify-center whitespace-nowrap text-sm h-10 font-medium rounded-full bg-foreground text-background hover:bg-foreground/90 px-6 cursor-pointer"
                  >
                    Download CV
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}

'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import Hero from '@/components/page/Hero';
import About from '@/components/page/About';
import Projects from '@/components/page/Projects';
import TechStack from '@/components/page/TechStack';
import ContactSection from '@/components/page/ContactSection';
import ArchitecturalLoader from '@/components/ui/ArchitecturalLoader';
import ScrollProgressButton from '@/components/ui/ScrollProgressButton';
import { useNav } from '@/components/contexts/NavigationContext';

export default function PortfolioPage() {
  const { toNavigate, setToNavigate, setCurrentSection } = useNav();
  const observerRef = useRef(null);
  const lenisRef = useRef(null);

  // Initialize Lenis with responsive friction physics; respect prefers-reduced-motion
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
      smoothTouch: false,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Unified smooth scroll handling from Navbar, Hero CTAs, Footer, and Back-to-Top
  useEffect(() => {
    if (!toNavigate) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (toNavigate === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    } else if (toNavigate === 'contact') {
      // Jump straight to the revealed contact links state, skipping the outro transition beat
      const contactLinks = document.getElementById('contact-links') || document.getElementById('contact');
      if (contactLinks) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(contactLinks, { duration: 1.0, offset: 0 });
        } else {
          contactLinks.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        }
      }
    } else {
      const targetElement = document.getElementById(toNavigate);
      if (targetElement) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetElement, { duration: 1.0, offset: -12 });
        } else {
          targetElement.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
        }
      }
    }
    setToNavigate(null);
  }, [toNavigate, setToNavigate]);

  // Track active section on scroll to update Navbar active indicator
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'projects', 'tech', 'contact'];

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setCurrentSection(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [setCurrentSection]);

  const handleLoadingComplete = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.start();
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* One-shot architectural blueprint intro loader (skippable + reduced-motion safe) */}
      <ArchitecturalLoader onLoadingComplete={handleLoadingComplete} />

      <main
        id="main-content"
        className="relative w-full min-h-[100dvh] bg-[#060112] text-white selection:bg-violet-500/30 selection:text-violet-100"
      >
        {/* 1. Hero & Scroll Transition */}
        <section id="hero" className="relative w-full">
          <Hero />
        </section>

        {/* 2. About Section (3D Portrait Card, Highlight Strip & Accessible Focus Tabs) */}
        <section id="about" className="relative w-full">
          <About />
        </section>

        {/* 3. Featured Work (Desktop Pinned Horizontal Deck + Mobile Stack + Case Study Modal) */}
        <section id="projects" className="relative w-full">
          <Projects />
        </section>

        {/* 4. Technical Arsenal (Bento Grid + Live Proof-of-Work HUD) */}
        <section id="tech" className="relative w-full">
          <TechStack />
        </section>

        {/* 5. Closing & Footer */}
        <section id="contact" className="relative w-full">
          <ContactSection />
        </section>
      </main>

      {/* Root-level Scroll Progress Ring Back-to-Top button */}
      <ScrollProgressButton />
    </MotionConfig>
  );
}

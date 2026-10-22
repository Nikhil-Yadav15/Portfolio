'use client';

import React, { useEffect, useRef } from 'react';
import Hero from '@/components/page/Hero';
import Projects from '@/components/page/Projects';
import About from '@/components/page/About';
import TechStack from '@/components/page/TechStack';
import ContactSection from '@/components/page/ContactSection';
import { useNav } from '@/components/contexts/NavigationContext';

import Lenis from 'lenis';

export default function PortfolioPage() {
  const { toNavigate, setToNavigate, setCurrentSection } = useNav();
  const observerRef = useRef(null);
  const lenisRef = useRef(null);

  // Initialize Lenis with exact user physics parameters for smooth friction & zero jitter
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      duration: 1.2,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.5,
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
    };
  }, []);

  // Smooth scroll handling from Navbar clicks using Lenis
  useEffect(() => {
    if (toNavigate) {
      if (toNavigate === 'hero') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 1.2 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        const targetElement = document.getElementById(toNavigate);
        if (targetElement) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(targetElement, { duration: 1.2, offset: -20 });
          } else {
            targetElement.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
      setToNavigate(null);
    }
  }, [toNavigate, setToNavigate]);

  // Track active section on scroll to update Navbar pill
  useEffect(() => {
    const sectionIds = ['hero', 'projects', 'about', 'tech', 'contact'];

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

  return (
    <main className="relative w-full min-h-screen bg-[#030007] text-white selection:bg-violet-500/30 selection:text-violet-200">
      {/* 1. Hero & Scroll Expansion into 'Let's build something great' with 3D Black Hole */}
      <section id="hero" className="relative w-full">
        <Hero />
      </section>

      {/* 2. Featured Work (PORTFOLIO — Preserved Expandable Project Cards) */}
      <section id="projects" className="relative w-full">
        <Projects />
      </section>

      {/* 3. About Section (Dual-Column Bento with Photo & Live Metrics) */}
      <section id="about" className="relative w-full">
        <About />
      </section>

      {/* 4. Software Expertise (Categorized 4-Box Bento Tool Grid) */}
      <section id="tech" className="relative w-full">
        <TechStack />
      </section>

      {/* 5. Closing & Footer ('Thank you for visiting!' + Socials + Watermark) */}
      <section id="contact" className="relative w-full">
        <ContactSection />
      </section>
    </main>
  );
}

"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { cn } from "@/lib/utils";
import { useNav } from "@/components/contexts/NavigationContext";
import { motion, AnimatePresence } from "framer-motion";
import { 
  IconMenu2, 
  IconX, 
  IconFileText, 
  IconArrowUpRight 
} from "@tabler/icons-react";

export default function DarkNavbar({
  desktopClassName = "",
  mobileClassName = "",
  logoText = "Nikhil Yadav",
  logoClick = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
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
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onResumeClick = useCallback(() => {
    window.open("/resume.pdf", "_blank");
  }, []);

  const navLinks = useMemo(
    () => [
      { id: "hero", label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
      { id: "projects", label: "Portfolio", action: () => setToNavigate("projects") },
      { id: "about", label: "About", action: () => setToNavigate("about") },
      { id: "tech", label: "Tech Stack", action: () => setToNavigate("tech") },
      { id: "contact", label: "Contact", action: () => setToNavigate("contact") },
    ],
    [setToNavigate]
  );

  return (
    <>
      {/* Desktop Floating Pill Navbar */}
      <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-6 px-4 py-2 sm:px-6 sm:py-2.5 rounded-full transition-all duration-300 max-w-[860px] w-[90%]",
            "bg-[#0d0d12]/70 backdrop-blur-xl border border-white/[0.12] shadow-[0px_8px_32px_rgba(0,0,0,0.45)]",
            scrolled ? "border-violet-500/30 bg-[#0d0d12]/85" : "border-white/[0.12]",
            desktopClassName
          )}
        >
          {/* Brand Logo Pill */}
          <button
            onClick={logoClick}
            className="group flex items-center gap-2 text-left cursor-pointer focus:outline-none"
            aria-label="Homepage"
          >
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white font-bold text-xs shadow-inner">
              N
            </div>
            <span className="text-sm font-semibold tracking-tight text-white group-hover:text-violet-300 transition-colors hidden sm:inline">
              {logoText}
            </span>
          </button>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    link.action();
                  }}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer",
                    isActive
                      ? "text-white"
                      : "text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.12] -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Action Button: Download CV / Resume */}
          <div className="flex items-center gap-2">
            <button
              onClick={onResumeClick}
              className="group flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-1.5 rounded-full bg-white text-zinc-950 font-semibold text-xs transition-all duration-200 hover:bg-zinc-100 hover:shadow-lg hover:shadow-white/10 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>Download CV</span>
              <IconArrowUpRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-zinc-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex md:hidden items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <IconX className="w-4 h-4" /> : <IconMenu2 className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 inset-x-4 z-40 md:hidden p-4 rounded-2xl bg-[#0b0c13]/95 border border-white/10 backdrop-blur-2xl shadow-2xl shadow-black/80"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    link.action();
                    setMobileMenuOpen(false);
                  }}
                  className={cn(
                    "flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer text-left",
                    currentSection === link.id
                      ? "bg-violet-600/20 text-violet-300 border border-violet-500/30"
                      : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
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
                className="mt-2 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white text-zinc-950 font-semibold text-sm transition-transform active:scale-[0.98]"
              >
                <IconFileText className="w-4 h-4 text-zinc-700" />
                <span>Download Resume (PDF)</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

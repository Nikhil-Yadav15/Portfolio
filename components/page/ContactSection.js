'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail, ArrowUpRight, FileText } from 'lucide-react';

export default function ContactSection() {
  const onEmailClick = () => {
    window.location.href = 'mailto:nikhil.2202yadav@gmail.com';
  };

  const onResumeClick = () => {
    window.open('/resume.pdf', '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative w-full bg-[#030305] text-white overflow-hidden select-none border-t border-white/[0.06]">
      {/* 1. "Thank You For Visiting" Section (Matching Reference Video Frame 00:16) */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 flex flex-col items-center text-center">
        {/* Contact Pill */}
        <div className="inline-flex items-center mb-6">
          <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 bg-white/[0.04] border border-white/[0.08]">
            Contact
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4">
          Thank you for visiting!
        </h2>

        {/* Subtitle */}
        <p className="text-zinc-400 text-sm sm:text-base md:text-lg mb-8 max-w-lg leading-relaxed">
          Let&apos;s work together! You can also say hi to me on
        </p>

        {/* Direct Link Capsules (Matching Video: [Medium] [Email] [LinkedIn]) */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onEmailClick}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-white/10 text-xs sm:text-sm font-medium text-white hover:border-violet-400 hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-violet-400" />
            <span>Email</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-500" />
          </button>

          <a
            href="https://linkedin.com/in/nikhil-yadav"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-white/10 text-xs sm:text-sm font-medium text-white hover:border-violet-400 hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <FaLinkedin className="w-3.5 h-3.5 text-blue-400" />
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-500" />
          </a>

          <a
            href="https://github.com/Nikhil-Yadav15"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 border border-white/10 text-xs sm:text-sm font-medium text-white hover:border-violet-400 hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <FaGithub className="w-3.5 h-3.5 text-zinc-300" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-500" />
          </a>

          <button
            onClick={onResumeClick}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-zinc-800" />
            <span>Resume</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-800" />
          </button>
        </div>
      </div>

      {/* 2. Structured Footer Columns (Matching Reference Video Frame 00:17) */}
      <div className="relative z-10 border-t border-white/[0.06] bg-black/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start justify-between gap-8">
          {/* Brand Info */}
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-violet-600 text-white font-bold text-xs">
                N
              </div>
              <span className="text-base font-semibold text-white">Nikhil Yadav</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Full Stack Developer & Machine Learning Engineer crafting scalable, resilient, and modern digital products.
            </p>
            <div className="text-xs text-zinc-500 font-mono">
              nikhil.2202yadav@gmail.com
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="grid grid-cols-2 gap-8 text-xs text-zinc-400">
            <div className="space-y-2.5">
              <div className="font-semibold text-white uppercase tracking-wider text-[11px]">Navigation</div>
              <div><button onClick={scrollToTop} className="hover:text-white transition-colors cursor-pointer">Home</button></div>
              <div><a href="#projects" className="hover:text-white transition-colors">Portfolio</a></div>
              <div><a href="#about" className="hover:text-white transition-colors">About</a></div>
              <div><a href="#tech" className="hover:text-white transition-colors">Tech Stack</a></div>
            </div>

            <div className="space-y-2.5">
              <div className="font-semibold text-white uppercase tracking-wider text-[11px]">Connect</div>
              <div><a href="https://linkedin.com/in/nikhil-yadav" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a></div>
              <div><a href="https://github.com/Nikhil-Yadav15" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a></div>
              <div><button onClick={onResumeClick} className="hover:text-white transition-colors cursor-pointer">Download CV</button></div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Massive Watermark Banner */}
        <div className="relative border-t border-white/[0.04] py-8 text-center overflow-hidden">
          <div className="text-xs text-zinc-500">
            © {new Date().getFullYear()} Nikhil Yadav. All rights reserved.
          </div>

          {/* Massive Low-Contrast Background Typography Watermark (Matching Reference Video Frame 00:17) */}
          <div className="pointer-events-none select-none text-[15vw] font-black tracking-tighter text-white/[0.02] leading-none absolute left-1/2 -translate-x-1/2 -bottom-4 whitespace-nowrap">
            NIKHIL YADAV
          </div>
        </div>
      </div>
    </footer>
  );
}
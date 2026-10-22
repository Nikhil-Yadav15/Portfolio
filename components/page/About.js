'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
export default function About() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const metrics = [
    { label: "Engineering Focus", value: "Full Stack & AI" },
    { label: "Projects Completed", value: "10+" },
    { label: "Core Technologies", value: "15+" },
    { label: "Architecture", value: "Scalable & Modern" }
  ];

  return (
    <section className="relative w-full min-h-screen py-24 px-4 sm:px-6 lg:px-12 flex items-center justify-center bg-[#030305] text-white overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      
      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Monochrome Portrait / Coder Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative group w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0c0d14] shadow-2xl shadow-black/80">
            {/* Subtle backlight glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/20 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            
            <Image
              src="/coder.webp"
              alt="Nikhil Yadav - Engineer & Developer"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-center grayscale contrast-110 group-hover:scale-105 transition-transform duration-700 ease-out"
              priority
            />

            {/* Bottom subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-transparent to-transparent opacity-80" />

            {/* Corner badge inside card */}
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-zinc-400 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for Roles
              </span>
              <span>Based in India</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Editorial Bio & Metrics */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center space-y-8"
        >
          {/* Section Pill Badge */}
          <div className="flex items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-violet-300 bg-violet-950/40 border border-violet-800/40">
              ABOUT
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.15]">
            I am an Engineer & Developer Crafting Scalable Digital Systems
          </h2>

          {/* Bio text */}
          <div className="space-y-4 text-zinc-400 text-base sm:text-lg leading-relaxed font-normal">
            <p>
              With a foundation in engineering and a passion for cutting-edge technology, I bring problem-solving, systems thinking, and analytical rigor into the world of modern software development.
            </p>
            <p>
              My approach blends technical precision with modern design to craft applications that are functional, robust, and user-centered. From architecture to deployment, I build digital experiences that operate seamlessly and drive meaningful impact.
            </p>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/[0.08]">
            {metrics.map((item, idx) => (
              <div key={idx} className="flex flex-col space-y-1">
                <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {item.value}
                </span>
                <span className="text-xs text-zinc-500 font-mono">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

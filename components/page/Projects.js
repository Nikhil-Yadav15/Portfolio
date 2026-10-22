"use client";
import React from "react";
import { CombinedExpandableStickyScroll } from "@/components/helpers/ExpandableStickyScroll";
import { RecentProjects } from "@/data/RecentProjects";

export default function Projects() {
  return (
    <section className="relative w-full py-24 px-4 sm:px-6 lg:px-12 bg-[#030305] text-white">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <div className="inline-flex items-center">
          <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-violet-300 bg-violet-950/40 border border-violet-800/40">
            PORTFOLIO
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
          Featured Work
        </h2>

        <p className="text-zinc-400 text-sm sm:text-base font-normal">
          Explore my latest projects across full stack development, machine learning, and automation.
        </p>
      </div>

      {/* Existing Preserved Project Boxes */}
      <div className="w-full">
        <CombinedExpandableStickyScroll sections={RecentProjects} />
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="relative flex flex-col z-50 items-center justify-center h-[100dvh] text-white overflow-hidden bg-[#050507]"
      style={{
        background: `
          radial-gradient(ellipse at 20% 50%, rgba(217, 119, 6,0.08) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(217, 119, 6,0.06) 0%, transparent 50%),
          #050507
        `,
      }}
    >
      {/* Pure CSS star-scatter via box-shadow trick */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 10% 15%, rgba(255,255,255,0.7) 0%, transparent 100%),
            radial-gradient(1px 1px at 25% 65%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 40% 30%, rgba(255,255,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 55% 80%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 70% 10%, rgba(255,255,255,0.7) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 80% 55%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 90% 40%, rgba(255,255,255,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 15% 85%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 60% 45%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 35% 92%, rgba(255,255,255,0.3) 0%, transparent 100%),
            radial-gradient(1px 1px at 48% 8%, rgba(255,255,255,0.6) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 72% 72%, rgba(245, 158, 11,0.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 88% 88%, rgba(255,255,255,0.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 5% 45%, rgba(255,255,255,0.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 95% 70%, rgba(255,255,255,0.4) 0%, transparent 100%)
          `,
        }}
      />

      <motion.h1
        className="text-5xl font-serif font-bold mb-4 text-center drop-shadow-[0_0_30px_rgba(217,119,6,0.5)]"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Lost in the Space-Time Fabric?
      </motion.h1>

      <motion.p
        className="text-lg mb-8 font-serif text-center max-w-xl opacity-80 text-zinc-300"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        You&apos;ve strayed beyond mapped reality. Time to return home.
      </motion.p>

      <Link href="/">
        <motion.button
          className="px-6 font-sans cursor-pointer py-3 bg-white text-black font-semibold rounded-2xl shadow-lg hover:scale-105 transition"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Escape the Void
        </motion.button>
      </Link>
    </div>
  );
}

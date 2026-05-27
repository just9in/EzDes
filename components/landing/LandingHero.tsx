"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Sparkles, ArrowRight, Layers, Sliders, ClipboardCheck } from "lucide-react";

export function LandingHero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-28 pb-16 px-4 md:px-8 overflow-hidden text-center">
      {/* Premium Backdrop Patterns */}
      <div className="grid-pattern" />
      <div className="glow-circle top-10 left-1/2 -translate-x-1/2" />
      <div className="noise-overlay" />

      {/* Decorative Brand Accent Tag */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-md text-accent text-[11px] font-medium tracking-wider uppercase mb-6"
      >
        <Sparkles className="w-3.5 h-3.5" />
        AI Creative Direction Compiler
      </motion.div>

      {/* Hero Headings */}
      <div className="max-w-4xl mx-auto flex flex-col gap-6 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.05]"
        >
          Turn vague design ideas into{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-hover to-accent-hover">
            elite AI-ready
          </span>{" "}
          frontend prompts.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
        >
          Ezdes guides you through a visual creative-direction wizard and compiles your choices into a technical Master Blueprint Prompt for Cursor, Claude, v0, and other AI coding tools.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6"
        >
          <Link href="/create">
            <Button size="lg" className="w-full sm:w-auto gap-2 group">
              Create Blueprint
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Link>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto"
            onClick={() => {
              document.getElementById("problem-section")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            See how it works
          </Button>
        </motion.div>
      </div>

      {/* Visual Product Showcase Mockup */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-5xl mt-20 relative z-10"
      >
        <div className="glass-container rounded-2xl p-2 border border-white/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="bg-zinc-950 rounded-xl overflow-hidden border border-zinc-900 aspect-[16/9] flex flex-col relative">
            
            {/* Window chrome UI header */}
            <div className="h-10 border-b border-zinc-900 px-4 flex items-center justify-between bg-zinc-950">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
              </div>
              <div className="text-[11px] text-zinc-500 font-mono tracking-wider">
                ezdes.app/wizard/hero-composition
              </div>
              <div className="w-12" />
            </div>

            {/* Simulated creative workbench layout */}
            <div className="flex-1 grid grid-cols-12 text-left text-zinc-100 overflow-hidden">
              
              {/* Left sidebar selector controls */}
              <div className="col-span-3 border-r border-zinc-900 bg-zinc-950/50 p-4 flex flex-col gap-4 text-xs">
                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                  Hero Module Controls
                </div>
                <div className="flex flex-col gap-2">
                  <div className="p-2.5 rounded-lg border border-accent/20 bg-accent/5 flex items-center justify-between">
                    <span className="font-medium text-zinc-200">Center Monolith</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  </div>
                  <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-zinc-200 cursor-pointer">
                    50/50 Split Screen
                  </div>
                  <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-zinc-200 cursor-pointer">
                    Bottom Anchor Layout
                  </div>
                </div>

                <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mt-4">
                  Creative Direction parameters
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-zinc-500 mb-1">Color Mood</div>
                    <div className="py-1 px-2.5 rounded bg-zinc-900 border border-zinc-800 text-[11px]">Cinematic Dark Glow</div>
                  </div>
                  <div>
                    <div className="text-zinc-500 mb-1">Typography Scale</div>
                    <div className="py-1 px-2.5 rounded bg-zinc-900 border border-zinc-800 text-[11px]">Geometric Sans</div>
                  </div>
                </div>
              </div>

              {/* Central canvas panel rendering visual state preview */}
              <div className="col-span-6 bg-zinc-950/20 p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-gradient(circle at center, rgba(139,92,246,0.06), transparent 85%)" />
                <div className="absolute inset-0 grid-pattern opacity-40" />

                {/* Simulated preview hero block */}
                <div className="flex-1 flex flex-col justify-center items-center text-center gap-4 relative z-10 max-w-sm mx-auto">
                  <div className="w-12 h-4 rounded bg-accent/20 border border-accent/30 text-[9px] text-accent flex items-center justify-center uppercase tracking-widest font-mono">
                    Hero tag
                  </div>
                  <div className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-none">
                    Unlocking creative engineering potential.
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    A beautiful centered single-column composition featuring micro-interactions.
                  </div>
                  <div className="flex gap-2 mt-2">
                    <div className="w-16 h-6 rounded bg-accent text-[9px] font-medium flex items-center justify-center">CTA Action</div>
                    <div className="w-16 h-6 rounded border border-zinc-800 text-[9px] font-medium flex items-center justify-center text-zinc-400">Cancel</div>
                  </div>
                </div>
              </div>

              {/* Right panel compiled master blueprint display */}
              <div className="col-span-3 border-l border-zinc-900 bg-zinc-950/80 p-4 font-mono text-[9px] flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <div className="text-[10px] text-accent font-bold uppercase tracking-wider flex items-center gap-1">
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    Compiled Prompt
                  </div>
                  <div className="text-zinc-400 leading-normal space-y-2">
                    <p className="text-zinc-300"># Master Blueprint Prompt</p>
                    <p>## Hero Section Direction</p>
                    <p className="text-accent">- **Layout**: Center Monolith Composition</p>
                    <p>- **Background**: Solid + Noise texture</p>
                    <p>- **Headline Style**: Bold display sans-serif</p>
                    <p className="text-zinc-500">...</p>
                  </div>
                </div>

                <div className="p-2 border border-zinc-800 rounded bg-zinc-900/50 flex items-center gap-2 text-zinc-500">
                  <Sliders className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Ready for Cursor / v0</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </motion.div>
    </section>
  );
}

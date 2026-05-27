"use client";

import { motion } from "framer-motion";
import { SwatchBook, Palette, PanelTop, Grid, MoveRight, ClipboardCheck } from "lucide-react";

export function FeatureHighlights() {
  const highlights = [
    {
      icon: <SwatchBook className="w-5 h-5 text-accent" />,
      title: "Design System Compiler",
      description: "Generates custom HSL palette CSS variables, typography configurations, density values, and border scaling guides.",
    },
    {
      icon: <PanelTop className="w-5 h-5 text-accent" />,
      title: "Hero Section Blueprint",
      description: "Outputs center, split, or bottom anchored layouts including layering levels, particles, loops, or meshes.",
    },
    {
      icon: <Grid className="w-5 h-5 text-accent" />,
      title: "Bento Grid Geometry",
      description: "Compiles asymmetric, matrix, or flows coupled with glass/cinematic materials, spotlight hovers, and glides.",
    },
    {
      icon: <Palette className="w-5 h-5 text-accent" />,
      title: "Motion Choreography",
      description: "Stamps premium spring bezier timings, stagger offsets, library guidelines, and reduced-motion access overlays.",
    },
    {
      icon: <ClipboardCheck className="w-5 h-5 text-accent" />,
      title: "Copy-Ready Markdown",
      description: "Generates structured, clean markdown prompts with explicit instructions and negative filters.",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-8 bg-zinc-950/40 relative border-t border-zinc-900 overflow-hidden">
      {/* Background radial spotlight */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left space-y-4 max-w-2xl">
            <h2 className="text-xs uppercase text-accent tracking-widest font-mono font-semibold">
              Platform Features
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
              A creative command deck for frontend prompts.
            </h3>
          </div>
          <div className="text-left max-w-sm">
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Ezdes packs all aspects of elite design systems and micro-interactions into structured builders that anyone can configure in minutes.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {highlights.map((hl, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.01, borderColor: "rgba(139, 92, 246, 0.2)" }}
              transition={{ duration: 0.3 }}
              className="p-6 rounded-xl border border-zinc-900 bg-zinc-950/60 text-left flex flex-col justify-between group cursor-default"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/5">
                  {hl.icon}
                </div>
                <div className="space-y-2">
                  <h4 className="text-base font-semibold text-white tracking-tight transition-colors duration-300 group-hover:text-accent-hover">
                    {hl.title}
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed font-sans">
                    {hl.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 font-semibold uppercase tracking-wider font-mono mt-6 group-hover:text-accent transition-colors duration-300">
                <span>System Component</span>
                <MoveRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}

          {/* Interactive promo block */}
          <div className="p-6 rounded-xl border border-zinc-900 bg-gradient-to-br from-accent/5 to-transparent text-left flex flex-col justify-between relative overflow-hidden">
            <div className="grid-pattern opacity-10" />
            <div className="space-y-3 relative z-10">
              <h4 className="text-sm font-semibold uppercase text-accent tracking-widest font-mono">
                No Accounts Required
              </h4>
              <p className="text-zinc-300 text-sm font-bold tracking-tight">
                Zero signups. Zero APIs. Just instant, beautiful creative blueprints.
              </p>
              <p className="text-zinc-500 text-xs leading-relaxed">
                Build as many prompt blueprints as you want. Copy and paste them immediately into your coding terminal workflows.
              </p>
            </div>
            
            <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center text-accent text-xs font-bold font-mono mt-6">
              !
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

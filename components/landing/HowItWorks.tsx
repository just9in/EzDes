"use client";

import { motion } from "framer-motion";
import { Sliders, Layout, Copy } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: <Sliders className="w-5 h-5 text-accent" />,
      title: "Select Aesthetic Direction",
      description: "Define your project name, target audience, and baseline visual tone (Premium, Luxury, Brutalist, Playful, or Technical). Select themes, border roundness, density levels, and HSL colors.",
    },
    {
      number: "02",
      icon: <Layout className="w-5 h-5 text-accent" />,
      title: "Structure Layout & Motion",
      description: "Determine hero viewport layouts (Center Monolith, Split, Bottom Anchor) and bento feature shapes. Outline material variables, spotlights, mouse-tilts, spring curves, and speed profiles.",
    },
    {
      number: "03",
      icon: <Copy className="w-5 h-5 text-accent" />,
      title: "Deploy Compiled Prompt",
      description: "Review a modular configuration card and compile choices. Copy the technical Markdown prompt with HSL tokens, spatial grids, and physics easings, and run it inside your AI coding tool.",
    },
  ];

  return (
    <section className="py-24 px-4 md:px-8 relative bg-zinc-950/20 border-t border-zinc-900 overflow-hidden">
      {/* Decorative Blur Spot */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase text-accent tracking-widest font-mono font-semibold">
            System Architecture
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            How Ezdes refines the process.
          </h3>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto">
            Extracting professional, detailed direction and building it into a complete engineering draft in three fluid steps.
          </p>
        </div>

        {/* Stepper Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connector Line for Desktop */}
          <div className="hidden md:block absolute top-[68px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-zinc-800/20 via-accent/30 to-zinc-800/20 z-0" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col gap-5 p-6 rounded-xl border border-zinc-900 bg-zinc-950/60 backdrop-blur-md"
            >
              {/* Card Stepper Header */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-lg bg-zinc-900/80 border border-zinc-800 flex items-center justify-center">
                  {step.icon}
                </div>
                <span className="text-3xl font-bold font-mono text-zinc-800 tracking-tight">
                  {step.number}
                </span>
              </div>

              {/* Step info */}
              <div className="space-y-2 text-left">
                <h4 className="text-lg font-semibold text-white tracking-tight">
                  {step.title}
                </h4>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

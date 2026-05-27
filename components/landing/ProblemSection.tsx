"use client";

import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, ChevronRight, CornerDownRight } from "lucide-react";

export function ProblemSection() {
  return (
    <section id="problem-section" className="py-24 px-4 md:px-8 bg-zinc-950/40 relative border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase text-accent tracking-widest font-mono font-semibold">
            The Prompt Bottleneck
          </h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            AI tools are only as elite as the direction you feed them.
          </h3>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Most developers and designers get mediocre, templated outcomes from Cursor, v0, or Claude because their prompts are vague and lack creative direction.
          </p>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mt-12">
          
          {/* Vague prompt card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-zinc-900 bg-zinc-950/80 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base sm:text-lg">The Vague Prompt Approach</h4>
                  <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-mono">Generates AI-slop</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 text-xs sm:text-sm text-zinc-400 font-mono italic leading-relaxed">
                &ldquo;Build me a beautiful, sleek, modern landing page for a SaaS product. Use dark mode and make it look clean.&rdquo;
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase text-zinc-400 tracking-wider font-mono">
                  Resulting Output:
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-400">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold mt-0.5">&times;</span>
                    Generic SaaS layout (Hero, Features, Testimonial grid, Footer).
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold mt-0.5">&times;</span>
                    Boring, default Tailwind shades (neutral gray boxes, standard purple gradients).
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold mt-0.5">&times;</span>
                    No interactive hover states, no custom spring animations, empty image frames.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-900 text-zinc-500 text-xs flex items-center justify-between">
              <span>Perceived Quality: Generic / Basic</span>
              <span className="text-red-400/80 font-mono">F Grade</span>
            </div>
          </motion.div>

          {/* Ezdes compiled prompt card */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl border border-accent/20 bg-accent/[0.02] p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(139,92,246,0.02)]"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base sm:text-lg">The Ezdes Blueprint Approach</h4>
                  <p className="text-[11px] text-accent uppercase tracking-wider font-mono">Generates custom premium work</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-accent/5 border border-accent/10 text-xs sm:text-sm text-zinc-300 font-mono leading-relaxed space-y-1 max-h-[120px] overflow-hidden relative">
                <div className="text-accent"># Master Blueprint Prompt</div>
                <div className="text-zinc-400">## Global Design System</div>
                <div className="text-zinc-500 text-[11px]">- HSL CSS Variables: Cinematic Dark Glow</div>
                <div className="text-zinc-500 text-[11px]">- Radius: Soft (12px), Density: Airy / Spacious</div>
                <div className="text-zinc-400">## Hero Section Direction</div>
                <div className="text-zinc-500 text-[11px]">- Layout: Center Monolith Composition, z-depth systems...</div>
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-zinc-950/90 to-transparent pointer-events-none" />
              </div>

              <div className="space-y-3">
                <div className="text-xs font-semibold uppercase text-accent tracking-wider font-mono">
                  Resulting Output:
                </div>
                <ul className="space-y-2.5 text-xs text-zinc-300">
                  <li className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    Breathtaking visual design system with highly custom brand personalities.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    Deep carbon surfaces, glassmorphic card grids, spotlight borders, mouse-tilts.
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ChevronRight className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    Fluid responsive layouts with staggered word reveal load animations.
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-900 text-zinc-400 text-xs flex items-center justify-between">
              <span>Perceived Quality: Custom / Elite</span>
              <span className="text-accent font-mono">A+ Grade</span>
            </div>
          </motion.div>

        </div>

        {/* Section takeaway info */}
        <div className="mt-16 text-center text-zinc-500 text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-2">
          <CornerDownRight className="w-4 h-4 text-accent hidden sm:inline" />
          <span>Vague directions limit LLM capabilities. Ezdes solves the creative constraint by supplying elite structure.</span>
        </div>

      </div>
    </section>
  );
}

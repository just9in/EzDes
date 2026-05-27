"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { SwatchBook, Terminal, Sparkles, LayoutGrid, CheckCircle } from "lucide-react";

export function ReviewStep() {
  const store = useBlueprintStore();

  return (
    <div className="w-full flex flex-col gap-8 max-w-4xl mx-auto text-left">
      
      {/* Step intro */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          Step 6: Review & Finalize
        </h3>
        <p className="text-zinc-455 text-xs sm:text-sm">
          Double-check your creative decisions and aesthetic configurations before compiling them into a Master Blueprint Prompt.
        </p>
      </div>

      {/* Structured Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Project context summary */}
        <div className="p-6 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-4">
          <h4 className="text-sm font-semibold uppercase text-accent tracking-wider font-mono flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            Project context
          </h4>
          <div className="space-y-3.5 text-xs">
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Name</span>
              <span className="col-span-2 text-zinc-200 font-semibold">{store.project.name}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Industry</span>
              <span className="col-span-2 text-zinc-200">{store.project.industry}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Audience</span>
              <span className="col-span-2 text-zinc-200">{store.project.audience}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Primary CTA</span>
              <span className="col-span-2 text-accent font-semibold">&ldquo;{store.project.primaryCTA}&rdquo;</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Aesthetic Tone</span>
              <span className="col-span-2 text-zinc-200 uppercase tracking-widest font-mono text-[10px]">{store.project.tone}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-zinc-550">Description</span>
              <span className="text-zinc-300 italic leading-relaxed">&ldquo;{store.project.offer}&rdquo;</span>
            </div>
          </div>
        </div>

        {/* Global Design variables summary */}
        <div className="p-6 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-4">
          <h4 className="text-sm font-semibold uppercase text-accent tracking-wider font-mono flex items-center gap-2">
            <SwatchBook className="w-4 h-4" />
            Global Design System
          </h4>
          <div className="space-y-3.5 text-xs">
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Color Scheme</span>
              <span className="col-span-2 text-zinc-200 font-semibold uppercase tracking-wider">{store.globalDesign.theme} Mode</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Color Mood</span>
              <span className="col-span-2 text-zinc-200 font-semibold">{store.globalDesign.colorMood} glow</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Typography</span>
              <span className="col-span-2 text-zinc-200">{store.globalDesign.typography} scale</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Corners</span>
              <span className="col-span-2 text-zinc-200 uppercase font-mono tracking-wider">{store.globalDesign.radius}</span>
            </div>
            <div className="grid grid-cols-3">
              <span className="text-zinc-550">Density</span>
              <span className="col-span-2 text-zinc-200 uppercase font-mono tracking-wider">{store.globalDesign.density}</span>
            </div>
          </div>
        </div>

        {/* Hero section fold summary */}
        <div className="p-6 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-4">
          <h4 className="text-sm font-semibold uppercase text-accent tracking-wider font-mono flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Hero Fold Direction
          </h4>
          <div className="space-y-3.5 text-xs">
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Layout style</span>
              <span className="col-span-2 text-zinc-200 font-semibold">{store.hero.layout}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Background</span>
              <span className="col-span-2 text-zinc-200">{store.hero.background}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Headline Style</span>
              <span className="col-span-2 text-zinc-200">{store.hero.headlineStyle}</span>
            </div>
            <div className="grid grid-cols-3">
              <span className="text-zinc-550">Reveal Signature</span>
              <span className="col-span-2 text-accent font-semibold">{store.hero.motion}</span>
            </div>
          </div>
        </div>

        {/* Bento grid and motion settings summary */}
        <div className="p-6 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-4">
          <h4 className="text-sm font-semibold uppercase text-accent tracking-wider font-mono flex items-center gap-2">
            <LayoutGrid className="w-4 h-4" />
            Bento Grid & Motion Preferences
          </h4>
          <div className="space-y-3.5 text-xs">
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Bento Geometry</span>
              <span className="col-span-2 text-zinc-200 font-semibold">{store.bento.grid}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Card Material</span>
              <span className="col-span-2 text-zinc-200">{store.bento.cardMaterial}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Hover Spotlight</span>
              <span className="col-span-2 text-zinc-200">{store.bento.hover}</span>
            </div>
            <div className="grid grid-cols-3 border-b border-zinc-900/60 pb-2">
              <span className="text-zinc-550">Motion Library</span>
              <span className="col-span-2 text-accent font-semibold uppercase font-mono">{store.outputPreferences.animation}</span>
            </div>
            <div className="grid grid-cols-3">
              <span className="text-zinc-550">Personality</span>
              <span className="col-span-2 text-zinc-200 font-semibold uppercase font-mono text-[10px]">{store.motionPersonality}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Review warning validation banner */}
      <div className="p-4 rounded-lg bg-accent/5 border border-accent/20 text-xs text-zinc-350 leading-relaxed flex items-center gap-3">
        <CheckCircle className="w-5 h-5 text-accent shrink-0" />
        <span>Your visual Creative Direction is locked! Click <strong>Generate Prompt</strong> to compile this blueprint into a dense, AI-ready prompt.</span>
      </div>

    </div>
  );
}

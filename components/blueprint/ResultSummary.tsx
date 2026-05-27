"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { Button } from "../ui/button";
import { ArrowLeft, RefreshCw, Terminal, SwatchBook, Sparkles, LayoutGrid } from "lucide-react";
import { useRouter } from "next/navigation";

export function ResultSummary() {
  const store = useBlueprintStore();
  const router = useRouter();

  const handleStartOver = () => {
    store.resetBlueprint();
    router.push("/create");
  };

  return (
    <div className="w-full flex flex-col gap-6 p-6 rounded-xl border border-zinc-900 bg-zinc-950/40 text-left relative overflow-hidden select-none">
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

      {/* Title */}
      <div className="space-y-1 relative z-10">
        <h3 className="text-xs uppercase text-accent tracking-widest font-mono font-semibold">
          creative compilation
        </h3>
        <h4 className="text-lg font-bold text-white tracking-tight">
          Blueprint Summary
        </h4>
        <p className="text-[11px] text-zinc-500 font-sans leading-tight">
          Your creative directions have been synthesized into a technical prompt payload.
        </p>
      </div>

      {/* Selected Modules Details list */}
      <div className="space-y-4 relative z-10 text-xs text-zinc-400">
        
        {/* Project Block */}
        <div className="space-y-2 border-b border-zinc-900/60 pb-3">
          <span className="text-[10px] text-zinc-550 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            Project profile
          </span>
          <div className="space-y-1.5 pl-5">
            <div className="flex justify-between">
              <span className="text-zinc-550">Name</span>
              <span className="text-zinc-200 font-semibold">{store.project.name || "Untitled"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-550">Aesthetic Tone</span>
              <span className="text-accent uppercase font-mono text-[10px]">{store.project.tone}</span>
            </div>
          </div>
        </div>

        {/* Global Design block */}
        <div className="space-y-2 border-b border-zinc-900/60 pb-3">
          <span className="text-[10px] text-zinc-550 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
            <SwatchBook className="w-3.5 h-3.5" />
            Design tokens
          </span>
          <div className="space-y-1.5 pl-5">
            <div className="flex justify-between">
              <span className="text-zinc-550">Theme Canvas</span>
              <span className="text-zinc-200 capitalize">{store.globalDesign.theme} Mode</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-550">Color mood</span>
              <span className="text-zinc-200 capitalize">{store.globalDesign.colorMood}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-550">Typography</span>
              <span className="text-zinc-200 capitalize">{store.globalDesign.typography.replace("-", " ")}</span>
            </div>
          </div>
        </div>

        {/* Hero Section block */}
        <div className="space-y-2 border-b border-zinc-900/60 pb-3">
          <span className="text-[10px] text-zinc-550 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Hero Fold
          </span>
          <div className="space-y-1.5 pl-5">
            <div className="flex justify-between">
              <span className="text-zinc-550">Layout Composition</span>
              <span className="text-zinc-200 capitalize">{store.hero.layout.replace("-", " ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-550">Reveal Sequence</span>
              <span className="text-zinc-200 capitalize">{store.hero.motion.replace("-", " ")}</span>
            </div>
          </div>
        </div>

        {/* Bento grid features */}
        <div className="space-y-2">
          <span className="text-[10px] text-zinc-550 font-bold uppercase tracking-wider font-mono flex items-center gap-1.5">
            <LayoutGrid className="w-3.5 h-3.5" />
            Bento Grid Modules
          </span>
          <div className="space-y-1.5 pl-5">
            <div className="flex justify-between">
              <span className="text-zinc-550">Grid Shape</span>
              <span className="text-zinc-200 capitalize">{store.bento.grid.replace("-", " ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-550">Materials</span>
              <span className="text-zinc-200 capitalize">{store.bento.cardMaterial}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Control buttons */}
      <div className="flex flex-col gap-2 pt-4 border-t border-zinc-900 mt-2 relative z-10">
        <Button variant="outline" size="sm" onClick={() => { store.goToStep(6); router.push("/create"); }} className="gap-1.5 justify-center">
          <ArrowLeft className="w-3.5 h-3.5" />
          Edit Choices
        </Button>
        <Button variant="secondary" size="sm" onClick={handleStartOver} className="gap-1.5 justify-center">
          <RefreshCw className="w-3.5 h-3.5" />
          Create New Blueprint
        </Button>
      </div>

    </div>
  );
}

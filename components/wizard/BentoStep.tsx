"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { OptionCard } from "./OptionCard";
import {
  BENTO_GRID_OPTIONS,
  BENTO_MATERIAL_OPTIONS,
  BENTO_HOVER_OPTIONS,
  BENTO_ENTRANCE_OPTIONS,
} from "../../data/wizard-options";
import { Grid, Eye, Sliders, Layers } from "lucide-react";

export function BentoStep() {
  const bento = useBlueprintStore((state) => state.bento);
  const setBentoField = useBlueprintStore((state) => state.setBentoField);

  return (
    <div className="w-full flex flex-col gap-10 max-w-4xl mx-auto text-left">
      
      {/* Intro */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Step 4: Bento Grid & Features Section
        </h3>
        <p className="text-zinc-450 text-xs sm:text-sm">
          Define structural layouts, material shadows, spotlight cursor tracking, and scroll-triggers for sub-features.
        </p>
      </div>

      {/* Grid configuration */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Grid className="w-4 h-4 text-accent" />
          Grid Composition Geometry
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {BENTO_GRID_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={bento.grid === opt.id}
              onClick={() => setBentoField("grid", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Material selection */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Layers className="w-4 h-4 text-accent" />
          Card Container Materials
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {BENTO_MATERIAL_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={bento.cardMaterial === opt.id}
              onClick={() => setBentoField("cardMaterial", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Hover spotlights & entrances side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Hover spots */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
            <Eye className="w-4 h-4 text-accent" />
            Interactive Hover Physics
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {BENTO_HOVER_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.id}
                title={opt.title}
                description={opt.description}
                isSelected={bento.hover === opt.id}
                onClick={() => setBentoField("hover", opt.id)}
              />
            ))}
          </div>
        </div>

        {/* Entrance glides */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
            <Sliders className="w-4 h-4 text-accent" />
            Viewport Entrance Choreographies
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BENTO_ENTRANCE_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.id}
                title={opt.title}
                description={opt.description}
                isSelected={bento.entrance === opt.id}
                onClick={() => setBentoField("entrance", opt.id)}
              />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { OptionCard } from "./OptionCard";
import {
  HERO_LAYOUT_OPTIONS,
  HERO_BG_OPTIONS,
  HERO_HEADLINE_OPTIONS,
  HERO_MOTION_OPTIONS,
} from "../../data/wizard-options";
import { Columns, Eye, Sliders, Type } from "lucide-react";

export function HeroStep() {
  const hero = useBlueprintStore((state) => state.hero);
  const setHeroField = useBlueprintStore((state) => state.setHeroField);

  return (
    <div className="w-full flex flex-col gap-10 max-w-4xl mx-auto text-left">
      
      {/* Intro */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Step 3: Hero Section Blueprint
        </h3>
        <p className="text-zinc-450 text-xs sm:text-sm">
          Define composition, backdrop depth, display styling, and initial viewport reveal animations for the landing fold.
        </p>
      </div>

      {/* Hero Layout */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Columns className="w-4 h-4 text-accent" />
          Hero Viewport Composition
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HERO_LAYOUT_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={hero.layout === opt.id}
              onClick={() => setHeroField("layout", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Hero Background */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Eye className="w-4 h-4 text-accent" />
          Background Backdrop & Layering
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {HERO_BG_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={hero.background === opt.id}
              onClick={() => setHeroField("background", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Headline style & Initial reveals side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Headline type */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
            <Type className="w-4 h-4 text-accent" />
            Headline Typography Styling
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {HERO_HEADLINE_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.id}
                title={opt.title}
                description={opt.description}
                isSelected={hero.headlineStyle === opt.id}
                onClick={() => setHeroField("headlineStyle", opt.id)}
              />
            ))}
          </div>
        </div>

        {/* Load animations */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
            <Sliders className="w-4 h-4 text-accent" />
            Entry Load Reveals
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HERO_MOTION_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.id}
                title={opt.title}
                description={opt.description}
                isSelected={hero.motion === opt.id}
                onClick={() => setHeroField("motion", opt.id)}
              />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

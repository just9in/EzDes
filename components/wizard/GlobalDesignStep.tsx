"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { OptionCard } from "./OptionCard";
import {
  THEME_OPTIONS,
  COLOR_MOOD_OPTIONS,
  TYPOGRAPHY_OPTIONS,
  RADIUS_OPTIONS,
  DENSITY_OPTIONS,
} from "../../data/wizard-options";
import { Moon, Sun, Palette, Type, Compass, Columns } from "lucide-react";

export function GlobalDesignStep() {
  const design = useBlueprintStore((state) => state.globalDesign);
  const setGlobalDesignField = useBlueprintStore((state) => state.setGlobalDesignField);

  return (
    <div className="w-full flex flex-col gap-10 max-w-4xl mx-auto text-left">
      
      {/* Intro heading */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Step 2: Global Design System
        </h3>
        <p className="text-zinc-450 text-xs sm:text-sm">
          Select visual canvas tokens. These are compiled directly into HSL CSS variables, fluid responsive margins, padding density levels, and font family guidelines.
        </p>
      </div>

      {/* Theme Selection */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Moon className="w-4 h-4 text-accent" />
          Canvas Base Theme
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {THEME_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              badge={opt.badge}
              isSelected={design.theme === opt.id}
              onClick={() => setGlobalDesignField("theme", opt.id)}
              icon={opt.id === "dark" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            />
          ))}
        </div>
      </div>

      {/* Color Mood */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Palette className="w-4 h-4 text-accent" />
          Color Mood Profile
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {COLOR_MOOD_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={design.colorMood === opt.id}
              onClick={() => setGlobalDesignField("colorMood", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Typography scale */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Type className="w-4 h-4 text-accent" />
          Typography Scales
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TYPOGRAPHY_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={design.typography === opt.id}
              onClick={() => setGlobalDesignField("typography", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Card Radius & Density side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Border radius */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
            <Compass className="w-4 h-4 text-accent" />
            Border Corner Radius
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {RADIUS_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.id}
                title={opt.title}
                description={opt.description}
                isSelected={design.radius === opt.id}
                onClick={() => setGlobalDesignField("radius", opt.id)}
              />
            ))}
          </div>
        </div>

        {/* Layout density */}
        <div className="space-y-4">
          <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
            <Columns className="w-4 h-4 text-accent" />
            Layout Margin Density
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {DENSITY_OPTIONS.map((opt) => (
              <OptionCard
                key={opt.id}
                title={opt.title}
                description={opt.description}
                isSelected={design.density === opt.id}
                onClick={() => setGlobalDesignField("density", opt.id)}
              />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

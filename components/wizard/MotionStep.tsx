"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { OptionCard } from "./OptionCard";
import {
  ANIMATION_LIB_OPTIONS,
  DETAIL_LEVEL_OPTIONS,
  MOTION_PERSONALITY_OPTIONS,
} from "../../data/wizard-options";
import { Sparkles, SwatchBook, Settings } from "lucide-react";

export function MotionStep() {
  const outputPrefs = useBlueprintStore((state) => state.outputPreferences);
  const motionPersonality = useBlueprintStore((state) => state.motionPersonality);
  const setOutputPreferenceField = useBlueprintStore((state) => state.setOutputPreferenceField);
  const setMotionPersonality = useBlueprintStore((state) => state.setMotionPersonality);

  return (
    <div className="w-full flex flex-col gap-10 max-w-4xl mx-auto text-left">
      
      {/* Intro */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Step 5: Output & Motion Preferences
        </h3>
        <p className="text-zinc-450 text-xs sm:text-sm">
          Fine-tune the animation framework parameters, blueprint detail levels, and overall dynamic spring curves.
        </p>
      </div>

      {/* Animation Library */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent" />
          Animation Framework
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ANIMATION_LIB_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={outputPrefs.animation === opt.id}
              onClick={() => setOutputPreferenceField("animation", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Detail Level */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <Settings className="w-4 h-4 text-accent" />
          Blueprint Detail Constraints
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {DETAIL_LEVEL_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={outputPrefs.detailLevel === opt.id}
              onClick={() => setOutputPreferenceField("detailLevel", opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Motion personality */}
      <div className="space-y-4">
        <h4 className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono flex items-center gap-2">
          <SwatchBook className="w-4 h-4 text-accent" />
          System Motion Personality
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {MOTION_PERSONALITY_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={motionPersonality === opt.id}
              onClick={() => setMotionPersonality(opt.id)}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

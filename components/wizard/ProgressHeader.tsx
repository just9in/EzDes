"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { cn } from "../../lib/utils";
import { Check } from "lucide-react";

export function ProgressHeader() {
  const currentStep = useBlueprintStore((state) => state.currentStep);
  const goToStep = useBlueprintStore((state) => state.goToStep);

  const steps = [
    { number: 1, label: "Basics" },
    { number: 2, label: "Design System" },
    { number: 3, label: "Hero Block" },
    { number: 4, label: "Bento Grid" },
    { number: 5, label: "Motion Profiles" },
    { number: 6, label: "Review" },
  ];

  const progressPercent = Math.round(((currentStep - 1) / 5) * 100);

  return (
    <div className="w-full flex flex-col gap-5 py-6 border-b border-white/[0.04] bg-zinc-950/50 backdrop-blur-md sticky top-16 z-30 select-none px-4 md:px-8">
      <div className="max-w-4xl mx-auto w-full">
        
        {/* Step circles list */}
        <div className="flex items-center justify-between relative z-10 w-full">
          
          {/* Background Connecting bar */}
          <div className="absolute top-[18px] left-[5%] right-[5%] h-0.5 bg-zinc-900 -z-10 w-[90%]">
            <div
              className="h-full bg-accent transition-all duration-500 ease-[0.16,1,0.3,1]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {steps.map((s) => {
            const isCompleted = s.number < currentStep;
            const isActive = s.number === currentStep;

            return (
              <button
                key={s.number}
                onClick={() => goToStep(s.number)}
                className="flex flex-col items-center gap-2 group cursor-pointer outline-none focus:outline-none"
              >
                <div
                  className={cn(
                    "w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold font-mono border-2 transition-all duration-500",
                    isCompleted && "bg-accent border-accent text-white",
                    isActive && "bg-zinc-950 border-accent text-accent shadow-[0_0_15px_rgba(139,92,246,0.25)]",
                    !isCompleted && !isActive && "bg-zinc-950 border-zinc-800 text-zinc-500 group-hover:border-zinc-700 group-hover:text-zinc-300"
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 stroke-[3px]" />
                  ) : (
                    <span>{s.number}</span>
                  )}
                </div>

                <span
                  className={cn(
                    "text-[10px] sm:text-[11px] font-medium tracking-tight hidden sm:block transition-colors duration-300",
                    isActive && "text-accent",
                    isCompleted && "text-zinc-300",
                    !isCompleted && !isActive && "text-zinc-550 group-hover:text-zinc-300"
                  )}
                >
                  {s.label}
                </span>
              </button>
            );
          })}

        </div>

      </div>
    </div>
  );
}

"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { Button } from "../ui/button";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

interface StepNavigationProps {
  onGenerate?: () => void;
}

export function StepNavigation({ onGenerate }: StepNavigationProps) {
  const router = useRouter();
  const currentStep = useBlueprintStore((state) => state.currentStep);
  const project = useBlueprintStore((state) => state.project);
  const prevStep = useBlueprintStore((state) => state.prevStep);
  const nextStep = useBlueprintStore((state) => state.nextStep);

  // Validation rules for Step 1
  const isStep1Invalid =
    !project.name.trim() ||
    !project.industry.trim() ||
    !project.audience.trim() ||
    !project.offer.trim() ||
    !project.primaryCTA.trim() ||
    !project.tone;

  const isNextDisabled = currentStep === 1 && isStep1Invalid;

  const handleNextClick = () => {
    if (currentStep === 6) {
      if (onGenerate) {
        onGenerate();
      } else {
        router.push("/result");
      }
    } else {
      nextStep();
    }
  };

  return (
    <div className="w-full flex items-center justify-between pt-8 border-t border-white/[0.04] mt-12 max-w-4xl mx-auto px-4 md:px-0 select-none">
      
      {/* Back button */}
      {currentStep > 1 ? (
        <Button variant="outline" onClick={prevStep} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
      ) : (
        <div className="w-10" />
      )}

      {/* Next / Generate button */}
      <Button
        variant="primary"
        onClick={handleNextClick}
        disabled={isNextDisabled}
        className="gap-2 shrink-0 min-w-[140px]"
      >
        {currentStep === 6 ? (
          <>
            Generate Prompt
            <Sparkles className="w-4 h-4" />
          </>
        ) : (
          <>
            Continue
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </Button>

    </div>
  );
}

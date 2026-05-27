"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { ProgressHeader } from "./ProgressHeader";
import { StepNavigation } from "./StepNavigation";
import { ProjectBasicsStep } from "./ProjectBasicsStep";
import { GlobalDesignStep } from "./GlobalDesignStep";
import { HeroStep } from "./HeroStep";
import { BentoStep } from "./BentoStep";
import { MotionStep } from "./MotionStep";
import { ReviewStep } from "./ReviewStep";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export function WizardShell() {
  const router = useRouter();
  const currentStep = useBlueprintStore((state) => state.currentStep);

  const renderActiveStep = () => {
    switch (currentStep) {
      case 1:
        return <ProjectBasicsStep />;
      case 2:
        return <GlobalDesignStep />;
      case 3:
        return <HeroStep />;
      case 4:
        return <BentoStep />;
      case 5:
        return <MotionStep />;
      case 6:
        return <ReviewStep />;
      default:
        return <ProjectBasicsStep />;
    }
  };

  const handleGeneratePrompt = () => {
    router.push("/result");
  };

  return (
    <div className="w-full min-h-screen bg-[#030303] text-zinc-100 flex flex-col font-sans select-none pb-24 relative">
      {/* Background Grids & Sparks */}
      <div className="grid-pattern opacity-40 pointer-events-none" />
      <div className="noise-overlay" />

      {/* Progress header tracking */}
      <ProgressHeader />

      {/* Active wizard workspace area */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 md:px-8 mt-12 flex flex-col">
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {renderActiveStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Step navigational deck */}
        <StepNavigation onGenerate={handleGeneratePrompt} />
      </main>
    </div>
  );
}

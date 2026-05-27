import { create } from "zustand";
import { EzdesBlueprintState, ProjectContext, GlobalDesign, HeroSectionConfig, BentoSectionConfig, OutputPreferences } from "../types/blueprint";

interface BlueprintStore extends EzdesBlueprintState {
  setProjectField: <K extends keyof ProjectContext>(field: K, value: ProjectContext[K]) => void;
  setGlobalDesignField: <K extends keyof GlobalDesign>(field: K, value: GlobalDesign[K]) => void;
  setHeroField: <K extends keyof HeroSectionConfig>(field: K, value: HeroSectionConfig[K]) => void;
  setBentoField: <K extends keyof BentoSectionConfig>(field: K, value: BentoSectionConfig[K]) => void;
  setOutputPreferenceField: <K extends keyof OutputPreferences>(field: K, value: OutputPreferences[K]) => void;
  setMotionPersonality: (personality: EzdesBlueprintState["motionPersonality"]) => void;
  goToStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetBlueprint: () => void;
}

const DEFAULT_STATE: EzdesBlueprintState = {
  currentStep: 1,
  project: {
    name: "",
    industry: "",
    audience: "",
    offer: "",
    primaryCTA: "",
    tone: "premium",
  },
  globalDesign: {
    theme: "dark",
    colorMood: "cinematic",
    typography: "geometric-sans",
    radius: "soft",
    density: "balanced",
  },
  hero: {
    layout: "center-monolith",
    background: "solid-noise",
    headlineStyle: "massive",
    motion: "word-stagger",
  },
  bento: {
    grid: "asymmetric-hero-feature",
    cardMaterial: "glass",
    hover: "radial-spotlight",
    entrance: "scroll-glide",
  },
  outputPreferences: {
    framework: "nextjs",
    styling: "tailwind-shadcn",
    animation: "framer-motion",
    detailLevel: "strict",
  },
  motionPersonality: "calm",
};

export const useBlueprintStore = create<BlueprintStore>((set) => ({
  ...DEFAULT_STATE,

  setProjectField: (field, value) =>
    set((state) => ({
      project: {
        ...state.project,
        [field]: value,
      },
    })),

  setGlobalDesignField: (field, value) =>
    set((state) => ({
      globalDesign: {
        ...state.globalDesign,
        [field]: value,
      },
    })),

  setHeroField: (field, value) =>
    set((state) => ({
      hero: {
        ...state.hero,
        [field]: value,
      },
    })),

  setBentoField: (field, value) =>
    set((state) => ({
      bento: {
        ...state.bento,
        [field]: value,
      },
    })),

  setOutputPreferenceField: (field, value) =>
    set((state) => ({
      outputPreferences: {
        ...state.outputPreferences,
        [field]: value,
      },
    })),

  setMotionPersonality: (personality) =>
    set(() => ({
      motionPersonality: personality,
    })),

  goToStep: (step) =>
    set(() => ({
      currentStep: Math.max(1, Math.min(6, step)),
    })),

  nextStep: () =>
    set((state) => ({
      currentStep: Math.min(6, state.currentStep + 1),
    })),

  prevStep: () =>
    set((state) => ({
      currentStep: Math.max(1, state.currentStep - 1),
    })),

  resetBlueprint: () => set(() => ({ ...DEFAULT_STATE })),
}));

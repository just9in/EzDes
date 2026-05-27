export type ProjectContext = {
  name: string;
  industry: string;
  audience: string;
  offer: string;
  primaryCTA: string;
  tone: "premium" | "playful" | "technical" | "luxury" | "brutalist";
};

export type GlobalDesign = {
  theme: "dark" | "light";
  colorMood: "cinematic" | "editorial" | "vibrant" | "minimal" | "neo-brutalist";
  typography: "geometric-sans" | "serif-luxury" | "monospace-dev";
  radius: "sharp" | "soft" | "pill";
  density: "spacious" | "balanced" | "compact";
};

export type HeroSectionConfig = {
  layout: "center-monolith" | "split-50-50" | "bottom-anchor";
  background: "solid-noise" | "video" | "webgl-3d" | "gradient-mesh";
  headlineStyle: "massive" | "editorial" | "technical";
  motion: "word-stagger" | "blur-reveal" | "parallax" | "minimal-fade";
};

export type BentoSectionConfig = {
  grid: "asymmetric-hero-feature" | "perfect-matrix" | "alternating-flow";
  cardMaterial: "flat" | "glass" | "soft-cinematic";
  hover: "magnetic-lift" | "radial-spotlight" | "image-reveal";
  entrance: "cascading-pop" | "scroll-glide";
};

export type OutputPreferences = {
  framework: "nextjs";
  styling: "tailwind-shadcn";
  animation: "framer-motion" | "gsap";
  detailLevel: "strict" | "balanced" | "experimental";
};

export type EzdesBlueprintState = {
  project: ProjectContext;
  globalDesign: GlobalDesign;
  hero: HeroSectionConfig;
  bento: BentoSectionConfig;
  outputPreferences: OutputPreferences;
  
  // Custom interactive wizard flow helper parameters
  currentStep: number;
  motionPersonality?: "calm" | "sharp" | "dramatic" | "playful";
};

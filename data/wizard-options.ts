export interface WizardOption<T extends string> {
  id: T;
  title: string;
  description: string;
  badge?: string;
}

export const TONE_OPTIONS: WizardOption<"premium" | "playful" | "technical" | "luxury" | "brutalist">[] = [
  {
    id: "premium",
    title: "Premium SaaS",
    description: "Sleek, refined, and highly trustworthy. Dark mode, deep violet highlights, clean geometric layouts.",
  },
  {
    id: "luxury",
    title: "Editorial Luxury",
    description: "High-contrast, elegant typography, generous spacing, and slow, cinematic transitions.",
  },
  {
    id: "technical",
    title: "Developer / Technical",
    description: "Structured, data-dense, monospace elements, subtle grids, and sharp motion details.",
  },
  {
    id: "brutalist",
    title: "Neo-Brutalist",
    description: "High impact, heavy borders, stark typography, raw structure, and kinetics.",
  },
  {
    id: "playful",
    title: "Playful / Modern",
    description: "Soft borders, vibrant organic colors, high responsiveness, and spring-based animations.",
  },
];

export const THEME_OPTIONS: WizardOption<"dark" | "light">[] = [
  {
    id: "dark",
    title: "Cinematic Dark",
    description: "Deep charcoal and absolute black canvas. Highlights pop, high perceived value, easy on the eyes.",
    badge: "Recommended",
  },
  {
    id: "light",
    title: "Editorial Light",
    description: "Crisp white and soft off-white canvas. Clean margins, stark contrast, maximum readability.",
  },
];

export const COLOR_MOOD_OPTIONS: WizardOption<"cinematic" | "editorial" | "vibrant" | "minimal" | "neo-brutalist">[] = [
  {
    id: "cinematic",
    title: "Cinematic Glow",
    description: "Deep obsidian backdrop with elegant neon or violet soft radial glows and deep shadow structures.",
  },
  {
    id: "editorial",
    title: "Stark Editorial",
    description: "High contrast monochrome bases with a single signature brand color. Feels elite, like a print magazine.",
  },
  {
    id: "vibrant",
    title: "Vibrant Interactive",
    description: "Daring color pairs, active hover mesh accents, and highly visible interactive hotspots.",
  },
  {
    id: "minimal",
    title: "Quiet Luxury",
    description: "Subtle differences in grays and slates, no loud accents. Let typography and layout speak.",
  },
  {
    id: "neo-brutalist",
    title: "Raw Brutalist",
    description: "Stark primary yellow or lime paired with absolute black. High-contrast thick borders, zero gradients.",
  },
];

export const TYPOGRAPHY_OPTIONS: WizardOption<"geometric-sans" | "serif-luxury" | "monospace-dev">[] = [
  {
    id: "geometric-sans",
    title: "Geometric Sans (Inter/Geist)",
    description: "Clean, mathematical, modern sans-serif. Highly readable at all scales. Great for tech.",
  },
  {
    id: "serif-luxury",
    title: "Luxury High-Contrast Serif",
    description: "Elegant serif titles paired with clean body text. Excellent for editorial, finance, and agency pages.",
  },
  {
    id: "monospace-dev",
    title: "Technical Monospace",
    description: "Developer-centric aesthetic. Excellent for documentation, devtools, APIs, or terminal themes.",
  },
];

export const RADIUS_OPTIONS: WizardOption<"sharp" | "soft" | "pill">[] = [
  {
    id: "sharp",
    title: "Sharp (0px)",
    description: "Zero border-radius. Clean, raw edges. Perfect for Brutalist, technical, or fine art designs.",
  },
  {
    id: "soft",
    title: "Subtle Soft (8px - 12px)",
    description: "Standard responsive roundness. Balanced, premium, and natural for card and input containers.",
  },
  {
    id: "pill",
    title: "Organic Pill / Fluid",
    description: "Highly rounded buttons and chip pills. Friendly, dynamic, and fluid feel.",
  },
];

export const DENSITY_OPTIONS: WizardOption<"spacious" | "balanced" | "compact">[] = [
  {
    id: "spacious",
    title: "Airy / Spacious",
    description: "Extreme breathing room (padding 24-32). Perfect for high-status landing pages where layout is key.",
  },
  {
    id: "balanced",
    title: "Balanced standard",
    description: "Standard industrial layouts. Perfect combination of data density and spatial breathing room.",
  },
  {
    id: "compact",
    title: "Data-Dense / Compact",
    description: "Maximizes viewport real estate. Perfect for SaaS command decks and detail-oriented builders.",
  },
];

export const HERO_LAYOUT_OPTIONS: WizardOption<"center-monolith" | "split-50-50" | "bottom-anchor">[] = [
  {
    id: "center-monolith",
    title: "Center Monolith",
    description: "Huge centralized headline, centered CTA deck, followed by a massive high-fidelity showcase mockup below.",
  },
  {
    id: "split-50-50",
    title: "Split Screen (50/50)",
    description: "Headline and copy lock on the left, interactive showcase or immersive media assets anchor on the right.",
  },
  {
    id: "bottom-anchor",
    title: "Bottom Anchor",
    description: "Headline floats to the bottom of the initial screen, placing the user directly inside a visual backdrop.",
  },
];

export const HERO_BG_OPTIONS: WizardOption<"solid-noise" | "video" | "webgl-3d" | "gradient-mesh">[] = [
  {
    id: "solid-noise",
    title: "Solid + Micro Noise",
    description: "Subtle fine-grained analog noise texture overlaying deep solid surfaces. High organic depth.",
  },
  {
    id: "gradient-mesh",
    title: "Moving Gradient Mesh",
    description: "Slow, fluid color meshes morphing in the background. Premium SaaS visual signature.",
  },
  {
    id: "webgl-3d",
    title: "WebGL 3D Interactive Canvas",
    description: "Interactive particle fields or abstract geometries reacting to scroll and mouse coordinates.",
  },
  {
    id: "video",
    title: "Immersive Video Ambient Layer",
    description: "Subtle high-definition ambient looping video filtered by black overlay masks.",
  },
];

export const HERO_HEADLINE_OPTIONS: WizardOption<"massive" | "editorial" | "technical">[] = [
  {
    id: "massive",
    title: "Massive Display",
    description: "Ultra-bold extra-tracking titles spanning the full grid viewport. Impossible to ignore.",
  },
  {
    id: "editorial",
    title: "Serif / Editorial Contrast",
    description: "Elegantly light italic headlines combined with heavy sans-serif display. Premium contrast.",
  },
  {
    id: "technical",
    title: "Monospace / Structured",
    description: "Upper-case tags, bracket elements, and code block style sub-headers.",
  },
];

export const HERO_MOTION_OPTIONS: WizardOption<"word-stagger" | "blur-reveal" | "parallax" | "minimal-fade">[] = [
  {
    id: "word-stagger",
    title: "Word-by-word Stagger",
    description: "Words pull up from mask containers sequentially. Extremely responsive feeling.",
  },
  {
    id: "blur-reveal",
    title: "Atmospheric Blur Reveal",
    description: "Elements dissolve in while smoothly shifting from an abstract blur to highly sharp visibility.",
  },
  {
    id: "parallax",
    title: "Layered Mouse Parallax",
    description: "Content shifts slightly in opposition to mouse movement to create dimensional perspective.",
  },
  {
    id: "minimal-fade",
    title: "Subtle Micro-Fade",
    description: "Direct linear fade-in with minimal spatial offset. Best for ultra-clean layouts.",
  },
];

export const BENTO_GRID_OPTIONS: WizardOption<"asymmetric-hero-feature" | "perfect-matrix" | "alternating-flow">[] = [
  {
    id: "asymmetric-hero-feature",
    title: "Asymmetric Bento Layout",
    description: "One double-size anchor card highlighting the core capability, surrounded by 3-4 supporting action cards.",
  },
  {
    id: "perfect-matrix",
    title: "Perfect Matrix (3x3)",
    description: "Uniform, perfectly aligned cells. Focuses completely on content clarity and systematic design.",
  },
  {
    id: "alternating-flow",
    title: "Alternating Flow",
    description: "Zig-zag layouts shifting visual weight block-by-block. Retains engagement during deep scrolls.",
  },
];

export const BENTO_MATERIAL_OPTIONS: WizardOption<"flat" | "glass" | "soft-cinematic">[] = [
  {
    id: "glass",
    title: "Glassmorphism / Translucent",
    description: "Subtle borders, translucent backgrounds, and intense backdrop blur filter layers.",
  },
  {
    id: "soft-cinematic",
    title: "Soft Cinematic Shadow",
    description: "Deep carbon black layers with fine gradients, and deep diffuse drop shadows that rise on hover.",
  },
  {
    id: "flat",
    title: "Flat Minimal / Stark Border",
    description: "Solid high-contrast containers outlined by crisp, clear solid line structures. Zero curves.",
  },
];

export const BENTO_HOVER_OPTIONS: WizardOption<"magnetic-lift" | "radial-spotlight" | "image-reveal">[] = [
  {
    id: "radial-spotlight",
    title: "Radial Border Spotlight",
    description: "A soft, glowing spotlight follows the cursor underneath a translucent border layer.",
  },
  {
    id: "magnetic-lift",
    title: "Magnetic Smooth Lift",
    description: "Cards tilt slightly in 3D space toward the cursor while lifting upwards with deep shadows.",
  },
  {
    id: "image-reveal",
    title: "Ambient Image Mask Reveal",
    description: "A full-fidelity illustrative asset slowly increases opacity and focus inside the card container.",
  },
];

export const BENTO_ENTRANCE_OPTIONS: WizardOption<"cascading-pop" | "scroll-glide">[] = [
  {
    id: "scroll-glide",
    title: "Immersive Scroll Glide",
    description: "As sections cross the viewport threshhold, they slide up from below with variable speed anchors.",
  },
  {
    id: "cascading-pop",
    title: "Cascading Step Reveal",
    description: "Sequential pop-reveal utilizing a grid index delay multiplier. Feels rich and active.",
  },
];

export const ANIMATION_LIB_OPTIONS: WizardOption<"framer-motion" | "gsap">[] = [
  {
    id: "framer-motion",
    title: "Framer Motion",
    description: "Standard declarative React animation. Best for component-scoped spring motion and page transitions.",
  },
  {
    id: "gsap",
    title: "GSAP (GreenSock)",
    description: "High-performance imperative animation. Best for extreme timeline control, 3D scroll triggers, and complex layouts.",
  },
];

export const DETAIL_LEVEL_OPTIONS: WizardOption<"strict" | "balanced" | "experimental">[] = [
  {
    id: "strict",
    title: "Strict & Production-Ready",
    description: "Output includes pixel-perfect layouts, strict CSS class requirements, and optimized animation variables.",
  },
  {
    id: "balanced",
    title: "Balanced Creative Flow",
    description: "High spatial details combined with freedom for the AI to fill copy or make context adjustments.",
  },
  {
    id: "experimental",
    title: "Experimental / Conceptual",
    description: "High aesthetic limits, complex abstract assets, and daring fluid kinetic transitions.",
  },
];

export const MOTION_PERSONALITY_OPTIONS: WizardOption<"calm" | "sharp" | "dramatic" | "playful">[] = [
  {
    id: "calm",
    title: "Calm and Premium",
    description: "Slow ease-out reveals, heavy spring dampening, very subtle fades. Feels expensive.",
  },
  {
    id: "sharp",
    title: "Sharp and Technical",
    description: "Short duration transition (150-200ms), linear ease-outs, instant reactivity. Feels highly efficient.",
  },
  {
    id: "dramatic",
    title: "Dramatic and Cinematic",
    description: "Massive scale transforms, blur overrides, high initial delays. Built to amaze and captivate.",
  },
  {
    id: "playful",
    title: "Playful and Kinetic",
    description: "Stretchy elastic spring curves, bouncy hovers, and constant micro-animations.",
  },
];

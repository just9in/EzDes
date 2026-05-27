# Ezdes — AI Creative Director & Prompt Compiler (MVP)

**Ezdes** is a design-tool-inspired, premium visual creative-direction wizard and prompt compiler. It solves a major bottleneck in frontend development: **most developers get mediocre, template-like frontend output from AI coding assistants because their prompts are vague and lack spatial, typographic, and motion choreography details.**

Instead of generating React code directly, **Ezdes** guides users through a premium visual form matrix, captures their precise aesthetic and structural choices, and compiles those configurations into a highly detailed, technical **Master Blueprint Prompt**. This blueprint is copy-ready for direct injection into Cursor, Claude, v0, Lovable, or any LLM-based page builder, allowing them to output pixel-perfect, custom frontend solutions.

---

## ━━━━━━━━━━━━━━━━━━━━
##  PRODUCT WORKFLOW & PATHS
## ━━━━━━━━━━━━━━━━━━━━

Ezdes enforces a single, frictionless visual stream:
```txt
Landing Page (/) ➔ Creative Wizard (/create) ➔ Summary Review ➔ Prompt Workspace (/result)
```

1. **Landing Page (`/`)**: A high-end dark SaaS introduction featuring micro-noises, radial spotlights, bento highlight arrays, and an interactive active compiler showcase card.
2. **Creative Stepper Wizard (`/create`)**: A 6-step responsive selector matrix leveraging card-based inputs to choose layouts, typography scales, spacing density, and animation personalità:
   - **Step 1: Basics** (Name, Industry, Description, CTA text, Brand Tone).
   - **Step 2: Design Tokens** (Canvas theme, Color mood, Font pairs, Corner radii, Pad density).
   - **Step 3: Hero Composition** (Structure layouts, Backdrops, Headline designs, Entry reveals).
   - **Step 4: Bento Geometry** (Asymmetric features, Materials, Spots hovers, Scroll entrances).
   - **Step 5: Motion Profiles** (Framer Motion / GSAP, Timing scales, Stiffness parameters).
   - **Step 6: Review** (Structured overview cards summarizing configurations before build).
3. **Prompt Dashboard (`/result`)**: Renders a split workspace. The left column lists chosen design blocks, and the right column houses a custom, scrollable **Markdown Terminal** preview with line numbers and a dynamic Clipboard Copy button. Includes safe empty-state redirects.

---

## ━━━━━━━━━━━━━━━━━━━━
##  STATE ARCHITECTURE
## ━━━━━━━━━━━━━━━━━━━━

All configurations are handled inside a type-safe Zustand store, maintaining default baseline choices to protect against dead layout states.

```typescript
type EzdesBlueprintState = {
  project: {
    name: string;
    industry: string;
    audience: string;
    offer: string;
    primaryCTA: string;
    tone: "premium" | "playful" | "technical" | "luxury" | "brutalist";
  };
  globalDesign: {
    theme: "dark" | "light";
    colorMood: "cinematic" | "editorial" | "vibrant" | "minimal" | "neo-brutalist";
    typography: "geometric-sans" | "serif-luxury" | "monospace-dev";
    radius: "sharp" | "soft" | "pill";
    density: "spacious" | "balanced" | "compact";
  };
  hero: {
    layout: "center-monolith" | "split-50-50" | "bottom-anchor";
    background: "solid-noise" | "video" | "webgl-3d" | "gradient-mesh";
    headlineStyle: "massive" | "editorial" | "technical";
    motion: "word-stagger" | "blur-reveal" | "parallax" | "minimal-fade";
  };
  bento: {
    grid: "asymmetric-hero-feature" | "perfect-matrix" | "alternating-flow";
    cardMaterial: "flat" | "glass" | "soft-cinematic";
    hover: "magnetic-lift" | "radial-spotlight" | "image-reveal";
    entrance: "cascading-pop" | "scroll-glide";
  };
  outputPreferences: {
    framework: "nextjs";
    styling: "tailwind-shadcn";
    animation: "framer-motion" | "gsap";
    detailLevel: "strict" | "balanced" | "experimental";
  };
  currentStep: number;
  motionPersonality?: "calm" | "sharp" | "dramatic" | "playful";
};
```

---

## ━━━━━━━━━━━━━━━━━━━━
##  COMPILATION PAYLOAD STRUCTURE
## ━━━━━━━━━━━━━━━━━━━━

The compiler modules inside `lib/compiler/` take the Zustand store state and dynamically map the selectors to professional visual directions. The resulting technical prompt includes:

* **Role Declaration**: Elite creative director and full-stack frontend engineer.
* **Project Context**: Direct copywriting guidelines matching the brand tone (e.g. brutalist maps uppercase statements; luxury maps italic serifs).
* **Global Design Tokens**:
  * Real-world CSS variables mapping HSL color spaces (e.g. Cinematic Obsidian black, Editorial Jet black, Cyber Navy, Warm Minimal, Acid brutalist).
  * Border radii scaling factors (`rounded-none`, `rounded-xl`, `rounded-full`).
  * Spacing paddings (Airy, standard balanced, or tightly packed dashboards).
* **Asset Inventory & Depth Layers**: Explains z-index stacking layers (z-0 noise backgrounds, z-10 cards/metrics, z-20 sticky navs, z-30 spotlight hovers).
* **Spatial Layout Grid**: Responsive desktop/tablet/mobile column spans and safe-guard margins.
* **Hero & Bento Focus**: Outlines centered, split, or bottom anchored layouts, alongside material parameters (translucent glass, soft carbon, brutalist outline slabs), cursor spots, tilts, and grids.
* **Motion Choreography**: Easing curves (`cubic-bezier(0.16, 1, 0.3, 1)`), timed stagger intervals, will-change viewport accelerators, and `@media (prefers-reduced-motion)` access overlays.
* **Engineering Standards**: Enforces modular code, Next.js route boundaries, Tailwind variables, actual copywriting copy instead of dummy placeholders, and strict negative instructions (no boring layout structures, no random gradient slop).

---

## ━━━━━━━━━━━━━━━━━━━━
##  TECH STACK & STYLING
## ━━━━━━━━━━━━━━━━━━━━

- **Core**: Next.js App Router (React 19, TypeScript)
- **Styling**: Tailwind CSS v4 (using CSS-first `@theme` declarations, variables, and modern variables)
- **State Management**: Zustand
- **Animations**: Framer Motion (page slides, card rises, step glides)
- **Icons**: Lucide React
- **Design Tokens**: Standard Radix color scales, custom scrollbars, SVG analog micro-noises, and radial gradient matrix screens.

---

## ━━━━━━━━━━━━━━━━━━━━
##  GETTING STARTED
## ━━━━━━━━━━━━━━━━━━━━

### 1. Installation
Install project dependencies using your package manager:
```bash
npm install
```

### 2. Run the Development Server
Launch the active local server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your browser.

### 3. Production Compilation Verification
To execute standard linting checks and build an optimized deployment payload:
```bash
npm run build
```

---

## ━━━━━━━━━━━━━━━━━━━━
##  PROJECT FILE STRUCTURE
## ━━━━━━━━━━━━━━━━━━━━

```txt
app/
  page.tsx             # Landing entry
  create/
    page.tsx           # Stepper page
  result/
    page.tsx           # Results prompt preview
  globals.css          # Tailwind CSS v4 config & styling custom classes
  layout.tsx

components/
  landing/             # Landing page section cards
    LandingHero.tsx
    ProblemSection.tsx
    HowItWorks.tsx
    FeatureHighlights.tsx
    FinalCTA.tsx
  wizard/              # Interactive Form controls
    WizardShell.tsx
    ProgressHeader.tsx
    StepNavigation.tsx
    OptionCard.tsx
    ProjectBasicsStep.tsx
    GlobalDesignStep.tsx
    HeroStep.tsx
    BentoStep.tsx
    MotionStep.tsx
    ReviewStep.tsx
  blueprint/           # Final prompt display dashboards
    BlueprintPreview.tsx
    CopyBlueprintButton.tsx
    ResultSummary.tsx
  ui/                  # SaaS interactive primitives
    button.tsx
    input.tsx
    textarea.tsx

lib/
  compiler/            # Dynamic prompt compiling algorithms
    compileBlueprint.ts
    sections/
      compileProjectContext.ts
      compileGlobalDesign.ts
      compileHero.ts
      compileBento.ts
      compileMotion.ts
      compileTechnicalRequirements.ts
  utils.ts             # cn style merger class helper

store/
  useBlueprintStore.ts # Zustand global store

types/
  blueprint.ts         # TypeScript shape specifications
```

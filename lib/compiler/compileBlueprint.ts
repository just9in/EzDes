import { EzdesBlueprintState } from "../../types/blueprint";
import { compileProjectContext } from "./sections/compileProjectContext";
import { compileGlobalDesign } from "./sections/compileGlobalDesign";
import { compileHero } from "./sections/compileHero";
import { compileBento } from "./sections/compileBento";
import { compileMotion } from "./sections/compileMotion";
import { compileTechnicalRequirements } from "./sections/compileTechnicalRequirements";

export function compileBlueprint(state: EzdesBlueprintState): string {
  const projectMD = compileProjectContext(state.project);
  const designMD = compileGlobalDesign(state.globalDesign);
  const heroMD = compileHero(state.hero);
  const bentoMD = compileBento(state.bento);
  const motionMD = compileMotion(state.outputPreferences, state.motionPersonality);
  const techMD = compileTechnicalRequirements(state.outputPreferences);

  // Creative direction copywriting compiler logic to make the output feel extremely dense, detailed and tailored.
  const visualInterpretation = `
Create an immersive, extremely premium dark UI tailored for "${state.project.name || "the product"}". 
The design system must reflect a ${state.project.tone.toUpperCase()} aesthetic.
Utilize a ${state.globalDesign.colorMood.toUpperCase()} color system.
Implement a responsive 12-column grid layout system. The Hero layout must follow a ${state.hero.layout.toUpperCase()} composition, overlaid by a ${state.hero.background.toUpperCase()} active background.
Feature blocks are structured using a Bento ${state.bento.grid.toUpperCase()} geometry, designed as a ${state.bento.cardMaterial.toUpperCase()} material layer with ${state.bento.hover.toUpperCase()} hover dynamics.
Stagger elements smoothly on viewport entrances using a cascading staggered transition based on ${state.outputPreferences.animation.toUpperCase()}.
  `.trim();

  return `
# Master Blueprint Prompt

## Role
You are an elite frontend engineer and creative director. Build a production-grade landing page based on the following creative direction.

---

${projectMD}

---

${designMD}

---

## Asset Inventory & Depth
To construct a deeply layered visual container model, organize the canvas DOM layers according to the following layout order:
- **Background Asset Layer (z-index: 0)**:
  - Active background canvas layer (\`${state.hero.background}\`).
  - Analog noise overlay texture layer (\`noise-overlay\` helper) for texture.
  - Backdrop color fills with custom light radial glow spotlights.
- **Main Page Content Layer (z-index: 10)**:
  - Structural container blocks, titles, subheadings, and bento card matrices.
  - Static grid borders, dividers, and interface visual panels.
- **Navigation Overlay Layer (z-index: 20)**:
  - Sticky glass header navigation, dropdown triggers, and global actions.
- **Interactive Floating Layer (z-index: 30)**:
  - Hover tooltip badges, custom mouse spotlight overlays, floating interactive elements, or sticky notification chips.
- **System Overlay Layer (z-index: 40)**:
  - Dialog popups, command deck menus, and alert layers.

---

## Spatial Awareness
Every layout block must follow a strict, responsive visual grid architecture:
- **Grid Layout System**: 12-column CSS Grid container (\`grid grid-cols-12\`).
- **Desktop Behavior (widths >= 1024px)**:
  - Main elements align strictly along grid lines. Margins must scale fluidly.
  - Set content margins cleanly using spacing density: \`${state.globalDesign.density}\`.
- **Tablet Behavior (768px <= width < 1024px)**:
  - Spans shift automatically. Columns merge dynamically. Spacing compresses to avoid awkward vertical heights.
- **Mobile Behavior (width < 768px)**:
  - Columns collapse to a single block structure (\`grid-cols-1\`).
  - Margins shrink to standard safe-guards (\`px-4 md:px-8\`). Touch items shift to a minimum height of \`44px\`.

---

${heroMD}

---

${bentoMD}

---

${motionMD}

---

${techMD}

---

## Visual Creative Direction Interpretation
> **Creative Director's Summary & Style Alignment:**
> "${visualInterpretation}"
`.trim();
}

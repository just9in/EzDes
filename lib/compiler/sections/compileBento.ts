import { BentoSectionConfig } from "../../../types/blueprint";

export function compileBento(bento: BentoSectionConfig): string {
  const grids: Record<BentoSectionConfig["grid"], string> = {
    "asymmetric-hero-feature": `
- **Grid Composition**: 12-column asymmetric grid layout.
  - Card 1 (Main Anchor): Spans 8 columns on desktop, 12 columns on mobile. Hosts major interactive feature showcase or live interface demo.
  - Card 2 (Supporting Stack): Spans 4 columns on desktop, 12 columns on mobile. Contains key metrics or high-value data.
  - Card 3 (Action Block): Spans 6 columns on desktop, 12 columns on mobile. Quick interactive toggle panel.
  - Card 4 (Aesthetic Block): Spans 6 columns on desktop, 12 columns on mobile. Graphic abstract loop.
    `.trim(),
    "perfect-matrix": `
- **Grid Composition**: Uniform 3-column grid system (\`grid-cols-1 md:grid-cols-3\`).
- **Visual Hierarchy**: Every cell has identical dimensions and layout rules. Emphasizes clean, structured information blocks, clear metrics, and uniform card sizes. Perfect for systematic SaaS features or integrations.
    `.trim(),
    "alternating-flow": `
- **Grid Composition**: Alternating zig-zag flex structure rather than standard grids.
- **Visual Hierarchy**: Features loop sequentially. First row lists text on left and illustrative interface on right. Second row reverses alignment (interface left, text right). Retains high storytelling flow.
    `.trim(),
  };

  const materials: Record<BentoSectionConfig["cardMaterial"], string> = {
    glass: `
- **Material Styling**: Translucent Glassmorphic containers.
  - Background: \`rgba(10, 10, 11, 0.45)\`
  - Border: \`1px solid rgba(255, 255, 255, 0.05)\`
  - Filter: \`backdrop-filter: blur(16px)\`
  - Hover: Background shifts to \`rgba(18, 18, 20, 0.65)\` and border to \`rgba(139, 92, 246, 0.2)\`.
    `.trim(),
    "soft-cinematic": `
- **Material Styling**: Deep Cinematic Carbon surfaces.
  - Background: Jet Black graphite (\`#0a0a0b\`) with soft, subtle radial dark-to-light gradient layers.
  - Border: High-end dark border (\`1px solid #1c1c1f\`).
  - Shadows: Multi-layered diffuse black shadows (\`box-shadow: 0 4px 30px rgba(0,0,0,0.8)\`) that lift on interactive highlights.
    `.trim(),
    flat: `
- **Material Styling**: Flat Stark Brutalist slabs.
  - Background: Pitch black canvas (\`#000000\`).
  - Border: Solid, heavy outlines (\`2px solid #ffffff\` or \`2px solid var(--accent)\`).
  - Shadows: Hard solid offset shadow blockers (\`box-shadow: 4px 4px 0px 0px #ffffff\` or \`var(--accent)\`).
    `.trim(),
  };

  const hovers: Record<BentoSectionConfig["hover"], string> = {
    "radial-spotlight": `
- **Hover Physics**: Track the cursor coordinate vector inside the card. Generate an overlay radial spotlight background (\`radial-gradient(circle at X Y, rgba(139, 92, 246, 0.08) 0%, transparent 50%)\`). Make the light dynamically trace mouse movement behind borders and cards.
    `.trim(),
    "magnetic-lift": `
- **Hover Physics**: Capture mouse coordinates inside the container. Transform card rotation slightly along the X and Y axes (max 4deg tilt) towards the cursor direction to simulate 3D weight. Elevate scale slightly (\`scale-101\`) and deepen diffuse shadows.
    `.trim(),
    "image-reveal": `
- **Hover Physics**: Overlay an abstract vector graphic or dark blueprint illustration inside the card container under low-opacity settings. On hover, smoothly scale the asset up (\`scale-105\`), transition its filter values from blur to high-focus, and increase opacity.
    `.trim(),
  };

  const entrances: Record<BentoSectionConfig["entrance"], string> = {
    "scroll-glide": `
- **Entrance Animation**: Link sections to a Scroll Trigger hook. As cards cross the viewport baseline, slide them upwards from an offset (\`y: 40\`) with a long, damped spring ease curve (\`duration: 0.8\`).
    `.trim(),
    "cascading-pop": `
- **Entrance Animation**: Load items sequentially using a stagger index multiplier delay (e.g. \`index * 120ms\`). Each cell scales up slightly (\`scale-95\` to \`scale-100\`) while fading in, creating a cascading visual pop across the grid.
    `.trim(),
  };

  return `
## Bento Grid & Feature Section Architecture

Features and dashboard metrics must utilize a high-end bento grid configuration:

### Grid Composition & Layout Grid Geometry
- **Composition Signature**: ${bento.grid.toUpperCase()}
${grids[bento.grid]}

### Card Material & Visual Styling
- **Material Presets**: ${bento.cardMaterial.toUpperCase()}
${materials[bento.cardMaterial]}

### Interactive Hover Physics & Micro-Effects
- **Hover Action**: ${bento.hover.toUpperCase()}
${hovers[bento.hover]}

### Entrance Choreography & Viewport Triggers
- **Entrance Style**: ${bento.entrance.toUpperCase()}
${entrances[bento.entrance]}
`.trim();
}

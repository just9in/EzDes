import { HeroSectionConfig } from "../../../types/blueprint";

export function compileHero(hero: HeroSectionConfig): string {
  const layouts: Record<HeroSectionConfig["layout"], string> = {
    "center-monolith": `
- **Composition**: Centered single-column layout spanning columns 2-11 on desktop.
- **Visual Hierarchy**:
  1. Subtle upper chip tag (e.g. "[ INTRODUCING THE PLATFORM ]").
  2. Massive centralized heading.
  3. Muted dual-column max-w-2xl subtitle text.
  4. Centered horizontal action button deck (Primary + Secondary outlines).
  5. Immersive visual showcase mockup framed inside a custom glass-card, sitting immediately below, cropped by page-fold margins.
    `.trim(),
    "split-50-50": `
- **Composition**: 12-column grid split into two halves on desktop (6 columns left, 6 columns right).
- **Visual Hierarchy**:
  - **Left Hand Side**: Text and interface block. Headlines align left, paragraph features block, primary button deck sits below with generous vertical margins.
  - **Right Hand Side**: Interactive media deck or high-definition product element. Floating showcase cards or an active looping video screen.
    `.trim(),
    "bottom-anchor": `
- **Composition**: Full-screen viewport container with the layout bottom-heavy.
- **Visual Hierarchy**:
  - The upper portion of the viewport is dedicated completely to abstract ambient backgrounds or structural visual grids.
  - The display headline, copy, and buttons lock in a fixed layout at the bottom edge, pulling user attention downwards into a sticky navigation deck.
    `.trim(),
  };

  const backgrounds: Record<HeroSectionConfig["background"], string> = {
    "solid-noise": `
- **Implementation**: Set background to a solid absolute dark tone (\`var(--background)\`). Overlay a fine-grained, high-opacity SVG noise texture layer (\`noise-overlay\`) stretched across the entire viewport. Give it a subtle, static texture that makes the digital interface look organic.
    `.trim(),
    video: `
- **Implementation**: Embed a full-width background video layer with low contrast and muted ambient color profiles. Apply a dark overlay gradient mask (\`rgba(3,3,3,0.7)\`) over the top, ensuring absolute typography legibility while the background loops silently in the background.
    `.trim(),
    "webgl-3d": `
- **Implementation**: Mount an interactive HTML Canvas element in the background layer. Generate an abstract 3D particle array or geometry stream that shifts slightly in response to the user's mouse movements and scroll offsets. Keep contrast low to protect layout copy.
    `.trim(),
    "gradient-mesh": `
- **Implementation**: Create 3-4 colored blur gradients (\`var(--accent)\`, cobalt, deep magenta) overlaying a dark canvas. Animate these blur spots using keyframe translations (e.g., circular paths, scale pulsing) to create a morphing, high-end visual gradient mesh background.
    `.trim(),
  };

  const headlines: Record<HeroSectionConfig["headlineStyle"], string> = {
    massive: `
- **Aesthetic**: Bold, geometric, with high weight (\`font-black\`, \`tracking-tighter\`). Keep letters locked close together. Dominate the upper viewport, spanning 8-10 columns on desktop.
    `.trim(),
    editorial: `
- **Aesthetic**: Fine high-contrast contrast. Mix structured bold sans-serif display titles with lightweight, elegant italic serif details (e.g., "The *creative engine* for elite builders").
    `.trim(),
    technical: `
- **Aesthetic**: Monospace system lettering. Wrap display titles inside code tags, prefix lines with code variables, and include subtle tech markers like brackets or console prefixes (\`> ezdes init --elite\`).
    `.trim(),
  };

  const reveals: Record<HeroSectionConfig["motion"], string> = {
    "word-stagger": `
- **Load Animation**: Segment the main display title into individual word containers. Apply an overflow-hidden mask around each word. On mount, stagger-animate each word upwards from the mask container (\`translateY(100%)\` to \`translateY(0)\`) with a clean spring easing curve.
    `.trim(),
    "blur-reveal": `
- **Load Animation**: On initial render, apply a high CSS blur (\`filter: blur(25px)\`) and zero opacity to layout headers, cards, and interactives. Animate them simultaneously towards full opacity and \`filter: blur(0px)\` over 800ms to produce a smooth atmospheric reveal.
    `.trim(),
    parallax: `
- **Interactive Motion**: Separate content elements into three coordinate depth layers (Background Assets: speed 0.15, Content Block: speed 0.05, Foreground Buttons/Decorations: speed -0.05). Translate these layers horizontally and vertically based on mouse cursor vectors.
    `.trim(),
    "minimal-fade": `
- **Load Animation**: Implement a direct fade-in reveal with a short vertical translation offset (\`translateY(15px)\` to \`translateY(0)\`) and linear opacity fade. Retain focus on content loading speeds rather than visual spectacle.
    `.trim(),
  };

  return `
## Hero Section Visual Direction

The landing page entry-fold must align precisely with the following visual blueprint:

### Hero Layout Composition
- **Layout Signature**: ${hero.layout.toUpperCase()}
${layouts[hero.layout]}

### Visual Backdrop & Depth Layers
- **Background Layer Style**: ${hero.background.toUpperCase()}
${backgrounds[hero.background]}

### Display Headline Architecture
- **Headline Styling**: ${hero.headlineStyle.toUpperCase()}
${headlines[hero.headlineStyle]}

### Entry Animation Sequence (Initial Viewport Reveal)
- **Reveal signature**: ${hero.motion.toUpperCase()}
${reveals[hero.motion]}
`.trim();
}

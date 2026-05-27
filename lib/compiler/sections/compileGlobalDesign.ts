import { GlobalDesign } from "../../../types/blueprint";

export function compileGlobalDesign(design: GlobalDesign): string {
  const colorMoodHSL: Record<GlobalDesign["colorMood"], string> = {
    cinematic: `
/* Theme: Cinematic Dark Glow */
--background: 240 10% 2%;    /* Intense Dark */
--foreground: 0 0% 96%;      /* Crisp Off-white */
--card: 240 6% 4%;           /* Obsidian Surface */
--card-border: 240 5% 12%;   /* Subtle Grey Border */
--accent: 263.4 70% 50.4%;   /* Electric Violet */
--accent-hover: 263.4 90% 65%;
--accent-glow: rgba(139, 92, 246, 0.05);
--glow-overlay: radial-gradient(circle at top, rgba(139,92,246,0.12), transparent 60%);
    `.trim(),
    editorial: `
/* Theme: High-Contrast Editorial */
--background: 0 0% 3%;       /* Jet Black */
--foreground: 0 0% 98%;      /* High-brightness Off-White */
--card: 0 0% 6%;             /* Fine Graphite Card */
--card-border: 0 0% 16%;     /* Medium-grey Border */
--accent: 0 0% 90%;          /* Stark Silver */
--accent-hover: 0 0% 100%;
--accent-glow: rgba(255, 255, 255, 0.03);
--glow-overlay: none;
    `.trim(),
    vibrant: `
/* Theme: Vibrant Cyber-Interactive */
--background: 224 71% 4%;    /* Cyber navy */
--foreground: 210 40% 98%;   /* Bright slate */
--card: 224 71% 7%;          /* Midnight Slate card */
--card-border: 217 32% 17%;  /* Cobalt Border */
--accent: 217.2 91.2% 59.8%; /* Neon Cobalt Blue */
--accent-hover: 199 89% 48%; /* Neon Sky Blue */
--accent-glow: rgba(59, 130, 246, 0.15);
--glow-overlay: radial-gradient(circle at top left, rgba(59,130,246,0.1), transparent 50%);
    `.trim(),
    minimal: `
/* Theme: Quiet Luxury Minimal */
--background: 0 0% 5%;       /* Warm Near-black */
--foreground: 0 0% 90%;      /* Soft White */
--card: 0 0% 8%;             /* Muted Slate Card */
--card-border: 0 0% 12%;     /* Low-contrast Border */
--accent: 0 0% 60%;          /* Muted Steel Accent */
--accent-hover: 0 0% 80%;
--accent-glow: none;
--glow-overlay: none;
    `.trim(),
    "neo-brutalist": `
/* Theme: Raw Neo-Brutalist */
--background: 60 30% 1%;     /* Absolute Ink Black */
--foreground: 60 10% 95%;    /* Raw Cream White */
--card: 0 0% 0%;             /* Flat Jet Black */
--card-border: 0 0% 100%;    /* Thick 2px White Border */
--accent: 142.1 76.2% 73.5%; /* Acid Lime Green */
--accent-hover: 84 95% 60%;  /* Toxic Yellow-Green */
--accent-glow: none;
--glow-overlay: none;
    `.trim(),
  };

  const typographyDirectives: Record<GlobalDesign["typography"], string> = {
    "geometric-sans": `
- Font Families: Use clean geometric sans-serif families such as **Geist Sans**, **Inter**, or **SF Pro**.
- Typography Scale: Clean and highly readable.
  - Display Title: 4rem - 5rem, bold, tight letter-spacing (\`tracking-tighter\`).
  - H1: \`text-4xl\` / \`font-bold\`.
  - Body: \`text-base\` / \`leading-relaxed\` / \`text-zinc-400\`.
- Directives: Focus on geometric proportions, rigid structures, and perfect alignment.
    `.trim(),
    "serif-luxury": `
- Font Families: Pair an elegant display Serif such as **Playfair Display**, **Cormorant Garamond**, or **Ovo** with clean **Geist Sans** body text.
- Typography Scale: Heavy contrast.
  - Display Title: 4.5rem - 6rem, light/medium weight, elegant italic highlights, wide letter-spacing (\`tracking-wide\`).
  - H1: \`text-3xl\` / \`font-medium\`.
  - Body: \`text-sm\` / \`leading-loose\` / \`text-zinc-350\`.
- Directives: Emphasize luxury editorial contrast. Let large serif titles float elegantly inside airy grid blocks.
    `.trim(),
    "monospace-dev": `
- Font Families: Use technical monospace fonts like **Fira Code**, **JetBrains Mono**, or **Geist Mono** for all elements.
- Typography Scale: Compact and clean.
  - Display Title: 3rem - 4rem, medium weight, structured layout.
  - H1: \`text-2xl\` / \`font-semibold\`.
  - Body: \`text-xs\` or \`text-sm\` / \`font-mono\`.
- Directives: Display labels in square brackets \`[SYSTEM ACTIVE]\`, prefix items with numbers or indicators (\`01 // feature\`), and treat the page like a premium dev dashboard.
    `.trim(),
  };

  const radiusDirectives: Record<GlobalDesign["radius"], string> = {
    sharp: `
- Border Radius Variables: \`0px\` for all components.
- Directives: Absolute flat edges. Inputs, buttons, cards, and modal windows must have a sharp 90-degree corner structure (\`rounded-none\`). Emphasizes high-architectural or raw brutalist layouts.
    `.trim(),
    soft: `
- Border Radius Variables: Cards (\`12px\` / \`rounded-xl\`), buttons (\`8px\` / \`rounded-lg\`), inputs (\`8px\` / \`rounded-lg\`).
- Directives: Natural organic rounded corners. Soft borders that feel modern, balanced, premium, and friendly to the eye.
    `.trim(),
    pill: `
- Border Radius Variables: Buttons and pills (\`9999px\` / \`rounded-full\`), cards (\`16px\` / \`rounded-2xl\`).
- Directives: Fluid organic visual style. High roundness on interactives. Great for high-responsiveness kinetic apps.
    `.trim(),
  };

  const densityDirectives: Record<GlobalDesign["density"], string> = {
    spacious: `
- Padding Density: High Breathing Room
- Grid Spacers: Gaps (\`gap-12\` to \`gap-16\`), section padding (\`py-24\` to \`py-36\`), card internal padding (\`p-8\` to \`p-10\`).
- Directives: Provide extreme visual relief. Allow grid items to drift inside generous margins. Ideal for luxury portfolio pages and minimal layouts.
    `.trim(),
    balanced: `
- Padding Density: Standard Industrial
- Grid Spacers: Gaps (\`gap-6\` to \`gap-8\`), section padding (\`py-16\` to \`py-24\`), card internal padding (\`p-6\`).
- Directives: Standard balanced layout proportions combining high visual organization with comfortable margins.
    `.trim(),
    compact: `
- Padding Density: Technical Command Deck
- Grid Spacers: Gaps (\`gap-3\` to \`gap-4\`), section padding (\`py-8\` to \`py-12\`), card internal padding (\`p-4\` to \`p-5\`).
- Directives: High data density. Pack features tightly. Perfect for technical dashboards, data matrices, and builder tools.
    `.trim(),
  };

  return `
## Global Design System

We establish a comprehensive design token layout to maintain absolute consistency.

### HSL Design Tokens (CSS Custom Variables)
Initialize this color palette in your root css:
\`\`\`css
:root {
  ${colorMoodHSL[design.colorMood]}
  --radius-factor: ${design.radius === "sharp" ? "0px" : design.radius === "soft" ? "12px" : "24px"};
}
\`\`\`

### Typography Engine
${typographyDirectives[design.typography]}

### Container & Layout Tokens
- **Canvas Base Theme**: ${design.theme.toUpperCase()} MODE
- **Border Radius Structure**: ${design.radius.toUpperCase()}
  ${radiusDirectives[design.radius]}

- **Layout Grid Density**: ${design.density.toUpperCase()}
  ${densityDirectives[design.density]}

### Fluid Typography Alignment
Ensure display typography scales fluidly using CSS \`clamp()\` computations:
\`\`\`css
font-size: clamp(2.25rem, 6vw + 1rem, 5.5rem);
line-height: 0.95;
letter-spacing: -0.04em;
\`\`\`

### Depth Architecture & Layering Z-Index Scale
- **z-index 0**: Solid background with fine noise overlay texture.
- **z-index 10**: Interactive card grids, content layout sections.
- **z-index 20**: Top-level header, floating navigation, sticky menus.
- **z-index 30**: Ambient radial glow overlays, dynamic spotlights.
- **z-index 40**: Command panels, dialog modals, interactive popovers.
`.trim();
}

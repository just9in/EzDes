import { OutputPreferences } from "../../../types/blueprint";

export function compileTechnicalRequirements(pref: OutputPreferences): string {
  const detailDirectives: Record<OutputPreferences["detailLevel"], string> = {
    strict: `
- **Detail Alignment**: Strict & Production-Ready.
- **Rules**: Every file must contain complete, copyable React code. Do not use comments like "// Rest of components go here". Define clear type definitions, hook interfaces, absolute imports, and detail all responsive layout styles.
    `.trim(),
    balanced: `
- **Detail Alignment**: Balanced Creative Flow.
- **Rules**: Provide clear component structures, layout outlines, and key logic lines. Focus heavily on layout systems and allow the assistant to expand or tweak secondary page segments naturally.
    `.trim(),
    experimental: `
- **Detail Alignment**: Experimental Conceptual.
- **Rules**: push boundaries in aesthetics, spatial mechanics, and motion choreography. Use radical flex orientations, unique particle layouts, and complex interactive timeline structures.
    `.trim(),
  };

  return `
## Technical Requirements & Standards

You must build this application using high-end production-grade engineering principles:

### Core Technology Stack
- **Framework Platform**: Next.js App Router (React 19, client/server splits)
- **Language**: TypeScript (Type-safe interfaces, zero 'any' definitions)
- **Styling Architecture**: Tailwind CSS (CSS variables, fluid grids)
- **UI Components**: shadcn/ui (Radix primitives styled with Tailwind, cleanly structured)
- **State Management**: Zustand (for modular client-side state)
- **Detail Strictness Level**: ${pref.detailLevel.toUpperCase()}
  ${detailDirectives[pref.detailLevel]}

### Core Code Conventions
1. **Semantic HTML5 Elements**: Use \`<header>\`, \`<main>\`, \`<section>\`, \`<aside>\`, and \`<footer>\` blocks. Never stack general \`<div>\` structures when semantic markup applies.
2. **Component Modularity**: Keep code modular. Separate large grid cells, showcases, and navigation bars into clean sub-components.
3. **Responsive Mobile Compatibility**: Every section must utilize responsive utilities (\`grid-cols-1 md:grid-cols-3\`, padding shifts). Mobile viewport layouts must be equally stunning, with accessible menus and layouts.

### Copywriting & Content Fidelity Rules
- **NO LOREM IPSUM**: Do not write placeholder text. Use the provided Project Context to write real, punchy, persuasive copy, testimonials, headlines, and call-to-actions.
- Make the interface feel like a premium, living application ready for commercial launch.

## Negative Instructions (What NOT to do)

- **DO NOT** create a generic template. Avoid generic grid sections that look like standard templates.
- **DO NOT** use random gradients without design purpose. Gradients must feel intentional, atmospheric, and act as soft background layers rather than loud foreground distractions.
- **DO NOT** overload the page with dense paragraph walls. Keep layout copy short, high-status, and authoritative.
- **DO NOT** use boring UI forms or placeholders. Keep interactive segments highly responsive and clean.
- **DO NOT** use dummy placeholder images. Use elegant CSS illustrations, clean code boxes, or dark glass cards with structural mockups in place of image placeholders.
`.trim();
}

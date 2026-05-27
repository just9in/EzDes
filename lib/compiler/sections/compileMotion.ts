import { OutputPreferences, EzdesBlueprintState } from "../../../types/blueprint";

export function compileMotion(
  pref: OutputPreferences,
  personality: EzdesBlueprintState["motionPersonality"] = "calm"
): string {
  const libInstructions: Record<OutputPreferences["animation"], string> = {
    "framer-motion": `
- **Framework Integration**: Use standard declarative \`framer-motion\` wrappers.
- **Pattern Style**:
  - Encapsulate interactive cards inside \`<motion.div>\` with layout transitions enabled (\`layout\`).
  - Use \`AnimatePresence\` for all conditional overlays, menus, or step flows to support smooth unmounting animations.
  - Standardize spring configurations: \`transition={{ type: "spring", stiffness: 100, damping: 20 }}\`
    `.trim(),
    gsap: `
- **Framework Integration**: Use standard imperative \`gsap\` timeline controllers coupled with \`ScrollTrigger\`.
- **Pattern Style**:
  - Register the \`ScrollTrigger\` plugin inside client-side components using a \`useLayoutEffect\` or \`useEffect\` hook.
  - Target elements with stable class selectors (e.g. \`.reveal-bento\`) and manage offsets with precise timeline additions.
  - Implement cleanup handlers: \`return () => { gsap.killTweensOf(targets); };\`
    `.trim(),
  };

  const personalityDirectives: Record<NonNullable<EzdesBlueprintState["motionPersonality"]>, string> = {
    calm: `
- **Motion Personality**: Calm and Premium
- **Easing Profile**: Ultra-smooth slow easing.
- **Timing Directives**: Durations should span \`0.8s - 1.2s\`. Stagger values must sit between \`60ms - 80ms\`.
- **Visual Feel**: Linear, soft fades combined with subtle vertical offsets. Absolutely no high-velocity rebounds or spring bounce effects. Designed to feel expensive and quiet.
    `.trim(),
    sharp: `
- **Motion Personality**: Sharp and Technical
- **Easing Profile**: Snappy linear-out ease structures.
- **Timing Directives**: Keep durations strictly short: \`0.2s - 0.35s\`. Stagger offsets must not exceed \`30ms\`.
- **Visual Feel**: Instant reactivities, quick micro-slides, sharp line draws, and rapid border glows. Fits high-productivity terminal layouts and dev dashboard designs.
    `.trim(),
    dramatic: `
- **Motion Personality**: Dramatic and Cinematic
- **Easing Profile**: Deep progressive eases (extreme slow in, fast out).
- **Timing Directives**: Long scales (\`1.4s - 1.8s\`). Generous stagger intervals (\`150ms\`).
- **Visual Feel**: Generous scale zooms (\`scale-110\` to \`scale-100\`), heavy backdrop blur changes, massive clip-path transitions, and intense lighting spotlights. Designed to dazzle.
    `.trim(),
    playful: `
- **Motion Personality**: Playful and Kinetic
- **Easing Profile**: Bouncy physics-based elastic spring.
- **Timing Directives**: Mid-range timings: \`0.5s - 0.8s\`, custom spring stiffness \`120\`, damping \`12\`.
- **Visual Feel**: Playful squish factors, elastic text pulls, high hover scales (\`scale-105\`), and lively bouncy grid loading cascades.
    `.trim(),
  };

  return `
## Motion Choreography & Transitions

Animations are critical to making the user interface feel interactive and premium. Follow these motion rules strictly:

### Default Easing Curve Preset
- **Creative Standard Bezier**: \`cubic-bezier(0.16, 1, 0.3, 1)\` (ultra-premium ease-out)
- All structural animations, transitions, and hover tilts must align with this curve to maintain a unified motion language.

### Core Animation Library Implementation
- **Target Animation System**: ${pref.animation.toUpperCase()}
${libInstructions[pref.animation]}

### Visual Motion Personality Profile
${personalityDirectives[personality]}

### Scrolling Scroll-Trigger Performance Directives
- **Viewport Anchor Baseline**: Initialize viewport triggers at \`"top 85%"\` or \`"top 90%"\`.
- **Element Caching**: Utilize CSS \`will-change\` variables on transform, filter, and opacity elements during animations. Avoid placing transitions on complex layouts that trigger browser reflows.

### Reduced-Motion Accessibility Protocol (A11y)
Always wrap motion systems with media-queries that detect user motion preferences to ensure accessibility and safety:
\`\`\`css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-delay: 0s !important;
    animation-duration: 0s !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0s !important;
    scroll-behavior: auto !important;
    transform: none !important;
    filter: none !important;
  }
}
\`\`\`
`.trim();
}

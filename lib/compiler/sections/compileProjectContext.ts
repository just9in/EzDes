import { ProjectContext } from "../../../types/blueprint";

export function compileProjectContext(project: ProjectContext): string {
  const toneDirectives: Record<ProjectContext["tone"], string> = {
    premium: `
- Tone: Premium SaaS / Corporate Elite
- Directives: Use high-trust, precise language. Avoid hyperbolic fluff. Keep headings short and punchy. Make copy feel professional, secure, and technologically advanced. Use a lot of geometric alignments.
    `.trim(),
    luxury: `
- Tone: High-End Editorial Luxury
- Directives: Use elegant, spacious layouts and sophisticated, restrained copy. Mix uppercase titles with lightweight italics. Focus heavily on storytelling, brand weight, and slow-paced value appreciation.
    `.trim(),
    technical: `
- Tone: Dev-Centric / Technical Builder
- Directives: Focus on raw features, developer utilities, specifications, and architecture. Use monospace subheads, key-value tables, and clean terminal block aesthetics. Keep documentation style clear and descriptive.
    `.trim(),
    brutalist: `
- Tone: Neo-Brutalist / Avant-Garde
- Directives: Use direct, loud, and uncompromising phrasing. Use uppercase headlines, thick dark accent dividers, raw tags, and high-impact slogans. Strip away corporate vocabulary in favor of high-energy truths.
    `.trim(),
    playful: `
- Tone: Playful / Dynamic Creative
- Directives: Use friendly, warm, and highly engaging copy. Write active verbs, enthusiastic benefits, and organic micro-copy. Encourage users with bouncy button hooks and friendly illustrations.
    `.trim(),
  };

  return `
## Project Context & Brand Platform

- **Project Name**: ${project.name || "Untitled Creative Build"}
- **Industry Vertical**: ${project.industry || "General Technology"}
- **Target Audience Demographics**: ${project.audience || "General Public"}
- **Product Value Proposition**: ${project.offer || "No value statement provided."}
- **Primary CTA Trigger**: "${project.primaryCTA || "Get Started"}"
- **Brand Tone Architecture**: ${project.tone.toUpperCase()}

### Copywriting & Creative Alignment Guide
${toneDirectives[project.tone]}
`.trim();
}

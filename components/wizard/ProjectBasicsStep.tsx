"use client";

import { useBlueprintStore } from "../../store/useBlueprintStore";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { OptionCard } from "./OptionCard";
import { TONE_OPTIONS } from "../../data/wizard-options";
import { SwatchBook, Palette, ShieldAlert, Award, Sparkles } from "lucide-react";

export function ProjectBasicsStep() {
  const project = useBlueprintStore((state) => state.project);
  const setProjectField = useBlueprintStore((state) => state.setProjectField);

  const getToneIcon = (tone: string) => {
    switch (tone) {
      case "premium":
        return <Award className="w-5 h-5" />;
      case "luxury":
        return <Sparkles className="w-5 h-5" />;
      case "technical":
        return <SwatchBook className="w-5 h-5" />;
      case "brutalist":
        return <ShieldAlert className="w-5 h-5" />;
      default:
        return <Palette className="w-5 h-5" />;
    }
  };

  return (
    <div className="w-full flex flex-col gap-8 max-w-4xl mx-auto text-left">
      
      {/* Step intro heading */}
      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Step 1: Project Basics
        </h3>
        <p className="text-zinc-450 text-xs sm:text-sm">
          Define the baseline value proposition, target audience, and primary action. These dictate the structural copy instructions inside the final Master Blueprint.
        </p>
      </div>

      {/* Form segment grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-950/30 p-6 rounded-xl border border-zinc-900/60 relative">
        <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
        <div className="space-y-5 relative z-10">
          <Input
            label="Project / Product Name"
            placeholder="e.g. Acme SaaS"
            description="The trademark name of the creative build."
            value={project.name}
            onChange={(e) => setProjectField("name", e.target.value)}
          />

          <Input
            label="Industry Vertical"
            placeholder="e.g. AI Marketing, Fintech Dashboard"
            description="The commercial sector or market niche."
            value={project.industry}
            onChange={(e) => setProjectField("industry", e.target.value)}
          />

          <Input
            label="Target Audience"
            placeholder="e.g. Startup founders, developers"
            description="The primary cohort consuming the interface."
            value={project.audience}
            onChange={(e) => setProjectField("audience", e.target.value)}
          />
        </div>

        <div className="space-y-5 relative z-10">
          <Textarea
            label="Value Proposition / Core Offer"
            placeholder="e.g. An AI-powered email copywriter that automates outreach campaigns in seconds."
            description="What problem does it solve? What is the core mechanism?"
            rows={4}
            value={project.offer}
            onChange={(e) => setProjectField("offer", e.target.value)}
          />

          <Input
            label="Primary CTA Trigger"
            placeholder="e.g. Claim Free Access, Connect Wallet"
            description="The primary action trigger text."
            value={project.primaryCTA}
            onChange={(e) => setProjectField("primaryCTA", e.target.value)}
          />
        </div>
      </div>

      {/* Tone Selection segment */}
      <div className="space-y-4">
        <div className="space-y-1">
          <label className="text-[13px] font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Brand Tone Personality
          </label>
          <p className="text-[11px] text-zinc-500">
            Dictates copywriting guidelines, letter-spacings, visual weights, and layout geometry.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {TONE_OPTIONS.map((opt) => (
            <OptionCard
              key={opt.id}
              title={opt.title}
              description={opt.description}
              isSelected={project.tone === opt.id}
              onClick={() => setProjectField("tone", opt.id)}
              icon={getToneIcon(opt.id)}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

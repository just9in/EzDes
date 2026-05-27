import Link from "next/link";
import { LandingHero } from "../components/landing/LandingHero";
import { ProblemSection } from "../components/landing/ProblemSection";
import { HowItWorks } from "../components/landing/HowItWorks";
import { FeatureHighlights } from "../components/landing/FeatureHighlights";
import { FinalCTA } from "../components/landing/FinalCTA";
import { Sparkles, Terminal } from "lucide-react";

export const metadata = {
  title: "Ezdes — Elite AI-Ready Frontend Prompt Compiler",
  description: "Turn vague design ideas into dense, technical Master Blueprint Prompts for Cursor, Claude, v0, and Lovable.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 flex flex-col font-sans select-none antialiased relative">
      
      {/* Sticky Header Navigation bar */}
      <header className="sticky top-0 z-50 w-full border-b border-white/[0.04] bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-16 px-4 md:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-accent/15 border border-accent/20 flex items-center justify-center text-accent transition-transform duration-300 group-hover:scale-105">
              <Terminal className="w-4 h-4" />
            </div>
            <span className="font-bold tracking-tight text-white text-lg">
              Ezdes
            </span>
          </Link>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-zinc-550 hidden sm:inline-block">V1.0 MVP Launch</span>
            <Link
              href="/create"
              className="inline-flex h-9 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 px-4 font-medium text-accent hover:bg-accent hover:text-white transition-all duration-300 gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Build Prompt
            </Link>
          </div>
        </div>
      </header>

      {/* Main landing segments */}
      <main className="flex-1 w-full flex flex-col">
        <LandingHero />
        <ProblemSection />
        <HowItWorks />
        <FeatureHighlights />
        <FinalCTA />
      </main>

      {/* Minimal clean footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-8 px-4 md:px-8 text-center text-xs text-zinc-550 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-zinc-400">Ezdes</span>
            <span>&copy; {new Date().getFullYear()}. All Rights Reserved.</span>
          </div>
          <div className="flex gap-4">
            <Link href="/create" className="hover:text-zinc-300 transition-colors">Creative Wizard</Link>
            <span className="text-zinc-800">|</span>
            <span className="text-zinc-600">SaaS Blueprint Compiler</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

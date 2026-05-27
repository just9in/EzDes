"use client";

import Link from "next/link";
import { useBlueprintStore } from "../../store/useBlueprintStore";
import { compileBlueprint } from "../../lib/compiler/compileBlueprint";
import { ResultSummary } from "../../components/blueprint/ResultSummary";
import { BlueprintPreview } from "../../components/blueprint/BlueprintPreview";
import { Button } from "../../components/ui/button";
import { Terminal, Sparkles, FolderClosed } from "lucide-react";

export default function ResultPage() {
  const store = useBlueprintStore();

  // Polished empty state safeguard if accessed directly without project name
  const isStateEmpty = !store.project.name.trim();

  // Compile real-time choices
  const compiledPrompt = compileBlueprint(store);

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 flex flex-col font-sans select-none antialiased relative">
      
      {/* Top Header Navigation bar */}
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
            <Link
              href="/"
              className="text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-10 flex flex-col">
        {isStateEmpty ? (
          
          /* Polished Empty State Block */
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-md mx-auto py-24 gap-6 select-none relative">
            <div className="grid-pattern opacity-10 pointer-events-none" />
            <div className="w-16 h-16 rounded-2xl border border-zinc-800 bg-zinc-900/30 flex items-center justify-center text-zinc-650">
              <FolderClosed className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white tracking-tight">No Creative Choices Found</h3>
              <p className="text-xs text-zinc-500 leading-relaxed font-sans">
                You have not populated the Creative Director wizard yet. Click below to design your aesthetic system and compile a Master Blueprint.
              </p>
            </div>
            <Link href="/create">
              <Button variant="primary" className="gap-2">
                <Sparkles className="w-4 h-4" />
                Build Blueprint
              </Button>
            </Link>
          </div>

        ) : (

          /* Full split view work area */
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left summary details */}
            <div className="lg:col-span-4 sticky top-32">
              <ResultSummary />
            </div>

            {/* Right scrolling code canvas */}
            <div className="lg:col-span-8 h-full">
              <BlueprintPreview text={compiledPrompt} />
            </div>

          </div>

        )}
      </main>

    </div>
  );
}

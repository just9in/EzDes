"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { Sparkles, ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-28 px-4 md:px-8 relative bg-zinc-950 border-t border-zinc-900 text-center overflow-hidden">
      {/* Visual background details */}
      <div className="grid-pattern opacity-40" />
      <div className="glow-circle top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="noise-overlay" />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center gap-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-accent/25 bg-accent/5 text-accent text-[10px] font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          Ready to elevate?
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
          Supercharge your AI frontend output.
        </h2>
        
        <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Stop writing basic prompt instructions. Experience the power of structured visual creative direction compilers and get pixel-perfect React code.
        </p>

        <div className="mt-4">
          <Link href="/create">
            <Button size="lg" className="gap-2 group">
              Build your first Blueprint
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

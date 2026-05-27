import Link from "next/link";
import { WizardShell } from "../../components/wizard/WizardShell";
import { Terminal } from "lucide-react";

export const metadata = {
  title: "Creative Director Wizard — Ezdes",
  description: "Configure your SaaS layout grid, borders, color palettes, and motion spring curves.",
};

export default function CreatePage() {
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
              Cancel Wizard
            </Link>
          </div>
        </div>
      </header>

      {/* Wizard Shell container */}
      <WizardShell />

    </div>
  );
}

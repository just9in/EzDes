"use client";

import * as React from "react";
import { Terminal, FileText, Check, Copy } from "lucide-react";
import { CopyBlueprintButton } from "./CopyBlueprintButton";

interface BlueprintPreviewProps {
  text: string;
}

export function BlueprintPreview({ text }: BlueprintPreviewProps) {
  const [isCopied, setIsCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy clipboard payload: ", err);
    }
  };

  return (
    <div className="w-full flex flex-col rounded-xl border border-zinc-900 bg-zinc-950/80 shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden relative">
      
      {/* Editor Frame Header */}
      <div className="h-12 border-b border-zinc-900 bg-zinc-950 px-4 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-accent" />
          <span className="text-[11px] font-mono text-zinc-400 font-semibold tracking-wider flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            master-blueprint.md
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick copy indicator for code block header */}
          <button
            onClick={handleCopy}
            className="w-8 h-8 rounded-lg hover:bg-zinc-900 border border-transparent hover:border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-300 transition-all duration-300 cursor-pointer"
            title="Copy prompt text"
          >
            {isCopied ? (
              <Check className="w-4 h-4 text-green-400 stroke-[3.5px]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
          
          <CopyBlueprintButton text={text} />
        </div>
      </div>

      {/* Editor Workspace with line index and content scrolling */}
      <div className="flex-1 flex text-left font-mono text-[11px] sm:text-xs leading-relaxed text-zinc-300 overflow-hidden min-h-[450px] max-h-[650px] relative">
        
        {/* Line numbers column for tech feel */}
        <div className="py-6 px-3 border-r border-zinc-900/60 bg-zinc-950/40 text-zinc-600 text-right select-none flex flex-col font-mono shrink-0 select-none">
          {Array.from({ length: 45 }).map((_, i) => (
            <span key={i} className="h-[22px] leading-[22px]">
              {String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </div>

        {/* Compiled code text scrolling viewport */}
        <div className="flex-1 overflow-y-auto py-6 px-6 sm:px-8 select-text selection:bg-accent/30 selection:text-white bg-zinc-950/20">
          <pre className="whitespace-pre-wrap break-all font-mono leading-[22px] text-zinc-300">
            {text}
          </pre>
        </div>

      </div>

    </div>
  );
}

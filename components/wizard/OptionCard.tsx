"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface OptionCardProps {
  title: string;
  description: string;
  badge?: string;
  isSelected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

export function OptionCard({ title, description, badge, isSelected, onClick, icon }: OptionCardProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -3 }}
      onClick={onClick}
      className={cn(
        "w-full text-left p-5 rounded-xl border flex flex-col justify-between gap-4 cursor-pointer relative overflow-hidden focus:outline-none transition-all duration-300",
        isSelected
          ? "border-accent bg-accent/[0.03] shadow-[0_0_25px_rgba(139,92,246,0.03)]"
          : "border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 hover:bg-zinc-900/10"
      )}
    >
      {/* Decorative Selected glow dot */}
      {isSelected && (
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full filter blur-md pointer-events-none" />
      )}

      <div className="flex items-start justify-between gap-2 w-full relative z-10">
        <div className="flex items-center gap-3">
          {icon && (
            <div
              className={cn(
                "w-9 h-9 rounded-lg border flex items-center justify-center transition-all duration-300",
                isSelected
                  ? "border-accent/40 bg-accent/5 text-accent"
                  : "border-zinc-800 bg-zinc-900/30 text-zinc-500"
              )}
            >
              {icon}
            </div>
          )}
          <h4 className="font-semibold text-zinc-100 text-sm tracking-tight sm:text-base leading-none">
            {title}
          </h4>
        </div>

        {badge && (
          <span className="px-2 py-0.5 rounded-full bg-accent/15 border border-accent/20 text-[9px] font-bold text-accent uppercase tracking-wider leading-none">
            {badge}
          </span>
        )}
      </div>

      <p
        className={cn(
          "text-xs leading-relaxed transition-colors duration-300 relative z-10",
          isSelected ? "text-zinc-300" : "text-zinc-500"
        )}
      >
        {description}
      </p>

      {/* Select indicator button chip */}
      <div className="flex items-center justify-between w-full mt-2 relative z-10">
        <span />
        <div
          className={cn(
            "w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-300",
            isSelected ? "border-accent bg-accent text-white" : "border-zinc-800 bg-transparent"
          )}
        >
          {isSelected && (
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
          )}
        </div>
      </div>
    </motion.button>
  );
}

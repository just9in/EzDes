import * as React from "react";
import { cn } from "../../lib/utils"; // Wait! We might need to write a simple lib/utils.ts for 'cn' combining clsx and tailwind-merge! Let's ensure it's written.

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-40 select-none active:scale-[0.98]",
          {
            // Primary
            "bg-accent text-white hover:bg-accent-hover hover:shadow-[0_0_20px_rgba(139,92,246,0.25)] border border-accent/20":
              variant === "primary",
            // Secondary
            "bg-zinc-900 text-zinc-100 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700":
              variant === "secondary",
            // Outline
            "bg-transparent text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-750 hover:bg-zinc-900/50":
              variant === "outline",
            // Ghost
            "bg-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30":
              variant === "ghost",
            // Glass
            "bg-white/[0.03] text-zinc-100 border border-white/[0.05] hover:bg-white/[0.06] hover:border-white/[0.1] backdrop-blur-md":
              variant === "glass",
          },
          {
            "h-9 px-3 text-xs": size === "sm",
            "h-11 px-5 text-sm": size === "md",
            "h-13 px-7 text-base rounded-xl": size === "lg",
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };

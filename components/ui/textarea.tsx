import * as React from "react";
import { cn } from "../../lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  description?: string;
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, description, error, rows = 3, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label className="text-[13px] font-medium text-zinc-300 select-none">
            {label}
          </label>
        )}
        <textarea
          rows={rows}
          className={cn(
            "flex w-full rounded-lg border border-zinc-800 bg-white/[0.02] px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-550 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 resize-none",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/20",
            className
          )}
          ref={ref}
          {...props}
        />
        {description && !error && (
          <span className="text-[11px] text-zinc-500 leading-tight">
            {description}
          </span>
        )}
        {error && (
          <span className="text-[11px] text-red-400 leading-tight">
            {error}
          </span>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };

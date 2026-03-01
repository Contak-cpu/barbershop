import * as React from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-sm font-medium text-[#c9a84c]">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={cn(
            "w-full rounded-lg border border-white/10 bg-[#2a2a2a] px-4 py-2.5 text-sm text-[#f5f0e8] placeholder-[#6b6b6b] outline-none transition-all resize-none",
            "focus:border-[#c9a84c] focus:ring-1 focus:ring-[#c9a84c]",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error && "border-red-400/50",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-400">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "gold" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]",
          {
            // Variants
            "bg-[#c9a84c] text-black hover:bg-[#e8c96a] focus:ring-[#c9a84c] shadow-lg hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]":
              variant === "gold",
            "bg-[#1a1a1a] text-[#f5f0e8] hover:bg-[#2a2a2a] border border-[#3a3a3a] focus:ring-[#c9a84c]":
              variant === "default",
            "border border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-black focus:ring-[#c9a84c]":
              variant === "outline",
            "text-[#f5f0e8] hover:bg-white/10 focus:ring-white/20": variant === "ghost",
            "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500": variant === "destructive",
            // Sizes
            "px-3 py-1.5 text-sm": size === "sm",
            "px-5 py-2.5 text-sm": size === "md",
            "px-7 py-3.5 text-base": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };

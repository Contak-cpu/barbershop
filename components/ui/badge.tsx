import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "green" | "blue" | "red" | "yellow" | "default";
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold border",
        {
          "bg-[#c9a84c]/10 text-[#c9a84c] border-[#c9a84c]/30": variant === "gold",
          "bg-green-400/10 text-green-400 border-green-400/30": variant === "green",
          "bg-blue-400/10 text-blue-400 border-blue-400/30": variant === "blue",
          "bg-red-400/10 text-red-400 border-red-400/30": variant === "red",
          "bg-yellow-400/10 text-yellow-400 border-yellow-400/30": variant === "yellow",
          "bg-white/10 text-white border-white/20": variant === "default",
        },
        className
      )}
      {...props}
    />
  )
);

Badge.displayName = "Badge";

export { Badge };

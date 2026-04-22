import { type HTMLAttributes, forwardRef } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  /** Adds a soft colored glow behind the card. */
  glow?: "emerald" | "rose" | "indigo" | null;
};

const glowMap = {
  emerald: "bg-emerald-500/10",
  rose: "bg-rose-500/10",
  indigo: "bg-indigo-500/10",
} as const;

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className = "", children, glow = null, ...rest }, ref) => {
    return (
      <div
        ref={ref}
        className={`glass ring-soft rounded-2xl relative overflow-hidden ${className}`}
        {...rest}
      >
        {glow && (
          <div
            className={`absolute -top-12 -right-12 w-40 h-40 rounded-full ${glowMap[glow]} blur-3xl pointer-events-none`}
          />
        )}
        <div className="relative">{children}</div>
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";

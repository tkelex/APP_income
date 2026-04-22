import type { ColorToken } from "@/lib/types";

type Tone = ColorToken;

interface ProgressBarProps {
  value: number; // 0-100
  tone?: Tone;
  /** If value > 100, clamp visually but show "over" style. */
  overBudget?: boolean;
  className?: string;
}

const gradients: Record<Tone, string> = {
  emerald: "from-emerald-400 to-emerald-500",
  rose: "from-rose-400 to-pink-400",
  indigo: "from-indigo-400 to-indigo-500",
  amber: "from-amber-400 to-rose-400",
  blue: "from-blue-400 to-blue-500",
  teal: "from-teal-400 to-cyan-400",
  slate: "from-slate-400 to-slate-500",
  purple: "from-purple-400 to-fuchsia-400",
};

export function ProgressBar({
  value,
  tone = "indigo",
  overBudget = false,
  className = "",
}: ProgressBarProps) {
  const width = Math.max(0, Math.min(100, value));
  const gradient = overBudget ? gradients.amber : gradients[tone];
  return (
    <div className={`h-1.5 rounded-full bg-white/5 overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

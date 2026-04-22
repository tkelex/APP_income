import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { Sparkline } from "./Sparkline";

type Tone = "emerald" | "rose" | "indigo";

interface KpiCardProps {
  label: string;
  value: string; // pre-formatted number, e.g. "18,500"
  prefix?: string; // e.g. "¥"
  tone?: Tone;
  delta?: {
    text: string; // e.g. "12.4%"
    direction: "up" | "down";
  };
  caption?: string; // secondary line, e.g. "较 3 月 +¥ 2,040"
  sparkline?: number[];
  children?: React.ReactNode; // slot for custom footer (e.g. budget bar)
}

const toneConfig: Record<Tone, { dot: string; textGradient: string }> = {
  emerald: { dot: "bg-emerald-400", textGradient: "text-gradient-emerald" },
  rose: { dot: "bg-rose-400", textGradient: "text-gradient-rose" },
  indigo: { dot: "bg-indigo-400", textGradient: "text-gradient-indigo" },
};

export function KpiCard({
  label,
  value,
  prefix = "¥",
  tone = "emerald",
  delta,
  caption,
  sparkline,
  children,
}: KpiCardProps) {
  const cfg = toneConfig[tone];

  return (
    <GlassCard glow={tone} className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-400 text-xs">
          <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
          {label}
        </div>
        {delta && (
          <div
            className={`text-xs flex items-center gap-0.5 chip px-1.5 py-0.5 rounded-md ${
              delta.direction === "up" ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {delta.direction === "up" ? (
              <ArrowUpRight className="w-3 h-3" strokeWidth={2.5} />
            ) : (
              <ArrowDownRight className="w-3 h-3" strokeWidth={2.5} />
            )}
            {delta.text}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-slate-400 text-sm">{prefix}</span>
        <span className={`num text-3xl font-semibold ${cfg.textGradient}`}>{value}</span>
      </div>

      {caption && <div className="mt-1 text-xs text-slate-500">{caption}</div>}

      {sparkline && <Sparkline values={sparkline} tone={tone} className="mt-4" />}

      {children}
    </GlassCard>
  );
}

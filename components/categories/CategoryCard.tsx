import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatCurrency } from "@/lib/format";
import type { ColorToken } from "@/lib/types";
import {
  Home,
  UtensilsCrossed,
  ShoppingBag,
  Bus,
  Ticket,
  HeartPulse,
  Clock,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Home,
  UtensilsCrossed,
  ShoppingBag,
  Bus,
  Ticket,
  HeartPulse,
  Clock,
};

const iconToneCls: Record<ColorToken, string> = {
  emerald: "bg-emerald-500/15 text-emerald-300",
  rose: "bg-rose-500/15 text-rose-300",
  indigo: "bg-indigo-500/15 text-indigo-300",
  amber: "bg-amber-500/15 text-amber-300",
  blue: "bg-blue-500/15 text-blue-300",
  teal: "bg-teal-500/15 text-teal-300",
  slate: "bg-slate-500/20 text-slate-300",
  purple: "bg-purple-500/15 text-purple-300",
};

export interface CategoryCardProps {
  name: string;
  iconName: string;
  color: ColorToken;
  amount: number;
  /** Percentage of total expenses */
  pct: number;
  count: number;
  kind: "固定" | "日常" | "可变" | "必要";
  /** Percentage vs last month (+↑ / -↓) */
  momChange?: number | null;
  budget?: number;
}

export function CategoryCard({
  name,
  iconName,
  color,
  amount,
  pct,
  count,
  kind,
  momChange,
  budget,
}: CategoryCardProps) {
  const Icon = iconMap[iconName] ?? Home;
  const over = budget ? amount > budget : false;
  const usedPct = budget ? (amount / budget) * 100 : pct;

  let momEl: React.ReactNode = <span className="text-slate-400">持平</span>;
  if (momChange != null) {
    if (momChange > 0)
      momEl = <span className="text-rose-300">↑ {momChange.toFixed(1)}%</span>;
    else if (momChange < 0)
      momEl = <span className="text-emerald-300">↓ {Math.abs(momChange).toFixed(1)}%</span>;
  }

  return (
    <GlassCard className="p-5 hover:border-white/10 transition cursor-pointer">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl grid place-items-center ${iconToneCls[color]}`}>
            <Icon className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">{name}</div>
            <div className="text-[11px] text-slate-500">
              {count} 笔 · {kind}
            </div>
          </div>
        </div>
        <div className={`text-xs ${over ? "text-rose-300" : "text-slate-400"}`}>
          {pct}%
        </div>
      </div>
      <div className="mt-5">
        <div className="num text-2xl font-semibold text-slate-100">
          ¥ {formatCurrency(amount, false)}
        </div>
        <div className="text-[11px] text-slate-500 mt-0.5">
          同比上月 {momEl}
          {over && " · 超预算"}
        </div>
      </div>
      <div className="mt-4">
        <ProgressBar value={usedPct} tone={color} overBudget={over} />
      </div>
      {over && budget && (
        <div className="text-[11px] text-rose-300 mt-1.5">
          已超支 ¥{formatCurrency(amount - budget, false)}
        </div>
      )}
      {!over && budget && (
        <div className="text-[11px] text-slate-500 mt-1.5">
          预算使用 {Math.round(usedPct)}%
        </div>
      )}
    </GlassCard>
  );
}

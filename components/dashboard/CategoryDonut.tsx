import { GlassCard } from "@/components/ui/GlassCard";
import { MoreHorizontal } from "lucide-react";
import { categoryBreakdown, categories, currentMonth } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";

// Keyed palette — order matters (indigo/rent first).
const palette: Record<string, { stroke: string; dot: string; label: string }> = {
  rent: { stroke: "#818cf8", dot: "bg-indigo-400", label: "房租" },
  food: { stroke: "#34d399", dot: "bg-emerald-400", label: "餐饮" },
  shopping: { stroke: "#fbbf24", dot: "bg-amber-400", label: "购物" },
  transport: { stroke: "#60a5fa", dot: "bg-blue-400", label: "交通" },
  entertainment: { stroke: "#fb7185", dot: "bg-rose-400", label: "娱乐" },
  other: { stroke: "#94a3b8", dot: "bg-slate-400", label: "其他" },
};

export function CategoryDonut() {
  const radius = 78;
  const circumference = 2 * Math.PI * radius; // ~490

  // Precompute segments with dashoffsets
  let cursor = 0;
  const segments = categoryBreakdown.map((c) => {
    const len = (c.pct / 100) * circumference;
    const seg = {
      key: c.categoryId,
      len,
      offset: -cursor,
      ...palette[c.categoryId],
    };
    cursor += len;
    return seg;
  });

  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-100">支出分类</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            本月 {formatCurrency(currentMonth.expense, false)} 元
          </p>
        </div>
        <button className="text-slate-500 hover:text-slate-200 transition">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Donut */}
      <div className="relative mt-4 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-52 h-52 -rotate-90">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="22"
          />
          {segments.map((s) => (
            <circle
              key={s.key}
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              stroke={s.stroke}
              strokeWidth="22"
              strokeDasharray={`${s.len} ${circumference}`}
              strokeDashoffset={s.offset}
              strokeLinecap="round"
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-xs text-slate-500">总支出</div>
          <div className="num text-2xl font-semibold text-slate-100">
            ¥{formatCurrency(currentMonth.expense, false)}
          </div>
          <div className="text-[11px] text-rose-300 mt-0.5">↑ 4.2%</div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-5 space-y-2.5">
        {categoryBreakdown.map((c) => {
          const p = palette[c.categoryId];
          const cat = categories.find((x) => x.id === c.categoryId);
          const label = p?.label ?? cat?.name ?? c.categoryId;
          return (
            <div key={c.categoryId} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-300">
                <span className={`w-2.5 h-2.5 rounded-sm ${p?.dot ?? "bg-slate-400"}`} />
                {label}
              </span>
              <span className="num text-slate-400">
                ¥{formatCurrency(c.amount, false)} · {c.pct}%
              </span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

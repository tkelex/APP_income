import { GlassCard } from "@/components/ui/GlassCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { budgets, categories } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";
import type { ColorToken } from "@/lib/types";

export function BudgetProgress() {
  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-100">预算进度</h2>
        <span className="text-[11px] chip px-2 py-0.5 rounded-md text-slate-400">本月</span>
      </div>

      <div className="mt-4 space-y-4">
        {budgets.map((b) => {
          const cat = categories.find((c) => c.id === b.categoryId);
          const pct = (b.spent / b.budget) * 100;
          const over = b.spent > b.budget;
          return (
            <div key={b.categoryId}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-slate-300">
                  {cat?.name}{" "}
                  <span className="text-slate-500">
                    · 预算 {formatCurrency(b.budget, false)}
                  </span>
                </span>
                <span className={`num ${over ? "text-amber-300" : "text-slate-400"}`}>
                  {formatCurrency(b.spent, false)} / {formatCurrency(b.budget, false)}
                </span>
              </div>
              <ProgressBar
                value={pct}
                tone={(cat?.color ?? "indigo") as ColorToken}
                overBudget={over}
              />
              {over && (
                <div className="text-[11px] text-rose-300 mt-1">
                  已超支 ¥{formatCurrency(b.spent - b.budget, false)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

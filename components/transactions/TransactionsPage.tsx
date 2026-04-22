import { GlassCard } from "@/components/ui/GlassCard";
import { TransactionsToolbar } from "./TransactionsToolbar";
import { TransactionsTable } from "./TransactionsTable";
import { currentMonth } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";

export function TransactionsPage() {
  const avg = currentMonth.expense / 42;
  const summary = [
    { label: "本月交易", value: "42 笔" },
    { label: "收入", value: `+¥ ${formatCurrency(currentMonth.income, false)}`, tone: "emerald" },
    { label: "支出", value: `-¥ ${formatCurrency(currentMonth.expense, false)}`, tone: "rose" },
    { label: "平均单笔", value: `¥ ${formatCurrency(avg, false)}` },
  ] as const;

  return (
    <section className="px-8 py-8 space-y-6 animate-slide-up">
      <div className="grid grid-cols-4 gap-4">
        {summary.map((s) => (
          <GlassCard key={s.label} className="p-4">
            <div className="text-xs text-slate-500">{s.label}</div>
            <div
              className={`num text-xl font-semibold mt-1 ${
                "tone" in s
                  ? s.tone === "emerald"
                    ? "text-emerald-400"
                    : "text-rose-300"
                  : "text-slate-100"
              }`}
            >
              {s.value}
            </div>
          </GlassCard>
        ))}
      </div>

      <TransactionsToolbar />
      <TransactionsTable />
    </section>
  );
}

import { KpiCard } from "@/components/ui/KpiCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { currentMonth, monthlyTrend } from "@/lib/mock-data";
import { formatCurrency, formatPercent } from "@/lib/format";

export function KpiRow() {
  const incomeSeries = monthlyTrend.map((p) => p.income);
  const expenseSeries = monthlyTrend.map((p) => p.expense);
  const savingsRate =
    currentMonth.income === 0
      ? 0
      : (currentMonth.balance / currentMonth.income) * 100;
  const savingsProgress = (currentMonth.yearToDateBalance / currentMonth.savingsGoal) * 100;

  return (
    <div className="grid grid-cols-3 gap-5">
      <KpiCard
        label="本月收入"
        value={formatCurrency(currentMonth.income, false)}
        tone="emerald"
        delta={{ text: "12.4%", direction: "up" }}
        caption={`较 3 月 +¥ ${formatCurrency(currentMonth.incomeDelta, false)}`}
        sparkline={incomeSeries}
      />

      <KpiCard
        label="本月支出"
        value={formatCurrency(currentMonth.expense, false)}
        tone="rose"
        delta={{ text: "4.2%", direction: "down" }}
        caption={`较 3 月 +¥ ${formatCurrency(currentMonth.expenseDelta, false)}`}
        sparkline={expenseSeries}
      />

      <KpiCard
        label="本月结余"
        value={formatCurrency(currentMonth.balance, false)}
        tone="indigo"
        delta={{
          text: `储蓄率 ${formatPercent(savingsRate, 0)}`,
          direction: "up",
        }}
        caption={`年度累计 ¥ ${formatCurrency(currentMonth.yearToDateBalance, false)}`}
      >
        <div className="mt-4">
          <div className="flex justify-between text-[11px] text-slate-500 mb-1.5">
            <span>储蓄目标 ¥ {formatCurrency(currentMonth.savingsGoal, false)}</span>
            <span className="text-slate-300 num">{formatPercent(savingsProgress)}</span>
          </div>
          <ProgressBar value={savingsProgress} tone="indigo" />
        </div>
      </KpiCard>
    </div>
  );
}

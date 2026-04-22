import { KpiRow } from "./KpiRow";
import { TrendChart } from "./TrendChart";
import { CategoryDonut } from "./CategoryDonut";
import { RecentTransactions } from "./RecentTransactions";
import { BudgetProgress } from "./BudgetProgress";
import { UpcomingBills } from "./UpcomingBills";
import type { ViewKey } from "@/lib/types";

interface DashboardProps {
  onNavigate?: (view: ViewKey) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  return (
    <section className="px-8 py-8 space-y-8 animate-slide-up">
      <KpiRow />

      <div className="grid grid-cols-3 gap-5">
        <TrendChart />
        <CategoryDonut />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <RecentTransactions onNavigate={onNavigate} />
        <div className="space-y-5">
          <BudgetProgress />
          <UpcomingBills />
        </div>
      </div>
    </section>
  );
}

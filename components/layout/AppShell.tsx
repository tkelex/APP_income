"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { TransactionsPage } from "@/components/transactions/TransactionsPage";
import { CategoriesPage } from "@/components/categories/CategoriesPage";
import { AccountsPage } from "@/components/accounts/AccountsPage";
import { AddTransactionModal } from "@/components/modals/AddTransactionModal";
import type { ViewKey } from "@/lib/types";

const titles: Record<ViewKey, string> = {
  dashboard: "仪表板",
  transactions: "交易记录",
  categories: "分类分析",
  accounts: "账户",
};

export function AppShell() {
  const [view, setView] = useState<ViewKey>("dashboard");
  const [addOpen, setAddOpen] = useState(false);

  const today = new Date();
  const dateLabel = `${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][today.getDay()]} · ${today.getFullYear()}·${String(today.getMonth() + 1).padStart(2, "0")}·${String(today.getDate()).padStart(2, "0")}`;
  const monthLabel = `${today.getFullYear()} 年 ${today.getMonth() + 1} 月`;

  return (
    <div className="flex min-h-screen">
      <Sidebar current={view} onChange={setView} />

      <main className="flex-1 min-w-0">
        <TopBar
          title={titles[view]}
          dateLabel={dateLabel}
          monthLabel={monthLabel}
          onAdd={() => setAddOpen(true)}
        />

        {view === "dashboard" && <Dashboard onNavigate={setView} />}
        {view === "transactions" && <TransactionsPage />}
        {view === "categories" && <CategoriesPage />}
        {view === "accounts" && <AccountsPage />}
      </main>

      <AddTransactionModal open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}

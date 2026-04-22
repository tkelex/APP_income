"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { ChevronRight } from "lucide-react";
import {
  Banknote,
  ShoppingBag,
  UtensilsCrossed,
  Bus,
  Ticket,
  Home,
  BriefcaseBusiness,
  Store,
  type LucideIcon,
} from "lucide-react";
import { transactions, categories, accounts } from "@/lib/mock-data";
import { formatSigned, formatRelativeDate } from "@/lib/format";
import type { Transaction, ViewKey } from "@/lib/types";

const iconMap: Record<string, LucideIcon> = {
  Banknote,
  ShoppingBag,
  UtensilsCrossed,
  Bus,
  Ticket,
  Home,
  BriefcaseBusiness,
  Store,
};

const toneByColor: Record<string, string> = {
  emerald: "bg-emerald-500/10 text-emerald-400",
  rose: "bg-rose-500/10 text-rose-300",
  indigo: "bg-indigo-500/10 text-indigo-300",
  amber: "bg-amber-500/10 text-amber-300",
  blue: "bg-blue-500/10 text-blue-300",
  teal: "bg-teal-500/10 text-teal-300",
  slate: "bg-slate-500/10 text-slate-300",
  purple: "bg-purple-500/10 text-purple-300",
};

interface RecentTransactionsProps {
  onNavigate?: (view: ViewKey) => void;
  limit?: number;
}

export function RecentTransactions({
  onNavigate,
  limit = 8,
}: RecentTransactionsProps) {
  const recent = transactions.slice(0, limit);

  // Group by date
  const groups = recent.reduce<Record<string, Transaction[]>>((acc, t) => {
    acc[t.date] = acc[t.date] || [];
    acc[t.date].push(t);
    return acc;
  }, {});

  return (
    <GlassCard className="p-6 col-span-2">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-semibold text-slate-100">最近交易</h2>
          <p className="text-xs text-slate-500 mt-0.5">最新 {limit} 笔</p>
        </div>
        <button
          onClick={() => onNavigate?.("transactions")}
          className="text-xs text-indigo-300 hover:text-indigo-200 flex items-center gap-1"
        >
          查看全部
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-1">
        {Object.entries(groups).map(([date, txs]) => (
          <div key={date}>
            <div className="text-[11px] text-slate-500 uppercase tracking-widest px-2 pt-2 pb-1">
              {formatRelativeDate(date)}
            </div>
            {txs.map((t) => {
              const cat = categories.find((c) => c.id === t.categoryId);
              const acc = accounts.find((a) => a.id === t.accountId);
              const Icon = cat ? iconMap[cat.icon] ?? Store : Store;
              const toneCls = cat ? toneByColor[cat.color] : toneByColor.slate;
              return (
                <div
                  key={t.id}
                  className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-white/[0.03] transition"
                >
                  <div className={`w-9 h-9 rounded-lg grid place-items-center ${toneCls}`}>
                    <Icon className="w-4 h-4" strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-slate-100 font-medium truncate">
                      {t.description}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {acc?.name} · {cat?.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`num text-sm font-semibold ${
                        t.type === "income" ? "text-emerald-400" : "text-rose-300"
                      }`}
                    >
                      {formatSigned(t.type === "income" ? t.amount : -t.amount)}
                    </div>
                    <div className="text-[11px] text-slate-500">{t.date}</div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

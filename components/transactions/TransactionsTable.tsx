"use client";

import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { accounts, categories, transactions } from "@/lib/mock-data";
import { formatCurrency, formatShortDate } from "@/lib/format";

export function TransactionsTable() {
  const rows = transactions;

  return (
    <GlassCard className="overflow-hidden">
      <table className="w-full text-sm">
        <thead className="text-[11px] text-slate-500 uppercase tracking-widest border-b border-white/5">
          <tr>
            <th className="text-left font-medium px-5 py-3.5">日期</th>
            <th className="text-left font-medium px-5 py-3.5">描述</th>
            <th className="text-left font-medium px-5 py-3.5">分类</th>
            <th className="text-left font-medium px-5 py-3.5">账户</th>
            <th className="text-right font-medium px-5 py-3.5">金额</th>
            <th className="w-10" />
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {rows.map((t) => {
            const cat = categories.find((c) => c.id === t.categoryId);
            const acc = accounts.find((a) => a.id === t.accountId);
            const amount =
              t.type === "income" ? t.amount : -t.amount;
            return (
              <tr key={t.id} className="hover:bg-white/[0.02] transition">
                <td className="px-5 py-3.5 text-slate-400 num">{formatShortDate(t.date)}</td>
                <td className="px-5 py-3.5 text-slate-100 font-medium">{t.description}</td>
                <td className="px-5 py-3.5">
                  {cat && <CategoryChip label={cat.name} color={cat.color} />}
                </td>
                <td className="px-5 py-3.5 text-slate-400">{acc?.name}</td>
                <td
                  className={`px-5 py-3.5 text-right num font-semibold ${
                    t.type === "income" ? "text-emerald-400" : "text-rose-300"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}
                  {formatCurrency(Math.abs(amount))}
                </td>
                <td className="text-slate-500 px-3">
                  <MoreHorizontal className="w-4 h-4" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="flex items-center justify-between px-5 py-3.5 border-t border-white/5 text-xs text-slate-500">
        <div>显示 1–{rows.length} 共 42 条</div>
        <div className="flex items-center gap-1">
          <button className="chip w-7 h-7 rounded-md grid place-items-center hover:text-slate-200">
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          {[1, 2, 3, 4, 5].map((p) => (
            <button
              key={p}
              className={`w-7 h-7 rounded-md grid place-items-center num ${
                p === 1 ? "bg-indigo-500/20 text-indigo-200" : "hover:bg-white/5"
              }`}
            >
              {p}
            </button>
          ))}
          <button className="chip w-7 h-7 rounded-md grid place-items-center hover:text-slate-200">
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </GlassCard>
  );
}

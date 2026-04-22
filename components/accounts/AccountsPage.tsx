import { GlassCard } from "@/components/ui/GlassCard";
import { accounts, currentMonth } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/format";
import { Plus } from "lucide-react";

const accountBg: Record<string, string> = {
  cmb: "bg-rose-500",
  boc: "bg-blue-500",
  wechat: "bg-emerald-500",
  alipay: "bg-sky-500",
};

export function AccountsPage() {
  const netWorth = accounts.reduce((s, a) => s + (a.balance ?? 0), 0);

  return (
    <section className="px-8 py-8 space-y-6 animate-slide-up">
      <div className="grid grid-cols-2 gap-5">
        <GlassCard glow="indigo" className="p-6">
          <div className="text-xs text-slate-500">总净资产</div>
          <div className="num text-4xl font-semibold text-slate-100 mt-2">
            ¥ {formatCurrency(netWorth)}
          </div>
          <div className="text-xs text-emerald-300 mt-1">
            ↑ ¥{formatCurrency(currentMonth.balance, false)} 本月
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="text-xs text-slate-500">已连接账户</div>
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            {accounts.map((a) => (
              <div
                key={a.id}
                className={`w-10 h-10 rounded-lg grid place-items-center text-white text-xs font-bold ${
                  accountBg[a.id] ?? "bg-slate-500"
                }`}
                title={a.name}
              >
                {a.short ?? a.name.slice(0, 2)}
              </div>
            ))}
            <button className="w-10 h-10 rounded-lg border-2 border-dashed border-white/10 grid place-items-center text-slate-500 hover:text-slate-300 hover:border-white/20 transition">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {accounts.map((a) => (
          <GlassCard key={a.id} className="p-5">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg grid place-items-center text-white text-xs font-bold ${
                  accountBg[a.id] ?? "bg-slate-500"
                }`}
              >
                {a.short ?? a.name.slice(0, 2)}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-100">{a.name}</div>
                <div className="text-[11px] text-slate-500">
                  {a.type === "bank" ? "银行账户" : a.type === "wallet" ? "电子钱包" : "现金"}
                </div>
              </div>
              <div className="num text-lg font-semibold text-slate-100">
                ¥ {formatCurrency(a.balance ?? 0)}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

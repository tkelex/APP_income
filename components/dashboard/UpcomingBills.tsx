import { GlassCard } from "@/components/ui/GlassCard";
import { upcoming } from "@/lib/mock-data";
import { formatSigned } from "@/lib/format";

export function UpcomingBills() {
  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-100">即将到期</h2>
        <span className="text-[11px] chip px-2 py-0.5 rounded-md text-slate-400">7 天内</span>
      </div>

      <div className="mt-4 space-y-3">
        {upcoming.map((u) => {
          const day = String(new Date(u.dueDate).getDate()).padStart(2, "0");
          const iconToneCls =
            u.type === "income"
              ? "bg-emerald-500/10 text-emerald-300"
              : "bg-rose-500/10 text-rose-300";
          return (
            <div key={u.id} className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-lg grid place-items-center text-xs font-semibold ${iconToneCls}`}
              >
                {day}
              </div>
              <div className="flex-1">
                <div className="text-sm text-slate-100">{u.title}</div>
                <div className="text-[11px] text-slate-500">{u.subtitle}</div>
              </div>
              <div
                className={`num text-sm ${
                  u.type === "income" ? "text-emerald-400" : "text-slate-200"
                }`}
              >
                {formatSigned(u.amount)}
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

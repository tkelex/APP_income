import { GlassCard } from "@/components/ui/GlassCard";

// Levels 0..4 map to opacity / solid.
const levelClass = [
  "bg-indigo-500/10",
  "bg-indigo-500/25",
  "bg-indigo-500/45",
  "bg-indigo-500/70",
  "bg-indigo-400",
];

interface SpendingHeatmapProps {
  /** Array of daily intensities (0..4). Length: days in month. */
  days?: number[];
}

// Default demo data: 30 cells
const demoDays = [
  2, 1, 3, 4, 2, 1, 3, 2, 3, 1, 2, 3, 3, 2, 1, 4, 2, 3, 4, 3, 2, 2, 1, 3, 2, 2, 1, 1, 1, 1,
];

export function SpendingHeatmap({ days = demoDays }: SpendingHeatmapProps) {
  return (
    <GlassCard className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-100">消费热力图</h3>
          <p className="text-xs text-slate-500 mt-0.5">本月每日支出密度</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          <span>少</span>
          {levelClass.map((c, i) => (
            <span key={i} className={`w-3 h-3 rounded-sm ${c}`} />
          ))}
          <span>多</span>
        </div>
      </div>
      <div
        className="grid gap-1.5 mt-5"
        style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}
      >
        {days.map((lvl, i) => (
          <div
            key={i}
            className={`aspect-square rounded-sm ${levelClass[Math.min(4, Math.max(0, lvl))]}`}
            title={`${i + 1} 日`}
          />
        ))}
      </div>
    </GlassCard>
  );
}

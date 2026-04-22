"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { monthlyTrend } from "@/lib/mock-data";
import { useMemo } from "react";

/**
 * Paired-bar (income/expense) chart with overlaid balance line.
 * Uses pure SVG so there's no chart library dep — swap in Recharts later if you like.
 */
export function TrendChart() {
  const data = monthlyTrend;

  // Geometry
  const W = 720;
  const H = 260;
  const top = 40;
  const bottom = 240;
  const chartW = W - 52 - 16;
  const step = chartW / (data.length - 1);
  const baseX = 52;

  const maxY = 20000;
  const scaleY = (top - bottom) / maxY; // negative

  const { bars, linePath, dots } = useMemo(() => {
    const bars = data.map((d, i) => {
      const cx = baseX + i * step;
      return {
        key: d.month,
        incX: cx - 10,
        incY: bottom + d.income * scaleY,
        incH: -d.income * scaleY,
        expX: cx + 1,
        expY: bottom + d.expense * scaleY,
        expH: -d.expense * scaleY,
      };
    });

    const dots = data.map((d, i) => {
      const cx = baseX + i * step;
      const balance = d.income - d.expense;
      // Map balance [0..15000] → [bottom..top]
      const y = bottom + balance * ((top - bottom) / 15000);
      return { key: d.month, cx, cy: y, last: i === data.length - 1 };
    });

    const linePath = dots
      .map((p, i) => `${i === 0 ? "M" : "L"}${p.cx} ${p.cy}`)
      .join(" ");

    return { bars, linePath, dots };
  }, [data, step]);

  const last = data[data.length - 1];

  return (
    <GlassCard className="p-6 col-span-2">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-100">月度收支趋势</h2>
          <p className="text-xs text-slate-500 mt-0.5">过去 {data.length} 个月</p>
        </div>
        <div className="flex items-center gap-1 chip rounded-lg p-1 text-xs">
          <button className="px-2.5 py-1 rounded-md bg-white/5 text-slate-200">月</button>
          <button className="px-2.5 py-1 rounded-md text-slate-400 hover:text-slate-200">季</button>
          <button className="px-2.5 py-1 rounded-md text-slate-400 hover:text-slate-200">年</button>
        </div>
      </div>

      <div className="flex items-center gap-5 mt-4 text-xs text-slate-400">
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
          收入
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-rose-400/80" />
          支出
        </span>
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-0.5 bg-indigo-400" />
          结余
        </span>
      </div>

      <div className="mt-5">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-64" preserveAspectRatio="none">
          <defs>
            <linearGradient id="barInc" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="barExp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="lineBal" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#a5b4fc" />
            </linearGradient>
          </defs>

          {/* Grid */}
          <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
            {[40, 90, 140, 190, 240].map((y) => (
              <line key={y} x1="40" y1={y} x2={W} y2={y} />
            ))}
          </g>
          <g fill="#475569" fontSize="10" fontFamily="Inter" textAnchor="end">
            <text x="32" y="44">20k</text>
            <text x="32" y="94">15k</text>
            <text x="32" y="144">10k</text>
            <text x="32" y="194">5k</text>
            <text x="32" y="244">0</text>
          </g>

          {/* Bars */}
          <g>
            {bars.map((b, i) => (
              <g key={b.key}>
                <rect
                  x={b.incX}
                  y={b.incY}
                  width="9"
                  height={b.incH}
                  rx="2"
                  fill="url(#barInc)"
                  className="[transform-origin:bottom] origin-bottom animate-bar-grow"
                  style={{ animationDelay: `${i * 40}ms` }}
                />
                <rect
                  x={b.expX}
                  y={b.expY}
                  width="9"
                  height={b.expH}
                  rx="2"
                  fill="url(#barExp)"
                  className="[transform-origin:bottom] origin-bottom animate-bar-grow"
                  style={{ animationDelay: `${i * 40 + 80}ms` }}
                />
              </g>
            ))}
          </g>

          {/* Month labels */}
          <g fill="#64748b" fontSize="10" fontFamily="Inter" textAnchor="middle">
            {data.map((d, i) => {
              const [, m] = d.month.split("-");
              return (
                <text key={d.month} x={baseX + i * step} y={256}>
                  {Number(m)}
                </text>
              );
            })}
          </g>

          {/* Balance line */}
          <path
            d={linePath}
            fill="none"
            stroke="url(#lineBal)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g fill="#a5b4fc">
            {dots.map((p) => (
              <circle
                key={p.key}
                cx={p.cx}
                cy={p.cy}
                r={p.last ? 3.5 : 2.5}
                stroke={p.last ? "#0a0b12" : "none"}
                strokeWidth={p.last ? 2 : 0}
              />
            ))}
          </g>

          {/* Current-month tooltip */}
          {last && (
            <>
              <line
                x1={dots[dots.length - 1].cx}
                y1={40}
                x2={dots[dots.length - 1].cx}
                y2={240}
                stroke="rgba(165,180,252,0.3)"
                strokeDasharray="3 3"
              />
              <g transform={`translate(${dots[dots.length - 1].cx - 60}, 52)`}>
                <rect width="110" height="48" rx="8" fill="#151826" stroke="rgba(255,255,255,0.08)" />
                <text x="10" y="18" fill="#94a3b8" fontSize="10" fontFamily="Inter">
                  {last.month.replace("-", " · ")} 月
                </text>
                <text x="10" y="34" fill="#34d399" fontSize="11" fontFamily="Inter" fontWeight="600">
                  +{last.income.toLocaleString()}
                </text>
                <text x="60" y="34" fill="#fb7185" fontSize="11" fontFamily="Inter" fontWeight="600">
                  -{last.expense.toLocaleString()}
                </text>
              </g>
            </>
          )}
        </svg>
      </div>
    </GlassCard>
  );
}

interface SparklineProps {
  /** Raw values — will be auto-scaled. */
  values: number[];
  /** Tone drives color + gradient. */
  tone?: "emerald" | "rose" | "indigo";
  className?: string;
}

const tones = {
  emerald: { stroke: "#34d399", fill: "#10b981" },
  rose: { stroke: "#fb7185", fill: "#f43f5e" },
  indigo: { stroke: "#a5b4fc", fill: "#6366f1" },
};

export function Sparkline({ values, tone = "emerald", className = "" }: SparklineProps) {
  const w = 200;
  const h = 40;
  const padY = 4;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const step = w / (values.length - 1 || 1);
  const points = values.map((v, i) => {
    const x = i * step;
    const y = h - padY - ((v - min) / range) * (h - padY * 2);
    return [x, y] as const;
  });

  const linePath = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ");
  const areaPath = `${linePath} L${w} ${h} L0 ${h} Z`;
  const gradId = `spark-${tone}`;

  const c = tones[tone];

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={`w-full h-10 ${className}`}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.fill} stopOpacity="0.35" />
          <stop offset="100%" stopColor={c.fill} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        fill="none"
        stroke={c.stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

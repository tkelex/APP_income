import type { ColorToken } from "@/lib/types";

interface CategoryChipProps {
  label: string;
  color: ColorToken;
}

const textMap: Record<ColorToken, string> = {
  emerald: "text-emerald-300",
  rose: "text-rose-300",
  indigo: "text-indigo-300",
  amber: "text-amber-300",
  blue: "text-blue-300",
  teal: "text-teal-300",
  slate: "text-slate-300",
  purple: "text-purple-300",
};

export function CategoryChip({ label, color }: CategoryChipProps) {
  return (
    <span className={`chip text-xs px-2 py-0.5 rounded-md ${textMap[color]}`}>
      {label}
    </span>
  );
}

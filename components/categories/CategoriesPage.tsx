import { CategoryCard } from "./CategoryCard";
import { SpendingHeatmap } from "./SpendingHeatmap";

/**
 * The grid data lives inline here for simplicity; in production you'd derive
 * this from transactions + categories + budgets via a selector.
 */
const cards = [
  {
    id: "rent",
    name: "房租",
    iconName: "Home",
    color: "indigo" as const,
    amount: 3236,
    pct: 35,
    count: 1,
    kind: "固定" as const,
    momChange: 0,
  },
  {
    id: "food",
    name: "餐饮",
    iconName: "UtensilsCrossed",
    color: "emerald" as const,
    amount: 2034,
    pct: 22,
    count: 18,
    kind: "日常" as const,
    momChange: -6.8,
    budget: 2500,
  },
  {
    id: "shopping",
    name: "购物",
    iconName: "ShoppingBag",
    color: "amber" as const,
    amount: 1387,
    pct: 15,
    count: 6,
    kind: "可变" as const,
    momChange: 34.2,
    budget: 1200,
  },
  {
    id: "transport",
    name: "交通",
    iconName: "Bus",
    color: "blue" as const,
    amount: 925,
    pct: 10,
    count: 9,
    kind: "日常" as const,
    momChange: -3.1,
    budget: 1200,
  },
  {
    id: "entertainment",
    name: "娱乐",
    iconName: "Ticket",
    color: "rose" as const,
    amount: 740,
    pct: 8,
    count: 4,
    kind: "可变" as const,
    momChange: 12.1,
    budget: 1000,
  },
  {
    id: "health",
    name: "健康",
    iconName: "HeartPulse",
    color: "teal" as const,
    amount: 555,
    pct: 6,
    count: 2,
    kind: "必要" as const,
    momChange: -18,
  },
  {
    id: "subscription",
    name: "订阅",
    iconName: "Clock",
    color: "slate" as const,
    amount: 370,
    pct: 4,
    count: 3,
    kind: "固定" as const,
    momChange: 0,
  },
];

export function CategoriesPage() {
  return (
    <section className="px-8 py-8 space-y-6 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">分类分析</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            2026 年 4 月 · 共 {cards.length} 个支出分类
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="chip px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-slate-100">
            管理分类
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {cards.map((c) => (
          <CategoryCard key={c.id} {...c} />
        ))}
      </div>

      <SpendingHeatmap />
    </section>
  );
}

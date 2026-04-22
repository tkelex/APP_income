import type {
  Account,
  BudgetStatus,
  Category,
  MonthlyPoint,
  Transaction,
  UpcomingItem,
} from "./types";

export const categories: Category[] = [
  { id: "rent", name: "房租", type: "expense", color: "indigo", icon: "Home", budget: 3236 },
  { id: "food", name: "餐饮", type: "expense", color: "emerald", icon: "UtensilsCrossed", budget: 2500 },
  { id: "shopping", name: "购物", type: "expense", color: "amber", icon: "ShoppingBag", budget: 1200 },
  { id: "transport", name: "交通", type: "expense", color: "blue", icon: "Bus", budget: 1200 },
  { id: "entertainment", name: "娱乐", type: "expense", color: "rose", icon: "Ticket", budget: 1000 },
  { id: "health", name: "健康", type: "expense", color: "teal", icon: "HeartPulse", budget: 800 },
  { id: "subscription", name: "订阅", type: "expense", color: "slate", icon: "Clock" },
  { id: "salary", name: "薪资", type: "income", color: "emerald", icon: "Banknote" },
  { id: "sidejob", name: "副业", type: "income", color: "emerald", icon: "BriefcaseBusiness" },
];

export const accounts: Account[] = [
  { id: "cmb", name: "招商银行", type: "bank", short: "招", color: "rose", balance: 58430.12 },
  { id: "boc", name: "中国银行", type: "bank", short: "中", color: "blue", balance: 42100.0 },
  { id: "wechat", name: "微信", type: "wallet", short: "微信", color: "emerald", balance: 8260.88 },
  { id: "alipay", name: "支付宝", type: "wallet", short: "支付", color: "blue", balance: 15715.32 },
];

export const monthlyTrend: MonthlyPoint[] = [
  { month: "2025-05", income: 12800, expense: 8600 },
  { month: "2025-06", income: 13000, expense: 8800 },
  { month: "2025-07", income: 12600, expense: 8400 },
  { month: "2025-08", income: 13500, expense: 9000 },
  { month: "2025-09", income: 13200, expense: 8900 },
  { month: "2025-10", income: 14000, expense: 9200 },
  { month: "2025-11", income: 14400, expense: 9100 },
  { month: "2025-12", income: 15200, expense: 9600 },
  { month: "2026-01", income: 14800, expense: 9400 },
  { month: "2026-02", income: 15800, expense: 9700 },
  { month: "2026-03", income: 16460, expense: 8874 },
  { month: "2026-04", income: 18500, expense: 9247 },
];

export const transactions: Transaction[] = [
  { id: "t1", type: "income", amount: 18500, description: "工资", categoryId: "salary", accountId: "cmb", date: "2026-04-22", note: "4 月工资" },
  { id: "t2", type: "expense", amount: 398, description: "Uniqlo 春装", categoryId: "shopping", accountId: "alipay", date: "2026-04-22" },
  { id: "t3", type: "expense", amount: 38, description: "星巴克", categoryId: "food", accountId: "wechat", date: "2026-04-21" },
  { id: "t4", type: "expense", amount: 150, description: "地铁月卡", categoryId: "transport", accountId: "alipay", date: "2026-04-21", isRecurring: true },
  { id: "t5", type: "expense", amount: 92, description: "电影 · 沙丘 3", categoryId: "entertainment", accountId: "alipay", date: "2026-04-21" },
  { id: "t6", type: "expense", amount: 3236, description: "4 月房租", categoryId: "rent", accountId: "boc", date: "2026-04-20", isRecurring: true },
  { id: "t7", type: "income", amount: 2400, description: "兼职设计稿费", categoryId: "sidejob", accountId: "alipay", date: "2026-04-20" },
  { id: "t8", type: "expense", amount: 184.5, description: "盒马超市", categoryId: "food", accountId: "alipay", date: "2026-04-20" },
  { id: "t9", type: "expense", amount: 45.8, description: "滴滴打车", categoryId: "transport", accountId: "alipay", date: "2026-04-18" },
  { id: "t10", type: "expense", amount: 589, description: "Apple Store · iPad 配件", categoryId: "shopping", accountId: "cmb", date: "2026-04-17" },
];

export const budgets: BudgetStatus[] = [
  { categoryId: "food", spent: 2034, budget: 2500 },
  { categoryId: "shopping", spent: 1387, budget: 1200 },
  { categoryId: "entertainment", spent: 740, budget: 1000 },
  { categoryId: "transport", spent: 925, budget: 1200 },
];

export const upcoming: UpcomingItem[] = [
  { id: "u1", title: "花呗还款", subtitle: "4 月 25 日 · 还剩 3 天", dueDate: "2026-04-25", amount: -1820, type: "expense" },
  { id: "u2", title: "Netflix · Spotify", subtitle: "4 月 28 日 · 订阅", dueDate: "2026-04-28", amount: -98, type: "expense" },
  { id: "u3", title: "5 月工资", subtitle: "5 月 1 日 · 预计到账", dueDate: "2026-05-01", amount: 18500, type: "income" },
];

// Convenience: current month summary
export const currentMonth = {
  income: 18500,
  expense: 9247,
  balance: 9253,
  savingsGoal: 15000,
  incomeDelta: 2040,
  expenseDelta: 373,
  yearToDateBalance: 34806,
};

// Category breakdown (current month)
export const categoryBreakdown = [
  { categoryId: "rent", amount: 3236, pct: 35 },
  { categoryId: "food", amount: 2034, pct: 22 },
  { categoryId: "shopping", amount: 1387, pct: 15 },
  { categoryId: "transport", amount: 925, pct: 10 },
  { categoryId: "entertainment", amount: 740, pct: 8 },
  { categoryId: "other", amount: 925, pct: 10 }, // 其他
];

export type TransactionType = "income" | "expense" | "transfer";

export type ColorToken =
  | "emerald"
  | "rose"
  | "indigo"
  | "amber"
  | "blue"
  | "teal"
  | "slate"
  | "purple";

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: ColorToken;
  icon: string; // lucide icon name
  budget?: number;
}

export interface Account {
  id: string;
  name: string;
  type: "bank" | "wallet" | "card" | "cash";
  balance?: number;
  color?: ColorToken;
  short?: string; // short label, e.g. "招"
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  categoryId: string;
  accountId: string;
  date: string; // ISO yyyy-mm-dd
  note?: string;
  isRecurring?: boolean;
}

export interface MonthlyPoint {
  month: string; // e.g. "2026-04"
  income: number;
  expense: number;
}

export interface BudgetStatus {
  categoryId: string;
  spent: number;
  budget: number;
}

export interface UpcomingItem {
  id: string;
  title: string;
  subtitle: string;
  dueDate: string; // ISO
  amount: number;
  type: TransactionType;
}

export type ViewKey = "dashboard" | "transactions" | "categories" | "accounts";

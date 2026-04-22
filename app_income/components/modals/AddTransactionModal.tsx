"use client";

import { Calendar, ChevronDown, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { TransactionType } from "@/lib/types";

interface AddTransactionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (payload: {
    type: TransactionType;
    amount: number;
    description: string;
    categoryId: string;
    accountId: string;
    date: string;
    note?: string;
    isRecurring: boolean;
  }) => void;
}

export function AddTransactionModal({
  open,
  onClose,
  onSubmit,
}: AddTransactionModalProps) {
  const [type, setType] = useState<TransactionType>("expense");
  const [amount, setAmount] = useState("0.00");
  const [description, setDescription] = useState("");
  const [note, setNote] = useState("");
  const [categoryId, setCategoryId] = useState("food");
  const [accountId, setAccountId] = useState("alipay");
  const [date, setDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [isRecurring, setIsRecurring] = useState(false);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const amountColor =
    type === "income"
      ? "text-emerald-400"
      : type === "expense"
      ? "text-rose-300"
      : "text-slate-200";

  const typeTabs: Array<{ key: TransactionType; label: string }> = [
    { key: "expense", label: "支出" },
    { key: "income", label: "收入" },
    { key: "transfer", label: "转账" },
  ];

  const handleSave = () => {
    onSubmit?.({
      type,
      amount: Number(amount) || 0,
      description,
      categoryId,
      accountId,
      date,
      note: note || undefined,
      isRecurring,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass ring-soft rounded-2xl w-full max-w-lg p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-slate-100">添加交易</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-white/5 grid place-items-center text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Type toggle */}
        <div className="chip rounded-lg p-1 grid grid-cols-3 gap-1 text-sm mb-5">
          {typeTabs.map((t) => {
            const active = t.key === type;
            return (
              <button
                key={t.key}
                onClick={() => setType(t.key)}
                className={`py-2 rounded-md font-medium transition ${
                  active && t.key === "expense"
                    ? "bg-rose-500/15 text-rose-300"
                    : active && t.key === "income"
                    ? "bg-emerald-500/15 text-emerald-300"
                    : active
                    ? "bg-indigo-500/15 text-indigo-300"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Amount */}
        <div className="rounded-xl bg-white/[0.02] border border-white/5 p-5 text-center mb-5">
          <div className="text-xs text-slate-500 mb-1">金额</div>
          <div className="flex items-center justify-center gap-2">
            <span className="text-slate-400 text-xl">¥</span>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`num text-4xl font-semibold bg-transparent outline-none text-center w-48 ${amountColor}`}
              inputMode="decimal"
            />
          </div>
        </div>

        {/* Fields */}
        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">描述</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/5 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-400/50"
              placeholder="如 星巴克、地铁月卡…"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">分类</label>
              <button className="w-full chip rounded-lg px-3.5 py-2.5 text-sm text-slate-200 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  餐饮
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">账户</label>
              <button className="w-full chip rounded-lg px-3.5 py-2.5 text-sm text-slate-200 flex items-center justify-between">
                <span>支付宝</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">日期</label>
              <button className="w-full chip rounded-lg px-3.5 py-2.5 text-sm text-slate-200 flex items-center justify-between">
                <span className="num">{date}</span>
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">备注</label>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/5 rounded-lg px-3.5 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-400/50"
                placeholder="可选"
              />
            </div>
          </div>
        </div>

        <div className="divider my-5" />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs text-slate-400">
            <input
              type="checkbox"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e.target.checked)}
              className="accent-indigo-500"
            />
            设为定期交易
          </label>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="chip px-4 py-2 rounded-lg text-sm text-slate-300 hover:text-slate-100"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium px-4 py-2 rounded-lg ring-soft"
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

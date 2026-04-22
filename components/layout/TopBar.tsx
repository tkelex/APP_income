"use client";

import { Bell, Calendar, ChevronDown, Plus, Search } from "lucide-react";

interface TopBarProps {
  title: string;
  dateLabel: string;
  monthLabel: string;
  onAdd: () => void;
}

export function TopBar({ title, dateLabel, monthLabel, onAdd }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-xl bg-ink-950/70 border-b border-white/5">
      <div className="flex items-center justify-between px-8 py-4">
        <div>
          <div className="text-[11px] text-slate-500 tracking-widest uppercase">
            {dateLabel}
          </div>
          <h1 className="text-xl font-semibold text-slate-100 tracking-tight mt-0.5">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {/* Month picker */}
          <button className="chip flex items-center gap-2 px-3 py-2 rounded-lg text-sm">
            <Calendar className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
            <span className="text-slate-300 font-medium">{monthLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {/* Search */}
          <button
            className="chip w-9 h-9 rounded-lg grid place-items-center text-slate-500 hover:text-slate-200 transition"
            aria-label="搜索"
          >
            <Search className="w-4 h-4" strokeWidth={1.8} />
          </button>

          {/* Notification */}
          <button
            className="chip w-9 h-9 rounded-lg grid place-items-center text-slate-500 hover:text-slate-200 transition relative"
            aria-label="提醒"
          >
            <Bell className="w-4 h-4" strokeWidth={1.8} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-400" />
          </button>

          {/* Add */}
          <button
            onClick={onAdd}
            className="bg-indigo-500 hover:bg-indigo-400 transition text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2 ring-soft"
          >
            <Plus className="w-4 h-4" strokeWidth={2.2} />
            添加交易
          </button>
        </div>
      </div>
    </header>
  );
}

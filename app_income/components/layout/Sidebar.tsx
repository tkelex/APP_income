"use client";

import {
  LayoutDashboard,
  Receipt,
  LayoutGrid,
  Wallet,
  BarChart3,
  Clock,
  Settings,
  ChevronRight,
} from "lucide-react";
import type { ViewKey } from "@/lib/types";

interface SidebarProps {
  current: ViewKey;
  onChange: (view: ViewKey) => void;
}

const mainNav: Array<{ key: ViewKey; label: string; Icon: typeof LayoutDashboard }> = [
  { key: "dashboard", label: "仪表板", Icon: LayoutDashboard },
  { key: "transactions", label: "交易记录", Icon: Receipt },
  { key: "categories", label: "分类分析", Icon: LayoutGrid },
  { key: "accounts", label: "账户", Icon: Wallet },
];

export function Sidebar({ current, onChange }: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 border-r border-white/5 flex flex-col p-5 sticky top-0 h-screen">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-1 mb-8">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-400 to-emerald-400 flex items-center justify-center ring-soft">
          <svg className="w-5 h-5 text-ink-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 17l6-6 4 4 8-8" />
            <path d="M14 7h7v7" />
          </svg>
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-100 tracking-tight">Flow</div>
          <div className="text-[11px] text-slate-500">个人财务</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1">
        <div className="text-[11px] font-medium text-slate-500 uppercase tracking-widest px-3 mb-2">
          主菜单
        </div>
        {mainNav.map(({ key, label, Icon }) => {
          const active = current === key;
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                active
                  ? "nav-link-active"
                  : "text-slate-400 hover:text-slate-100"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${active ? "text-indigo-300" : "text-slate-500"}`}
                strokeWidth={1.8}
              />
              {label}
            </button>
          );
        })}

        <div className="text-[11px] font-medium text-slate-500 uppercase tracking-widest px-3 mb-2 mt-6">
          工具
        </div>
        <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 transition cursor-pointer">
          <BarChart3 className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
          预算
        </a>
        <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 transition cursor-pointer">
          <Clock className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
          定期账单
        </a>
        <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-400 hover:text-slate-100 transition cursor-pointer">
          <Settings className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
          设置
        </a>
      </nav>

      {/* User */}
      <div className="glass ring-soft rounded-xl p-3 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-sm font-semibold text-white">
          L
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm text-slate-100 font-medium truncate">lzzz</div>
          <div className="text-[11px] text-slate-500 truncate">Pro · 同步中</div>
        </div>
        <button className="text-slate-500 hover:text-slate-200 transition">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}

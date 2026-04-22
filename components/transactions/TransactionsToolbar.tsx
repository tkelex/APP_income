"use client";

import { Calendar, Download, Filter, Search, X } from "lucide-react";

export function TransactionsToolbar() {
  return (
    <>
      <div className="flex items-center gap-3 flex-wrap">
        <div className="chip flex items-center gap-2 px-3 py-2 rounded-lg flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
          <input
            className="bg-transparent outline-none text-sm text-slate-200 placeholder:text-slate-500 flex-1"
            placeholder="搜索交易、金额、商户…"
          />
          <kbd className="text-[10px] text-slate-500 border border-white/10 rounded px-1.5 py-0.5">
            ⌘K
          </kbd>
        </div>

        <button className="chip px-3 py-2 rounded-lg text-sm text-slate-300 flex items-center gap-2 hover:text-slate-100">
          <Filter className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
          筛选
          <span className="num bg-white/10 text-[10px] rounded px-1.5 py-0.5">2</span>
        </button>

        <button className="chip px-3 py-2 rounded-lg text-sm text-slate-300 flex items-center gap-2 hover:text-slate-100">
          <Calendar className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
          日期范围
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button className="chip px-3 py-2 rounded-lg text-sm text-slate-300 flex items-center gap-2 hover:text-slate-100">
            <Download className="w-4 h-4 text-slate-500" strokeWidth={1.8} />
            导出 CSV
          </button>
        </div>
      </div>

      {/* Active filter pills */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="chip text-xs px-2.5 py-1 rounded-md text-slate-300 flex items-center gap-1.5">
          分类：餐饮
          <X className="w-3 h-3 text-slate-500 cursor-pointer hover:text-slate-300" />
        </span>
        <span className="chip text-xs px-2.5 py-1 rounded-md text-slate-300 flex items-center gap-1.5">
          金额 ≥ 50
          <X className="w-3 h-3 text-slate-500 cursor-pointer hover:text-slate-300" />
        </span>
        <button className="text-xs text-indigo-300 hover:text-indigo-200">清空</button>
      </div>
    </>
  );
}

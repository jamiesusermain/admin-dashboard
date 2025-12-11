'use client';

import { Bell, Filter, Search, Sparkles } from "lucide-react";
import { useState } from "react";

const ranges = ["Day", "Week", "Month", "Quarter"] as const;

export function TopBar() {
  const [activeRange, setActiveRange] = useState<(typeof ranges)[number]>("Month");

  const pillClass = (range: (typeof ranges)[number]) =>
    [
      "rounded-full border px-3 py-1 text-xs font-semibold transition",
      activeRange === range ? "border-white/40 bg-white/10 text-white" : "border-transparent text-slate-400 hover:text-white",
    ].join(" ");

  return (
    <header className="flex flex-wrap items-center gap-4 border-b border-white/5 bg-slate-950/60 p-6">
      <div className="flex flex-1 items-center gap-3 rounded-full border border-white/5 bg-white/5 px-4 py-2 text-sm">
        <Search className="h-4 w-4 text-slate-400" />
        <input
          className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          placeholder="Search deals, accounts, playbooks"
        />
      </div>
      <div className="flex items-center gap-2">
        {ranges.map((range) => (
          <button key={range} className={pillClass(range)} onClick={() => setActiveRange(range)}>
            {range}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <button className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white">
          <Filter className="h-4 w-4" />
        </button>
        <button className="relative rounded-full border border-white/10 p-2 text-slate-300 hover:text-white">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-400" />
        </button>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-sm font-semibold text-slate-950">
            NB
          </div>
          <div>
            <p className="text-xs font-semibold text-white">Nova Billing</p>
            <p className="text-[0.65rem] uppercase tracking-[0.3em] text-emerald-200/70">Workspace</p>
          </div>
          <Sparkles className="h-4 w-4 text-emerald-300" />
        </div>
      </div>
    </header>
  );
}
